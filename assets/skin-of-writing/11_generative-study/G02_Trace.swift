// macOS: swiftc -O Trace.swift -o trace && ./trace input.png trace.mp4
import Foundation
import AVFoundation
import AppKit
let n = 900, fps = 30, count = 240
let src = URL(fileURLWithPath:CommandLine.arguments[1])
let dest = URL(fileURLWithPath:CommandLine.arguments[2])
guard let img = CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(src as CFURL,nil)!,0,nil), img.width == n, img.height == n else {fatalError("Expected the supplied 900 px PNG")}
let space = CGColorSpace(name:CGColorSpace.sRGB)!
func context(_ ptr: UnsafeMutableRawPointer,_ row:Int)->CGContext {
 CGContext(data:ptr,width:n,height:n,bitsPerComponent:8,bytesPerRow:row,space:space,bitmapInfo:CGBitmapInfo.byteOrder32Little.rawValue | CGImageAlphaInfo.noneSkipFirst.rawValue)!
}
let data = UnsafeMutablePointer<UInt8>.allocate(capacity:n*n*4)
context(data,n*4).draw(img,in:CGRect(x:0,y:0,width:n,height:n))
typealias P = SIMD3<Double> // x, y, brush radius
struct Stroke {
 let start,end:Double
 var points=[P]()
 init(_ a:Double,_ b:Double,_ knots:[P]){
 start=a; end=b
 for j in 0..<(knots.count-1){
 let p=knots[max(0,j-1)], q=knots[j], r=knots[j+1], s=knots[min(knots.count-1,j+2)]
 for i in 0..<60 {
 let t=Double(i)/60
 let u=(r-p)*0.5, v=(s-q)*0.5
 let base = q + (r-q) * (t*t*(3-2*t))
 let left = u * (t*(1-t)*(1-t))
 let right = v * (t*t*(1-t))
 points.append(base+left-right)
 }
 }
 points.append(knots.last!)
 }
 func at(_ t:Double)->P {
 let f=max(0,min(1,(t-start)/(end-start)))
 let z=(0.55*f+0.45*f*f*(3-2*f))*Double(points.count-1)
 let i=Int(z)
 return points[i]+(points[min(i+1,points.count-1)]-points[i])*(z-Double(i))
 }
}
let strokes=[
 Stroke(0.38,0.96,[P(341,226,19),P(361,225,24),P(405,246,18),P(439,269,7)]),
 Stroke(1.24,2.46,[P(355,236,10),P(348,276,13),P(344,363,14),P(344,450,16),P(359,557,16),P(370,615,18),P(374,640,23)]),
 Stroke(2.83,3.17,[P(287,459,19),P(305,458,21),P(339,456,12)]),
 Stroke(3.52,4.01,[P(380,704,18),P(398,698,25),P(438,700,18),P(465,684,6)]),
 Stroke(4.47,5.24,[P(399,339,13),P(401,397,17),P(414,496,19),P(431,548,18),P(451,581,14)]),
 Stroke(5.5,5.78,[P(425,477,10),P(444,465,20),P(470,453,13)]),
 Stroke(6.03,6.86,[P(449,327,26),P(463,389,22),P(485,466,22),P(520,560,25),P(566,622,28)]),
 Stroke(7.18,7.95,[P(528,178,4),P(567,235,20),P(596,324,33),P(586,417,31),P(558,525,24),P(557,578,23),P(577,617,22)])]
