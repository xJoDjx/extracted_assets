




exports.lighter=function(sourceColor,brightness){

"#"==sourceColor[0]&&(
sourceColor=sourceColor.slice(1));var

startColorJizz=new Hex("0x"+sourceColor),

destinationColor_Colorjizz=startColorJizz.brightness(brightness);

return"#"+destinationColor_Colorjizz.toString();
};

{
var Base=function(){
arguments.length&&(
this==window?
Base.prototype.extend.call(arguments[0],arguments.callee.prototype):

this.extend(arguments[0]));


};
Base.version="1.0.2",
Base.prototype={
extend:function(source,value){
var extend=Base.prototype.extend;
if(2==arguments.length){
var ancestor=this[source];
if(ancestor instanceof Function&&value instanceof Function&&ancestor.valueOf()!=value.valueOf()&&/\bbase\b/.test(value)){
var method=value;
value=function(){
var previous=this.base;
this.base=ancestor;
var returnValue=method.apply(this,arguments);

return this.base=previous,returnValue;
},
value.valueOf=function(){
return method;
},
value.toString=function(){
return method+"";
};
}
return this[source]=value;
}if(source){var
_prototype={
toSource:null},

_protected=["toString","valueOf"];
Base._prototyping&&(
_protected[2]="constructor");
for(var i=0;name=_protected[i];i++)
source[name]!=_prototype[name]&&
extend.call(this,name,source[name]);


for(var name in source)
_prototype[name]||
extend.call(this,name,source[name]);


}
return this;
},
base:function(){
}},

Base.extend=function(_instance,_static){
var extend=Base.prototype.extend;
_instance||(
_instance={}),
Base._prototyping=!0;
var _prototype=new this;
extend.call(_prototype,_instance);
var constructor=_prototype.constructor;
_prototype.constructor=this,
delete Base._prototyping;
var klass=function(){
Base._prototyping||
constructor.apply(this,arguments),
this.constructor=klass;
};
klass.prototype=_prototype,
klass.extend=this.extend,
klass.implement=this.implement,
klass.toString=function(){
return constructor+"";
},
extend.call(klass,_static);
var object=constructor?klass:_prototype;


return object.init instanceof Function&&object.init(),object;
},
Base.implement=function(_interface){
_interface instanceof Function&&(
_interface=_interface.prototype),
this.prototype.extend(_interface);
};var
AbstractColor=Base.extend({
constructor:function(){
this.warn();
},
toHex:function(){
this.warn();
},
toRGB:function(){
this.warn();
},
toXYZ:function(){
this.warn();
},
toYxy:function(){
this.warn();
},
toCIELab:function(){
this.warn();
},
toCIELCh:function(){
this.warn();
},
toCMY:function(){
this.warn();
},
toCMYK:function(){
this.warn();
},
toHSV:function(){
this.warn();
},
distance:function(destinationColor){var _Mathpow=


Math.pow,a=this.toCIELab(),b=destinationColor.toCIELab();return Math.sqrt(_Mathpow(a.l-b.l,2)+_Mathpow(a.a-b.a,2)+_Mathpow(a.b-b.b,2));
},
websafe:function(){var
c=["00","CC","33","66","99","FF"],
palette=[];
for(i=0;6>i;i++)
for(j=0;6>j;j++)
for(k=0;6>k;k++)
palette.push(new Hex(c[i]+c[j]+c[k]));



return this.match(palette);
},
match:function(palette){


for(var
cdistance,distance=null,closest=null,i=0;i<palette.length;i++)cdistance=this.distance(palette[i]),(
null==distance||distance>cdistance)&&(
distance=cdistance,
closest=palette[i]);


return closest[this.toSelf]();
},
equal:function(parts,include){
null==include&&(
include=!1),
2>parts&&(
parts=2);var
distance=360/parts,
palette=[];
include&&
palette.push(this);
for(var i=1;i<parts;i++)
palette.push(this.hue(distance*i)[this.toSelf]());

return palette;
},
split:function(include){
null==include&&(
include=!1);
var rtn=[];




return rtn.push(this.hue(150)[this.toSelf]()),include&&rtn.push(this),rtn.push(this.hue(-150)[this.toSelf]()),rtn;
},
complement:function(include){
null==include&&(
include=!1);
var rtn=[this.hue(180)[this.toSelf]()];


return include&&rtn.unshift(this),rtn;
},
sweetspot:function(include){var _Mathmin=



Math.min,_Mathround=Math.round;null==include&&(include=!1);var colors=[this.toHSV()];colors[1]=new HSV(colors[0].h,_Mathround(.3*colors[0].s),_Mathmin(_Mathround(1.3*colors[0].v),100)),
colors[3]=new HSV((colors[0].h+300)%360,colors[0].s,colors[0].v),
colors[2]=new HSV(colors[1].h,_Mathmin(_Mathround(1.2*colors[1].s),100),_Mathmin(_Mathround(.5*colors[1].v),100)),
colors[4]=new HSV(colors[2].h,0,(colors[2].v+50)%100),
colors[5]=new HSV(colors[4].h,colors[4].s,(colors[4].v+50)%100),
include||
colors.shift();

for(var i=0;i<colors.length;i++)
colors[i]=colors[i][this.toSelf]();

return colors;
},
analogous:function(include){
null==include&&(
include=!1);
var rtn=[];




return rtn.push(this.hue(30)[this.toSelf]()),include&&rtn.push(this),rtn.push(this.hue(-30)[this.toSelf]()),rtn;
},
rectangle:function(sidelength,include){
null==include&&(
include=!1);var
side1=sidelength,
side2=(360-2*sidelength)/2,
current=this.toCIELCh(),
rtn=[this.hue(side1)[this.toSelf](),this.hue(side1+side2)[this.toSelf](),this.hue(side1+side2+side1)[this.toSelf]()];


return include&&rtn.unshift(this),rtn;
},
range:function(destinationColor,steps,include){var _Mathfloor=







Math.floor;null==include&&(include=!1);var a=this.toRGB(),b=destinationColor.toRGB(),colors=[];for(steps--,n=1;n<steps;n++){var nr=_Mathfloor(a.r+n*(b.r-a.r)/steps),
ng=_Mathfloor(a.g+n*(b.g-a.g)/steps),
nb=_Mathfloor(a.b+n*(b.b-a.b)/steps);
colors.push(new RGB(nr,ng,nb)[this.toSelf]());
}




return include&&(colors.unshift(this),colors.push(destinationColor[this.toSelf]())),colors;
},
greyscale:function(){var
a=this.toRGB(),
ds=.3*a.r+.59*a.g+.11*a.b;
return new RGB(ds,ds,ds)[this.toSelf]();
},
hue:function(degreeModifier){
var a=this.toCIELCh();

return a.h+=degreeModifier,a[this.toSelf]();
},
saturation:function(satModifier){var _Mathmax=


Math.max,_Mathmin2=Math.min,a=this.toHSV();
return a.s+=satModifier/100,a.s=_Mathmin2(1,_Mathmax(0,a.s)),a[this.toSelf]();
},
brightness:function(brightnessModifier){
var a=this.toCIELab();

return a.l+=brightnessModifier,a[this.toSelf]();
},
warn:function(){
alert("AbstractColor should not be created directly. Treat this as an abstract class.");
}}),


Hex=AbstractColor.extend({
constructor:function(hex){
this.hex=hex;
},
toHex:function(){
return this;
},
toRGB:function(){var
r=(16711680&this.hex)>>16,
g=(65280&this.hex)>>8,
b=255&this.hex;
return new RGB(r,g,b);
},
toXYZ:function(){
return this.toRGB().toXYZ();
},
toYxy:function(){
return this.toRGB().toYxy();
},
toHSV:function(){
return this.toRGB().toHSV();
},
toCMY:function(){
return this.toRGB().toCMY();
},
toCMYK:function(){
return this.toCMY().toCMYK();
},
toCIELab:function(){
return this.toXYZ().toCIELab();
},
toCIELCh:function(){
return this.toCIELab().toCIELCh();
},
toString:function(){
var s=this.hex.toString(16);
return("000000".substr(0,6-s.length)+s).toUpperCase();
},
toSelf:"toHex"},
{
fromString:function(str){

return str=(str+"").replace(/[^a-f0-9]/gi,""),new Hex(parseInt(str,16));
}}),


RGB=AbstractColor.extend({
constructor:function(r,g,b){var _Mathmax2=
Math.max,_Mathmin3=Math.min;this.r=_Mathmin3(255,_Mathmax2(r,0)),
this.g=_Mathmin3(255,_Mathmax2(g,0)),
this.b=_Mathmin3(255,_Mathmax2(b,0));
},
toHex:function(){
return new Hex(this.r<<16|this.g<<8|this.b);
},
toRGB:function(){
return this;
},
toXYZ:function(){var _Mathpow2=




Math.pow,tmp_r=this.r/255,tmp_g=this.g/255,tmp_b=this.b/255;.04045<tmp_r?tmp_r=_Mathpow2((tmp_r+.055)/1.055,2.4):

tmp_r/=12.92,

.04045<tmp_g?
tmp_g=_Mathpow2((tmp_g+.055)/1.055,2.4):

tmp_g/=12.92,

.04045<tmp_b?
tmp_b=_Mathpow2((tmp_b+.055)/1.055,2.4):

tmp_b/=12.92,

tmp_r*=100,
tmp_g*=100,
tmp_b*=100;var
x=.4124*tmp_r+.3576*tmp_g+.1805*tmp_b,
y=.2126*tmp_r+.7152*tmp_g+.0722*tmp_b,
z=.0193*tmp_r+.1192*tmp_g+.9505*tmp_b;
return new XYZ(x,y,z);
},
toYxy:function(){
return this.toXYZ().toYxy();
},
toHSV:function(){var




h,s,
min,max,_Mathmax3=

Math.max,_Mathmin4=Math.min,r=this.r/255,g=this.g/255,b=this.b/255,v=0,delta=0;


if(min=_Mathmin4(r,g,b),max=_Mathmax3(r,g,b),v=max,delta=max-min,1==r&&1==g&&1==b)
return new HSV(0,0,100);

if(0!=max)
s=delta/max;else



return s=0,h=-1,new HSV(h,s,v);













return h=r==max?(g-b)/delta:g==max?2+(b-r)/delta:4+(r-g)/delta,h*=60,0>h&&(h+=360),new HSV(h,100*s,100*v);
},
toCMY:function(){var
C=1-this.r/255,
M=1-this.g/255,
Y=1-this.b/255;
return new CMY(C,M,Y);
},
toCMYK:function(){
return this.toCMY().toCMYK();
},
toCIELab:function(){
return this.toXYZ().toCIELab();
},
toCIELCh:function(){
return this.toCIELab().toCIELCh();
},
toString:function(){
return this.r+","+this.g+","+this.b;
},
toSelf:"toRGB"}),


HSV=AbstractColor.extend({
constructor:function(h,s,v){
this.h=h,
this.s=s,
this.v=v;
},
toHex:function(){
return this.toRGB().toHex();
},
toRGB:function(){var
h=this.h/360,
s=this.s/100,
v=this.v/100;

if(0==s)var
R=255*v,
G=255*v,
B=255*v;else
{
var_h=6*h,
6==var_h&&(
var_h=0),
var_i=Math.floor(var_h),
var_1=v*(1-s),
var_2=v*(1-s*(var_h-var_i)),
var_3=v*(1-s*(1-(var_h-var_i))),

0==var_i?(
var_r=v,
var_g=var_3,
var_b=var_1):
1==var_i?(
var_r=var_2,
var_g=v,
var_b=var_1):
2==var_i?(
var_r=var_1,
var_g=v,
var_b=var_3):
3==var_i?(
var_r=var_1,
var_g=var_2,
var_b=v):
4==var_i?(
var_r=var_3,
var_g=var_1,
var_b=v):(

var_r=v,
var_g=var_1,
var_b=var_2);var


R=255*var_r,
G=255*var_g,
B=255*var_b;
}

return new RGB(R,G,B);
},
toXYZ:function(){
return this.toRGB().toXYZ();
},
toYxy:function(){
return this.toXYZ().toYxy();
},
toHSV:function(){
return this;
},
toCMY:function(){
return this.toRGB().toCMY();
},
toCMYK:function(){
return this.toCMY().toCMYK();
},
toCIELab:function(){
return this.toRGB().toCIELab();
},
toCIELCh:function(){
return this.toCIELab().toCIELCh();
},
toString:function(){
return this.h+","+this.s+","+this.v;
},
toSelf:"toHSV"}),


CMY=AbstractColor.extend({
constructor:function(c,m,y){
this.c=c,
this.m=m,
this.y=y;
},
toHex:function(){
return this.toRGB().toHex();
},
toRGB:function(){var
R=255*(1-this.c),
G=255*(1-this.m),
B=255*(1-this.y);
return new RGB(R,G,B);
},
toXYZ:function(){
return this.toRGB().toXYZ();
},
toYxy:function(){
return this.toXYZ().toYxy();
},
toHSV:function(){
return this.toRGB().toHSV();
},
toCMY:function(){
return this;
},
toCMYK:function(){
var var_K=1;







if(this.c<var_K&&(var_K=this.c),this.m<var_K&&(var_K=this.m),this.y<var_K&&(var_K=this.y),1==var_K)var
C=0,
M=0,
Y=0;else var

C=(this.c-var_K)/(1-var_K),
M=(this.m-var_K)/(1-var_K),
Y=(this.y-var_K)/(1-var_K);

var K=var_K;
return new CMYK(C,M,Y,K);
},
toCIELab:function(){
return this.toRGB().toCIELab();
},
toCIELCh:function(){
return this.toCIELab().toCIELCh();
},
toString:function(){
return this.c+","+this.m+","+this.y;
},
toSelf:"toCMY"}),


CMYK=AbstractColor.extend({
constructor:function(c,m,y,k){
this.c=c,
this.m=m,
this.y=y,
this.k=k;
},
toHex:function(){
return this.toRGB().toHex();
},
toRGB:function(){
return this.toCMY().toRGB();
},
toXYZ:function(){
return this.toRGB().toXYZ();
},
toYxy:function(){
return this.toXYZ().toYxy();
},
toHSV:function(){
return this.toRGB().toHSV();
},
toCMY:function(){var
C=this.c*(1-this.k)+this.k,
M=this.m*(1-this.k)+this.k,
Y=this.y*(1-this.k)+this.k;
return new CMY(C,M,Y);
},
toCMYK:function(){
return this;
},
toCIELab:function(){
return this.toRGB().toCIELab();
},
toCIELCh:function(){
return this.toCIELab().toCIELCh();
},
toString:function(){
return this.c+","+this.m+","+this.y+","+this.k;
},
toSelf:"toCMYK"}),


XYZ=AbstractColor.extend({
constructor:function(x,y,z){
this.x=x,
this.y=y,
this.z=z;
},
toHex:function(){
return this.toRGB().toHex();
},
toRGB:function(){var _Mathround2=























Math.round,_Mathpow3=Math.pow,var_X=this.x/100,var_Y=this.y/100,var_Z=this.z/100,var_R=3.2406*var_X+-1.5372*var_Y+-.4986*var_Z,var_G=-.9689*var_X+1.8758*var_Y+.0415*var_Z,var_B=.0557*var_X+-.204*var_Y+1.057*var_Z;var_R=.0031308<var_R?1.055*_Mathpow3(var_R,1/2.4)-.055:12.92*var_R,var_G=.0031308<var_G?1.055*_Mathpow3(var_G,1/2.4)-.055:12.92*var_G,var_B=.0031308<var_B?1.055*_Mathpow3(var_B,1/2.4)-.055:12.92*var_B;var r=_Mathround2(255*var_R),
g=_Mathround2(255*var_G),
b=_Mathround2(255*var_B);

return new RGB(r,g,b);
},
toXYZ:function(){
return this;
},
toYxy:function(){var
Y=this.y,
x=this.x/(this.x+this.y+this.z),
y=this.y/(this.x+Y+this.z);
return new Yxy(Y,x,y);
},
toHSV:function(){
return this.toRGB().toHSV();
},
toCMY:function(){
return this.toRGB().toCMY();
},
toCMYK:function(){
return this.toCMY().toCMYK();
},
toCIELab:function(){var _Mathpow4=










Math.pow,Xn=95.047,Yn=100,Zn=108.883,x=this.x/Xn,y=this.y/Yn,z=this.z/Zn;














if(x=.008856<x?_Mathpow4(x,1/3):7.787*x+16/116,y=.008856<y?_Mathpow4(y,1/3):7.787*y+16/116,z=.008856<z?_Mathpow4(z,1/3):7.787*z+16/116,.008856<y)
var l=116*y-16;else

var l=903.3*y;var

a=500*(x-y),
b=200*(y-z);

return new CIELab(l,a,b);
},
toCIELCh:function(){
return this.toCIELab().toCIELCh();
},
toString:function(){
return this.x+","+this.y+","+this.z;
},
toSelf:"toXYZ"}),


Yxy=AbstractColor.extend({
constructor:function(Y,x,y){
this.Y=Y,
this.x=x,
this.y=y;
},
toHex:function(){
return this.toXYZ().toHex();
},
toRGB:function(){
return this.toXYZ().toRGB();
},
toXYZ:function(){var
X=this.x*(this.Y/this.y),
Y=this.Y,
Z=(1-this.x-this.y)*(this.Y/this.y);
return new XYZ(X,Y,Z);
},
toYxy:function(){
return this;
},
toHSV:function(){
return this.toXYZ().toHSV();
},
toCMY:function(){
return this.toXYZ().toCMY();
},
toCMYK:function(){
return this.toXYZ().toCMYK();
},
toCIELab:function(){
return this.toXYZ().toCIELab();
},
toCIELCh:function(){
return this.toXYZ().toCIELCh();
},
toString:function(){
return this.Y+","+this.x+","+this.y;
},
toSelf:"toYxy"}),


CIELCh=AbstractColor.extend({
constructor:function(l,c,h){
this.l=l,
this.c=c,
this.h=360>h?h:h-360;
},
toHex:function(){
return this.toCIELab().toHex();
},
toRGB:function(){
return this.toCIELab().toRGB();
},
toXYZ:function(){
return this.toCIELab().toXYZ();
},
toYxy:function(){
return this.toXYZ().toYxy();
},
toHSV:function(){
return this.toCIELab().toHSV();
},
toCMY:function(){
return this.toCIELab().toCMY();
},
toCMYK:function(){
return this.toCIELab().toCMYK();
},
toCIELab:function(){var
l=this.l,
hradi=this.h*(Math.PI/180),
a=Math.cos(hradi)*this.c,
b=Math.sin(hradi)*this.c;
return new CIELab(l,a,b);
},
toCIELCh:function(){
return this;
},
toString:function(){
return this.l+","+this.c+","+this.h;
},
toSelf:"toXYZ"}),


CIELab=AbstractColor.extend({
constructor:function(l,a,b){
this.l=l,
this.a=a,
this.b=b;
},
toHex:function(){
return this.toRGB().toHex();
},
toRGB:function(){
return this.toXYZ().toRGB();
},
toXYZ:function(){var _Mathpow5=








Math.pow,ref_X=95.047,ref_Y=100,ref_Z=108.883,var_Y=(this.l+16)/116,var_X=this.a/500+var_Y,var_Z=var_Y-this.b/200;

















return var_Y=.008856<_Mathpow5(var_Y,3)?_Mathpow5(var_Y,3):(var_Y-16/116)/7.787,var_X=.008856<_Mathpow5(var_X,3)?_Mathpow5(var_X,3):(var_X-16/116)/7.787,var_Z=.008856<_Mathpow5(var_Z,3)?_Mathpow5(var_Z,3):(var_Z-16/116)/7.787,x=ref_X*var_X,y=ref_Y*var_Y,z=ref_Z*var_Z,new XYZ(x,y,z);
},
toYxy:function(){
return this.toXYZ().toYxy();
},
toHSV:function(){
return this.toRGB().toHSV();
},
toCMY:function(){
return this.toRGB().toCMY();
},
toCMYK:function(){
return this.toCMY().toCMYK();
},
toCIELab:function(){
return this;
},
toCIELCh:function(){var _Mathabs=





Math.abs,_MathPI=Math.PI,_Mathpow6=



Math.pow,var_H=Math.atan2(this.b,this.a);var_H=0<var_H?180*(var_H/_MathPI):360-180*(_Mathabs(var_H)/_MathPI);var l=this.l,c=Math.sqrt(_Mathpow6(this.a,2)+_Mathpow6(this.b,2)),
h=var_H;

return new CIELCh(l,c,h);
},
toString:function(){
return this.l+","+this.a+","+this.b;
},
toSelf:"toCIELab"});

};