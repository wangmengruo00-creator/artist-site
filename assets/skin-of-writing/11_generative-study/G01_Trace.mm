// macOS, Apple Command Line Tools. See Production.md for build and run commands.
#import <AVFoundation/AVFoundation.h>
#import <AppKit/AppKit.h>
#include <algorithm>
#include <vector>
#include <cmath>
using namespace std;
constexpr int W=900,N=W*W,F=30;
struct P{
 double x,y,r;
 P operator+(P q)const{return{x+q.x,y+q.y,r+q.r};}
 P operator*(double s)const{return{x*s,y*s,r*s};}
};
double sat(double v){return clamp(v,0.,1.);}
double smooth(double v){v=sat(v);return v*v*(3-2*v);}
double mix(double a,double b,double u){return a+(b-a)*u;}
struct Stroke{
 double a,b; vector<P> k;
 P pos(double t)const{
 double u=sat((t-a)/(b-a));u=(.36*u+.64*smooth(u))*(k.size()-1);
 int i=int(u);u-=i;
 auto p=[&](int j){return k[clamp(i+j,0,int(k.size()-1))];};
 return p(0)+((p(1)+p(-1)*(-1))+(p(-1)*2+p(0)*(-5)+p(1)*4+p(2)*(-1)+(p(-1)*(-1)+p(0)*3+p(1)*(-3)+p(2))*u)*u)*(.5*u);
 }
};
vector<Stroke> strokes={
 {.36,1.05,{{326,251,14},{340,240,24},{370,247,21},{401,260,16},{424,280,3}}},
 {1.35,2.44,{{335,256,12},{327,340,13},{327,437,13},{338,541,14},{361,629,16}}},
 {2.78,3.20,{{271,491,19},{281,479,22},{306,483,15},{329,481,10}}},
 {3.52,4.24,{{389,339,5},{385,382,13},{399,463,14},{414,532,15},{425,562,19},{414,584,3}}},
 {4.48,4.84,{{429,475,13},{441,459,15},{466,447,9}}},
 {5.08,5.96,{{445,347,17},{458,372,18},{481,460,19},{525,557,18},{574,650,23}}},
 {5.96,6.99,{{574,650,23},{557,555,18},{568,463,20},{599,374,27},{614,304,29},{606,244,19},{571,173,2}}},
 {7.28,7.73,{{351,717,5},{378,698,23},{408,701,20},{440,701,13},{460,686,3}}}
};
struct Pixel{unsigned char b,g,r,a;};
Pixel src[N],paper[N]; float when[N],cost[N],grain[N];
uint32_t seed=12345;
double noise(){seed=1664525*seed+1013904223;return (seed>>8)/16777216.;}
void prepare(){
 fill(cost,cost+N,1e6);
 for(int i=0;i<N;i++){
 int x=i%W,y=i/W;grain[i]=noise()-.5;
 paper[i]=src[i];
 if(x>210&&x<690&&y>120&&y<770){
 double a=smooth(min({x-210,690-x,y-120,770-y})/38.);
 Pixel sample=src[y*W+(x<450?451-x:1348-x)];
 auto blend=[&](int v,int w){return (uint8_t)round(mix(v,w,a));};
 paper[i]={blend(src[i].b,sample.b),blend(src[i].g,sample.g),blend(src[i].r,sample.r),255};
 }
 }
 for(auto &s:strokes)for(double t=s.a;t<s.b+.001;t+=.001){
 P p=s.pos(t);
 for(int y=p.y-65;y<p.y+66;y++)for(int x=p.x-65;x<p.x+66;x++){
 int i=y*W+x;double d=hypot(x-p.x,y-p.y),v=d-p.r*.82;
 double c=max(0.,v)*2+d*.13+(t-s.a)*6;
 if(cost[i]<1e5 && when[i]<s.a-.08 && cost[i]<9)continue;
 if(c<cost[i]){cost[i]=c;when[i]=t+.0014*d+.002*max(0.,v)+grain[i]*.015;}
 }
 }
}
struct Pose{P p;double lift;};
Pose pose(double t){
 P prev={545,380,0};double end=0;
 for(auto&s:strokes){
 if(t<s.a){
 double u=sat((t-end)/(s.a-end));
 double h=end==0?1-smooth(u):sin(M_PI*u);
 return {prev*(1-smooth(u))+s.k.front()*smooth(u)+P{20,-28,0}*h,h};
 }
 if(t<=s.b)return{s.pos(t),0};
 prev=s.k.back();end=s.b;
 }
 double u=smooth((t-end)/.27);return{prev+P{430,230,0}*u,sat((t-end)/.11)};
}
double bell(double x){return exp(-x*x);}
void render(Pixel* buf,int stride,double t){
 auto [p,h]=pose(t);
 double theta=.51+.09*sin(3*t)+.00034*(450-p.y),cs=cos(theta),sn=sin(theta);
 double pressure=p.r*(1-h),bend=10*sin(t*5)*(1-h);
 double fade=1-smooth((t-7.74)/.22);
 for(int y=0;y<W;y++)for(int x=0;x<W;x++){
 int i=y*W+x;Pixel col=src[i];
 if(memcmp(&paper[i],&col,4)!=0){
 double dt=t-when[i],a=smooth((dt+.021)/.061),wet=sat((190.-col.r)/65.)*exp(-max(0.,dt)*6)*(1-smooth((t-7.84)/.13));
 if(col.r>180) a=smooth((t-7.28)/.64);
 auto ink=[&](double b,double f){return mix(b,f*(1-.19*wet)+wet*(4+grain[i]*6),a);};
 col={(uint8_t)ink(paper[i].b,col.b),(uint8_t)ink(paper[i].g,col.g),(uint8_t)ink(paper[i].r,col.r),255};
 }
 double dx=x-p.x,dy=y-p.y,u=cs*dx+sn*dy,v=cs*dy-sn*dx;
 double r=col.r,g=col.g,b=col.b;
 if(u> -50&&fade>0){
 double z=sat(u/130),blur=5+18*h+z*16,sv=v-6-36*h-.18*u;
 double shadow=fade*(.25-.12*h)*smooth((u+24)/45)*bell(sv/(blur+17));
 shadow+=fade*.24*(1-h)*bell(u/34)*bell(v/22);
 r*=1-shadow;g*=1-shadow;b*=1-shadow;
 double cap=pressure*.83+1.8, q=sat(u/119);
 double width=u<0?cap*sqrt(max(0.,1-u*u/(cap*cap))):mix(cap,24,sin(pow(q,.83)*M_PI*.69))+3*sin(q*M_PI);
 double w=v-bend*sin(q*M_PI);
 double R,G,B;
 if(u<119){
 double m=w/max(1.,width),hair=sin(89*m+3*q)+sin(171*m-5*q)+sin(42*m+q);
 double l=bell((m+.42)/.31)*(13+30*q)+bell((m+.76)/.06)*12+hair*(2+4*q)+grain[i]*5;
 R=7+34*q*q+l;G=18+18*q*q+l*.92;B=25+5*q*q+l*.85;
 width+=.45*hair;
 }else{
 w=v;double joint=u+.005*v*v;
 width=joint<166?24:21;
 double m=w/width;
 double l=.41+.45*sqrt(max(0.,1-m*m))-.22*m+.14*bell((m+.52)/.19);
 double texture=3*sin(3*v+.017*u)+2*sin(9*v+.01*u)+grain[i]*7;
 R=162*l+texture;G=93*l+texture;B=42*l+texture;
 if(joint<166||joint<175&&joint>170){
 double shine=41*bell((m+.5)/.21)+14*bell((m-.69)/.16)+texture*.45;
 R=18+shine;G=16+shine;B=15+shine;
 if(abs(joint-125)<1.6||abs(joint-160)<1.6){R=194*l;G=144*l;B=71*l;}
 }
 }
 double a=fade*sat(width+.48-abs(w))*sat(u+cap+.5);
 r=mix(r,R,a);g=mix(g,G,a);b=mix(b,B,a);
 }
 buf[y*stride+x]={(uint8_t)clamp(b,0.,255.),(uint8_t)clamp(g,0.,255.),(uint8_t)clamp(r,0.,255.),255};
 }
}
int main(int argc,char**argv){@autoreleasepool{
 if(argc!=3){fprintf(stderr,"usage: trace input.png new.mp4\n");return 1;}
 NSURL*url=[NSURL fileURLWithPath:@(argv[2])];
 NSBitmapImageRep*im=(NSBitmapImageRep*)[NSBitmapImageRep imageRepWithContentsOfFile:@(argv[1])];
 if(im.pixelsWide!=W||im.pixelsHigh!=W)return 2;
 CGColorSpaceRef rgb=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
 CGContextRef ctx=CGBitmapContextCreate(src,W,W,8,W*4,rgb,kCGImageAlphaPremultipliedFirst|kCGBitmapByteOrder32Little);
 CGContextDrawImage(ctx,CGRectMake(0,0,W,W),im.CGImage);
 prepare();
 NSError*err=nil;
 AVAssetWriter*writer=[[AVAssetWriter alloc]initWithURL:url fileType:AVFileTypeMPEG4 error:&err];
 if(!writer){NSLog(@"%@",err);return 3;}
 AVAssetWriterInput*in=[AVAssetWriterInput assetWriterInputWithMediaType:AVMediaTypeVideo outputSettings:@{AVVideoCodecKey:AVVideoCodecTypeH264,AVVideoWidthKey:@900,AVVideoHeightKey:@900,AVVideoCompressionPropertiesKey:@{AVVideoAverageBitRateKey:@12000000,AVVideoAllowFrameReorderingKey:@NO}}];
 NSDictionary*fmt=@{(id)kCVPixelBufferPixelFormatTypeKey:@(kCVPixelFormatType_32BGRA)};
 AVAssetWriterInputPixelBufferAdaptor*adapter=[AVAssetWriterInputPixelBufferAdaptor assetWriterInputPixelBufferAdaptorWithAssetWriterInput:in sourcePixelBufferAttributes:fmt];
 [writer addInput:in];
 if(![writer startWriting]){NSLog(@"%@",writer.error);return 4;}
 [writer startSessionAtSourceTime:kCMTimeZero];
 for(int f=0;f<240;f++){@autoreleasepool{
 while(!in.readyForMoreMediaData){if(writer.error){NSLog(@"%@",writer.error);return 5;}[NSThread sleepForTimeInterval:.002];}
 CVPixelBufferRef px;
 if(CVPixelBufferCreate(NULL,W,W,kCVPixelFormatType_32BGRA,NULL,&px))return 6;
 CVPixelBufferLockBaseAddress(px,0);
 render((Pixel*)CVPixelBufferGetBaseAddress(px),CVPixelBufferGetBytesPerRow(px)/4,f/27.);
 CVPixelBufferUnlockBaseAddress(px,0);
 BOOL ok=[adapter appendPixelBuffer:px withPresentationTime:CMTimeMake(f,F)];
 CVPixelBufferRelease(px);if(!ok){NSLog(@"%@",writer.error);return 7;}
 }}
 [writer endSessionAtSourceTime:CMTimeMake(240,F)];[in markAsFinished];
 dispatch_semaphore_t done=dispatch_semaphore_create(0);
 [writer finishWritingWithCompletionHandler:^{dispatch_semaphore_signal(done);}];
 dispatch_semaphore_wait(done,DISPATCH_TIME_FOREVER);
 if(writer.error){NSLog(@"%@",writer.error);return 8;}
 AVURLAsset*asset=[AVURLAsset URLAssetWithURL:url options:nil];
 AVAssetReader*reader=[[AVAssetReader alloc]initWithAsset:asset error:&err];
 AVAssetReaderTrackOutput*out=[[AVAssetReaderTrackOutput alloc]initWithTrack:[asset tracksWithMediaType:AVMediaTypeVideo].firstObject outputSettings:fmt];
 [reader addOutput:out];if(![reader startReading])return 9;
 int f=0;double mae=0;
 while(CMSampleBufferRef sample=[out copyNextSampleBuffer]){
 CVPixelBufferRef px=CMSampleBufferGetImageBuffer(sample);
 if(CVPixelBufferGetWidth(px)!=W||CVPixelBufferGetHeight(px)!=W||CMTimeCompare(CMSampleBufferGetPresentationTimeStamp(sample),CMTimeMake(f,F)))return 10;
 CVPixelBufferLockBaseAddress(px,kCVPixelBufferLock_ReadOnly);
 auto data=(Pixel*)CVPixelBufferGetBaseAddress(px);int stride=CVPixelBufferGetBytesPerRow(px)/4;
 if(f==239)for(int i=0;i<N;i++){auto a=data[i/W*stride+i%W],b=src[i];mae+=(abs(a.r-b.r)+abs(a.g-b.g)+abs(a.b-b.b))/(3.*N);}
 #ifdef PREVIEW
 if(f%30==0||f==239){
 CGContextRef c=CGBitmapContextCreate(data,W,W,8,stride*4,rgb,kCGImageAlphaPremultipliedFirst|kCGBitmapByteOrder32Little);
 CGImageRef img=CGBitmapContextCreateImage(c);
 NSBitmapImageRep*png=[[NSBitmapImageRep alloc]initWithCGImage:img];
 [[png representationUsingType:NSBitmapImageFileTypePNG properties:@{}] writeToFile:[NSString stringWithFormat:@"work/frame%d.png",f] atomically:YES];
 CGImageRelease(img);CGContextRelease(c);}
 #endif
 CVPixelBufferUnlockBaseAddress(px,kCVPixelBufferLock_ReadOnly);CFRelease(sample);f++;
 }
 printf("%d frames, %.3f seconds, final RGB mean absolute error %.3f\n",f,CMTimeGetSeconds(asset.duration),mae);
 return !(reader.status==AVAssetReaderStatusCompleted&&f==240&&CMTimeGetSeconds(asset.duration)==8);
}}