// Reserve a clean hold at the end.
let rate=1.145
func pose(_ t:Double)->(P,Double){
 var last=P(685,60,0), a = -0.18
 for s in strokes {
 if t<s.start {
 let f=(t-a)/(s.start-a), g=f*f*(3-2*f), h=sin(f*Double.pi)
 let pos=last+(s.points[0]-last)*g+P(30,-40,0)*h
 return (pos,h)
 }
 if t<=s.end {return (s.at(t),0)}
 last=s.points.last!; a=s.end
 }
 let f=min(1,(t-a)/0.6)
 return (last+P(570,-210,0)*(f*f),min(1,4*f))
}
struct Dot {let k:Int, arrival:Double, grain:Double}
var dots=[Dot]()
var paper=Array(UnsafeBufferPointer(start:data,count:n*n*4))
var best=[Double](repeating:1e6,count:n*n), time=best
for s in strokes {
 for j in 0...500 {
 let t=s.start+(s.end-s.start)*Double(j)/500
 let p=s.at(t), x=Int(p.x),y=Int(p.y), d=Int(p.z)+16
 for b in (y-d)...(y+d) {
 for a in (x-d)...(x+d) {
 let k=b*n+a, dx=Double(a)-p.x, dy=Double(b)-p.y
 let r=sqrt(dx*dx+dy*dy)
 let score=r-p.z
 if score<best[k] && !(best[k] < 0.8 && time[k] < s.start-0.1) {best[k]=score;time[k]=t-0.017+0.042*pow(r/p.z,2)}
 }
 }
 }
}
for i in 0..<n*n where best[i]<15 {
 let k=i*4, x=i%n
 let weight=max(0,min(1,(15-best[i])/7))
 if weight==0 {continue}
 let m=k+(x<450 ? -230:230)*4
 for j in 0..<3 {paper[k+j]=UInt8(Double(data[k+j])*(1-weight)+Double(data[m+j])*weight)}
 dots.append(Dot(k:k,arrival:time[i],grain:Double(data[m+1])/255-0.8))
}
print(dots.count,"ink pixels")
func color(_ rgb:Int,_ alpha:Double=1)->CGColor{
 CGColor(red:Double(rgb>>16)/255,green:Double(rgb>>8&255)/255,blue:Double(rgb&255)/255,alpha:alpha)
}
func brush(_ c:CGContext,_ t:Double){
 let (p,h)=pose(t)
 if p.x>980 {return}
 c.translateBy(x:p.x,y:p.y)
 c.rotate(by:0.56+0.1*sin(t*2.6)+0.00035*(450-p.x))
 c.scaleBy(x:1+h*0.09,y:1+h*0.09)
 let w=max(3,p.z*(1-h)*0.86), b = -0.34*w
 let path=CGMutablePath()
 path.move(to:CGPoint(x:-w*0.66,y:b))
 path.addCurve(to:CGPoint(x:114,y:-17),control1:CGPoint(x:-w*0.5,y:b-w*1.55),control2:CGPoint(x:78,y:-30))
 path.addLine(to:CGPoint(x:114,y:17))
 path.addCurve(to:CGPoint(x:-w*0.66,y:b),control1:CGPoint(x:58,y:29),control2:CGPoint(x:-w*0.55,y:b+w*1.25))
 path.closeSubpath()
 func rect(_ x:Double,_ a:Double,_ r:Double)->CGRect {CGRect(x:x,y:-r,width:a,height:2*r)}
 c.saveGState()
 c.setShadow(offset:CGSize(width:6+25*h,height: -10-40*h),blur:10+35*h,color:color(0x281909,0.4))
 c.addPath(path); c.fillPath()
 c.setShadow(offset:CGSize(width:27,height: -46-40*h),blur:40+35*h,color:color(0x281909,0.35))
 c.fill(rect(103,1100,21))
 c.restoreGState()
 func shade(_ cols:[Int],_ from:CGPoint,_ to:CGPoint){
 let g=CGGradient(colorsSpace:space,colors:cols.map{color($0)} as CFArray,locations:nil)!
 c.drawLinearGradient(g,start:from,end:to,options:[.drawsBeforeStartLocation,.drawsAfterEndLocation])
 }
 func tube(_ x:Double,_ len:Double,_ r:Double,_ cols:[Int]){
 c.saveGState(); c.clip(to:rect(x,len,r))
 shade(cols,CGPoint(x:0,y:-r),CGPoint(x:0,y:r));c.restoreGState()
 }
 c.saveGState()
 c.addPath(path); c.clip()
 shade([0x092337,0x122f40,0x243537,0x563d2c,0x90623d],.zero,CGPoint(x:110,y:0))
 for j in 0..<240 {
 let f=Double(j)/120-1, noise=sin(Double(j)*119.43)
 c.setStrokeColor(color(noise>0 ? 0xf3dda7:0x100801,0.024+0.095*abs(noise)))
 c.setLineWidth(0.45+abs(noise)*0.6)
 c.move(to:CGPoint(x:-w*0.67,y:b+w*f*0.76))
 c.addCurve(to:CGPoint(x:112,y:f*18),control1:CGPoint(x:20,y:b+f*(w+8)),control2:CGPoint(x:64,y:26*f+noise*2))
 c.strokePath()
 }
 c.setBlendMode(.multiply); shade([0x999999,0xeeeeee,0xfafafa,0xdadada,0x858585,0x525252],CGPoint(x:0,y:-22),CGPoint(x:0,y:22))
 c.restoreGState()
 let metal=[0x322316,0x956a38,0xeac995,0xffedc3,0xc19b62,0x906632,0x5e4325,0x302111,0x886640]
 tube(197,1100,21,[0x100b0a,0x41231a,0x723d25,0xa56845,0x673621,0x472113,0x37190e,0x230f09,0x140b08,0x30170f])
 tube(108,96,19,metal)
 for x in [107.0,112,184,190,201] {
 tube(x,3,20,metal);c.setFillColor(color(0x180e09,0.64));c.fill(rect(x+3,1.6,19))
 }
}
let writer=try AVAssetWriter(outputURL:dest,fileType:.mp4)
let input=AVAssetWriterInput(mediaType:.video,outputSettings:[
 AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:n,AVVideoHeightKey:n,
 AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:16000000,AVVideoMaxKeyFrameIntervalKey:30]])
