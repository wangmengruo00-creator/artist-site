#import <AVFoundation/AVFoundation.h>
#import <CoreImage/CoreImage.h>
#import <ImageIO/ImageIO.h>
#include "paint.h"
#include <unistd.h>
#include <cassert>
static unsigned char pixels[900*3600];
int main(int argc,char**argv){@autoreleasepool{
 if(argc<3){fprintf(stderr,"Usage: bash run.sh input.png new.mp4\n");return 1;}
 NSURL *src=[NSURL fileURLWithPath:@(argv[1])],*out=[NSURL fileURLWithPath:@(argv[2])];
 assert(![[NSFileManager defaultManager] fileExistsAtPath:out.path]);
 auto source=CGImageSourceCreateWithURL((__bridge CFURLRef)src,NULL);
 assert(source);
 auto image=CGImageSourceCreateImageAtIndex(source,0,NULL);
 assert(CGImageGetWidth(image)==900 && CGImageGetHeight(image)==900);
 auto space=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
 auto ctx=CGBitmapContextCreate(pixels,900,900,8,3600,space,(uint32_t)kCGImageAlphaNoneSkipFirst|kCGBitmapByteOrder32Little);
 CGContextDrawImage(ctx,CGRectMake(0,0,900,900),image);
 prepare(pixels);
 NSError*err=nil;
 AVAssetWriter*w=[[AVAssetWriter alloc]initWithURL:out fileType:AVFileTypeMPEG4 error:&err];
 assert(w);
 NSDictionary*settings=@{AVVideoCodecKey:AVVideoCodecTypeH264,AVVideoWidthKey:@900,AVVideoHeightKey:@900,AVVideoCompressionPropertiesKey:@{AVVideoAverageBitRateKey:@12000000,AVVideoMaxKeyFrameIntervalKey:@30}};
 AVAssetWriterInput*i=[AVAssetWriterInput assetWriterInputWithMediaType:AVMediaTypeVideo outputSettings:settings];
 NSDictionary*fmt=@{(id)kCVPixelBufferPixelFormatTypeKey:@(kCVPixelFormatType_32BGRA)};
 AVAssetWriterInputPixelBufferAdaptor*a=[AVAssetWriterInputPixelBufferAdaptor assetWriterInputPixelBufferAdaptorWithAssetWriterInput:i sourcePixelBufferAttributes:fmt];
 [w addInput:i];
 if(![w startWriting]){NSLog(@"%@",w.error);return 2;}
 [w startSessionAtSourceTime:kCMTimeZero];
 for(int n=0;n<240;n++){@autoreleasepool{
 while(!i.readyForMoreMediaData){if(w.status!=AVAssetWriterStatusWriting){NSLog(@"%@",w.error);return 3;}usleep(3000);}
 CVPixelBufferRef b;
 assert(CVPixelBufferCreate(NULL,900,900,kCVPixelFormatType_32BGRA,NULL,&b)==0);
 CVPixelBufferLockBaseAddress(b,0);
 render((unsigned char*)CVPixelBufferGetBaseAddress(b),int(CVPixelBufferGetBytesPerRow(b)),n/30.);
 CVPixelBufferUnlockBaseAddress(b,0);
 if(![a appendPixelBuffer:b withPresentationTime:CMTimeMake(n,30)]){NSLog(@"%@",w.error);return 4;}
 CVPixelBufferRelease(b);
 }}
 [i markAsFinished];
 auto sem=dispatch_semaphore_create(0);
 [w finishWritingWithCompletionHandler:^{dispatch_semaphore_signal(sem);}];
 dispatch_semaphore_wait(sem,DISPATCH_TIME_FOREVER);
 assert(w.status==AVAssetWriterStatusCompleted);
 AVURLAsset*asset=[AVURLAsset URLAssetWithURL:out options:nil];
 AVAssetTrack*track=[asset tracksWithMediaType:AVMediaTypeVideo].firstObject;
 AVAssetReader*r=[[AVAssetReader alloc]initWithAsset:asset error:&err];
 AVAssetReaderTrackOutput*o=[AVAssetReaderTrackOutput assetReaderTrackOutputWithTrack:track outputSettings:fmt];
 [r addOutput:o];assert([r startReading]);
 int n=0;
 while(auto s=[o copyNextSampleBuffer]){
 assert(fabs(CMTimeGetSeconds(CMSampleBufferGetPresentationTimeStamp(s))-n/30.)<.0001);
 if(argc>3 && [@[@0,@14,@35,@76,@121,@152,@185,@206,@239] containsObject:@(n)]){
 CIImage*ci=[CIImage imageWithCVPixelBuffer:CMSampleBufferGetImageBuffer(s)];
 NSURL*url=[NSURL fileURLWithPath:[NSString stringWithFormat:@"%s/frame%d.png",argv[3],n]];
 assert([[CIContext contextWithOptions:@{kCIContextUseSoftwareRenderer:@YES}] writePNGRepresentationOfImage:ci toURL:url format:kCIFormatRGBA8 colorSpace:space options:@{} error:&err]);
 }
 CFRelease(s);n++;
 }
 assert(r.status==AVAssetReaderStatusCompleted && n==240 && CMTimeGetSeconds(asset.duration)==8);
 printf("Decoded %d frames, %.2fs, %.0fx%.0f, %.2f fps\n",n,CMTimeGetSeconds(asset.duration),track.naturalSize.width,track.naturalSize.height,track.nominalFrameRate);
}}
