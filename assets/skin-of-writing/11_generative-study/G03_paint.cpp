#include "paint.h"
#include <algorithm>
#include <cmath>
#include <vector>
#include <cstring>
using namespace std;
double sat(double x){return clamp(x,0.,1.);}
double ease(double x){x=sat(x);return x*x*(3-2*x);}
struct P{
 double x,y;
 P operator+(P b)const{return{x+b.x,y+b.y};}
 P operator-(P b)const{return{x-b.x,y-b.y};}
 P operator*(double b)const{return{x*b,y*b};}
 double dot(P b)const{return x*b.x+y*b.y;}
 double len()const{return sqrt(dot(*this));}
};
struct Color{
 double r,g,b;
 Color operator*(double x)const{return{r*x,g*x,b*x};}
 Color operator+(Color c)const{return{r+c.r,g+c.g,b+c.b};}
};
Color mix(Color a,Color b,double k){return a*(1-k)+b*k;}
Color readPixel(unsigned char*p){return{double(p[2]),double(p[1]),double(p[0])};}
void put(unsigned char*p,Color c){
 p[0]=clamp(c.b+.5,0.,255.);p[1]=clamp(c.g+.5,0.,255.);p[2]=clamp(c.r+.5,0.,255.);p[3]=255;
}
struct Stroke{
 double start,end,width;
 vector<P> path;
 double length=0;
 P at(double u)const{
 double d=length*(.42*sat(u)+.58*ease(u));
 for(int i=1;i<path.size();i++){
 P v=path[i]-path[i-1];double l=v.len();
 if(d<l)return path[i-1]+v*(d/l);
 d-=l;
 }return path.back();
 }
 // Distance to the stroke and time when the curved wet edge reaches a fibre.
 double arrival(P p,double &dist)const{
 dist=1e6;double along=0,total=0;
 for(int i=1;i<path.size();i++){
 P v=path[i]-path[i-1],w=p-path[i-1];double l=v.len(),d=clamp(w.dot(v)/l,0.,l);
 double r=(w-v*(d/l)).len();
 if(r<dist){dist=r;along=total+d;}total+=l;
 }
 double q=sat((along-sqrt(max(0.,width*width-dist*dist))*.75+width*.4+1.5*sin(p.x*.82+p.y*.51)+sin(p.x*3-p.y*2))/(length+width*.5));
 double low=0,high=1;
 for(int j=0;j<14;j++){double m=(low+high)/2;if(.42*m+.58*ease(m)<q)low=m;else high=m;}
 return start+(end-start)*low;
 }
};
Stroke strokes[]={
 {.32,.68,22,{{333,249},{350,246},{387,257},{425,278}}},
 {.84,1.69,16,{{354,254},{345,313},{342,368},{344,439},{349,502},{359,558},{377,647}}},
 {1.99,2.27,18,{{288,467},{309,465},{345,468}}},
 {2.57,2.90,22,{{368,696},{402,704},{425,706},{445,699}}},
 {3.24,3.90,18,{{407,355},{406,391},{416,486},{426,538},{449,602}}},
 {4.11,4.52,16,{{456,365},{459,423},{469,468},{448,485}}},
 {4.78,5.19,22,{{615,298},{616,326},{607,359},{579,396},{575,424}}},
 {5.83,6.48,27,{{451,343},{460,366},{465,425},{480,471},{511,555},{527,605},{572,668}}},
 {6.58,7.54,29,{{577,665},{561,582},{564,512},{579,440},{598,375},{606,313},{602,273},{579,222},{541,176}}}
};
struct Dot{int x,y;Color paper,mid,ink;double a,b;};
vector<Dot> dots;
unsigned char base[900*3600];
void prepare(unsigned char*src){
 memcpy(base,src,sizeof(base));
 for(auto&s:strokes)for(int i=1;i<s.path.size();i++)s.length+=(s.path[i]-s.path[i-1]).len();
 auto sample=[&](int x,int y){return readPixel(src+4*(900*y+x));};
 for(int y=165;y<733;y++)for(int x=260;x<650;x++){
 Color c=sample(x,y);
 // Include antialiasing and colour fringes around the ink.
 double nearInk=9;
 if(c.g<180)nearInk=0;
 else for(int v=-8;v<=8;v++)for(int u=-8;u<=8;u++)
 if(sample(x+u,y+v).g<180)nearInk=min(nearInk,sqrt(double(u*u+v*v)));
 if(nearInk>=8)continue;
 Color paper=sample(x<455?x-232:x+225,y);
 Color local{},remote{};double count=0;
 for(int v=-50;v<=50;v+=5)for(int u=-50;u<=50;u+=5){
 Color a=sample(x+u,y+v);
 if(a.g>203 && a.r>a.b+6){local=local+a;count++;}
 remote=remote+sample(clamp(x+(x<455?-232:225)+u,0,899),y+v);
 }
 if(count>8)paper=paper+local*(1/count)+remote*(-1./441);
 paper=mix(paper,c,ease((nearInk-3)/5));
 P p{double(x),double(y)};
 double t[9],d[9];
 for(int i=0;i<9;i++)t[i]=strokes[i].arrival(p,d[i]);
 int k=0;for(int i=1;i<9;i++)if(d[i]<d[k])k=i;
 if(x<388 && y>300 && y<670)k=(x<335 && y>=442 && y<=489)?2:1;
 if(y<302 && x<450)k=(y<270 || x>=365 || x<333)?0:1;
 if(x>=390 && x<476 && y>336 && y<629 && x<433+max(0,y-470)*.30 && c.b>c.r)k=4;
 if(x>=425 && y<692 && (y<290?x>500:y<635||x>500) && (c.r>c.b+4 || x>490)){
 k=d[7]<d[8]?7:8;
 if(y<315)k=8;
 if(x>535 && y<555)k=8;
 }
 if(c.b>c.r+9 && x>=550 && y<440)k=6;
 if(x>=435 && x<490 && y>348 && y<528)k=(c.b>c.r+9 && y<500)?5:7;
 if(c.b>c.r+9 && x>=435 && x<490 && y>350 && y<505)k=5;
 Color mid=paper;
 double a=100,b=t[k];
 if(x>=425 && x<452 && y>=497 && y<536) {k=4;b=t[4];}
 if(k>=7){
 int j=k==7?5:6;
 double w=j==5?17:22;
 double mask=ease((w+1-d[j]+0.55*sin(x*.31+y*.43)+.45*sin(x*1.71+y*.72))/2);
 if(mask>0){
 Color blue=sample(338+int(6+6*sin(.15*x+.06*y)),322+y%120);
 mid=mix(paper,blue,mask*sat((203-c.g)/104));
 a=t[j];
 }
 }
 dots.push_back({x,y,paper,mid,c,a,b});
 }
}
struct Pose{P tip;double load,lift;};
Pose pose(double t){
 P prev{605,1000};double last=0;
 for(int i=0;i<9;i++){
 auto&s=strokes[i];
 if(t<s.start){
 double u=(t-last)/(s.start-last);
 P p=prev+(s.path.front()-prev)*ease(u);
 double h=sin(M_PI*u);
 if(i==7)p=p+P{565,-50}*(h*h);
 else p=p+P{40,-23}*h;
 return {p,0,h};
 }
 if(t<s.end){
 double u=(t-s.start)/(s.end-s.start);
 double pressure=s.width/27.*ease(u*9)*ease((1-u)*(i==8?4:9));
 return{s.at(u),pressure,0};
 }
 prev=s.path.back();last=s.end;
 }
 return{prev+P{460,-225}*ease((t-last)/.32),0,ease((t-last)*8)};
}
// Tapered bundle of bristles, bound collar, turned wood. Coordinates run along the handle.
double radius(double z,double pressure){
 if(z<0)return 0;
 if(z<115){
 double u=z/115;
 return 19*pow(u,.62)+ (11+6*pressure)*sin(M_PI*u)+pressure*20*exp(-z/33)*sat(z/5);
 }
 if(z<170)return 20.5+1.2*cos(z*.19);
 return 18.8-.003*(z-170);
}
void brush(unsigned char*out,int stride,double t){
 auto [o,load,lift]=pose(t);
 double angle=.79+.10*sin(3.4*t)+.035*cos(t*8);
 P axis{cos(angle),sin(angle)},side{-axis.y,axis.x};
 for(int y=max(0,int(o.y)-70);y<900;y++){
 double center=o.x+(y-o.y)*axis.x/axis.y;
 for(int x=max(0,int(center)-210);x<min(900,int(center)+90);x++){
 P v=P{double(x),double(y)}-o;
 double z=v.dot(axis),q=v.dot(side);
 double shift=lift*34+max(0.,z)*.15;
 double zs=z-shift*.41,qs=q-shift;
 double blur=5+lift*19+max(0.,z)*.05;
 double sh=.27*ease(.5+(radius(zs,load)-abs(qs))/(blur*2))*ease(.5+zs/(blur*2));
 sh+=.34*exp(-v.dot(v)/650)*(1-lift);
 double bend=load*11*exp(-max(0.,z)/42)*sat(z/18);
 double rad=radius(z,load);
 double alpha=sat(rad-abs(q-bend)+.5)*sat(z+.5);
 if(alpha+sh<.001)continue;
 auto dst=out+y*stride+x*4;
 Color bg=readPixel(dst)*(1-sh);
 if(alpha<=0){put(dst,bg);continue;}
 double n=clamp((q-bend)/max(.1,rad),-1.,1.);
 double light=sqrt(max(0.,1-n*n));
 double gloss=exp(-pow((n+.39)*5,2));
 Color c;
 if(z<115){
 double hair=sin(91*n+z*.02)+.5*sin(168*n-z*.03)+sin(63*n+.04*z);
 Color ink=t<5.5?Color{22,57,77}:Color{76,38,22};
 c=mix(ink,Color{158,109,69},ease((z-44+hair*6)/68));
 c=c*(.48+.52*light-.19*n+.095*hair)+Color{65,62,54}*(gloss*(.6+.21*hair)*(.6+.4*cos(.13*z)));
 c=c*(1-.45*ease((z-102)/13));
 }else if(z<170){
 bool gold=z<121||(z>156&&z<160)||z>165;
 c=(gold?Color{195,142,73}:Color{38,29,24})*(.43+.57*light-.2*n+.07*cos(z*2.4));
 c=c+Color{115,107,90}*(gloss*(gold?1:.44)+.18*exp(-pow(10*(n-.76),2)));
 }else{
 double grain=sin(n*42+.008*z)+.6*sin(n*91+.025*z)+.4*cos(n*132-z*.01);
 c=Color{125,63,29}*(.52+.48*light-.31*n+.054*grain)+Color{57,49,39}*gloss;
 }
 put(dst,mix(bg,c,alpha));
 }
 }
}
void render(unsigned char*out,int stride,double t){
 for(int y=0;y<900;y++)memcpy(out+y*stride,base+y*3600,3600);
 for(auto&p:dots){
 double age=t-p.b;
 Color c=age>.23?p.ink:mix(mix(p.paper,p.mid,ease((t-p.a)*65+.5)),p.ink,ease(age*65+.5));
 if(age>0&&age<.23)c=c*(1-.085*(1-age/.23));
 put(out+p.y*stride+4*p.x,c);
 }
 if(t<7.87)brush(out,stride,t);
}