let adapter=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:input,sourcePixelBufferAttributes:[
 kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32BGRA,kCVPixelBufferWidthKey as String:n,kCVPixelBufferHeightKey as String:n])
writer.add(input)
guard writer.startWriting() else {fatalError("\(String(describing:writer.error))")}
writer.startSession(atSourceTime:.zero)
for frame in 0..<count {
 autoreleasepool {
 let t=Double(frame)/Double(fps)*rate
 while !input.isReadyForMoreMediaData {
 if writer.status == .failed {fatalError("\(String(describing:writer.error))")}
 Thread.sleep(forTimeInterval:0.003)
 }
 var buf:CVPixelBuffer?
 CVPixelBufferPoolCreatePixelBuffer(nil,adapter.pixelBufferPool!,&buf)
 let pix=buf!
 CVPixelBufferLockBaseAddress(pix,[])
 let row=CVPixelBufferGetBytesPerRow(pix), ptr=CVPixelBufferGetBaseAddress(pix)!
 let c=context(ptr,row)
 for d in dots {
 let age=t-d.arrival+d.grain*0.27
 if age < -0.024 || age>0.43 {continue}
 let alpha=min(1,(age+0.024)/0.048)
 let dry=1-0.19*min(1,max(0,(190-Double(data[d.k+1]))/70))*max(0,1-age/0.36)
 let m=d.k+((d.k/4%n<450) ? -920:920)
 for j in 0..<3 {
 paper[d.k+j]=UInt8(Double(data[m+j])*(1-alpha)+Double(data[d.k+j])*dry*alpha)
 }
 }
 paper.withUnsafeBytes { raw in
 for y in 0..<n {memcpy(ptr+y*row,raw.baseAddress!+y*n*4,n*4)}
 }
 c.translateBy(x:0,y:900);c.scaleBy(x:1,y:-1)
 brush(c,t)
 c.flush()
 CVPixelBufferUnlockBaseAddress(pix,[])
 precondition(adapter.append(pix,withPresentationTime:CMTime(value:Int64(frame),timescale:30)))
 }
}
input.markAsFinished()
writer.endSession(atSourceTime:CMTime(seconds:8,preferredTimescale:30))
let done=DispatchSemaphore(value:0)
writer.finishWriting {done.signal()}
done.wait()
precondition(writer.status == .completed)
