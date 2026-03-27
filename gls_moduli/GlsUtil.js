var

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal;

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};


var GlsUtil=function(){
};

GlsUtil.prototype.replaceAt=function(str,index,character){
return str.substr(0,index)+character+str.substr(index+character.length);
},


GlsUtil.prototype.padding_left=function(s,c,n){



if(s+="",!c||s.length>=n)
return s;




for(var max=(n-s.length)/c.length,i=0;i<max;i++)
s=c+s;

return s;
},


GlsUtil.prototype.padding_right=function(s,c,n){



if(s+="",!s||!c||s.length>=n)
return s;



for(var max=(n-s.length)/c.length,i=0;i<max;i++)
s+=c;

return s;
},

GlsUtil.prototype.Mid=function(s,start,len){return(

1>start&&(
start=1),

0>=len?
"":
len>(s+"").length?
s:

s.substr(start-1,len));

},

GlsUtil.prototype.Left=function(str,n){return(

0>=n?
"":
n>(str+"").length?
str:

(str+"").substring(0,n));
},

GlsUtil.prototype.Right=function(str,n){

if(0>=n)
return"";
if(n>(str+"").length)
return str;

var iLen=(str+"").length;
return(str+"").substring(iLen,iLen-n);


},

GlsUtil.prototype.StrDup=function(number,character){

try{
return Array(parseInt(number)+1).join(character);
}catch(excp){
return"";
}

},


GlsUtil.prototype.FillBlankRight=function(tmpstr,nchar){return(

""==tmpstr?
this.StrDup(nchar," "):

this.padding_right(tmpstr," ",nchar));


},

GlsUtil.prototype.FillBlankLeft=function(tmpstr,nchar){return(

""==tmpstr?
this.StrDup(nchar," "):

this.padding_left(tmpstr," ",nchar));


},

GlsUtil.prototype.RiempiZeroSx=function(Testo,LenTesto){
return this.padding_left(Testo,"0",LenTesto);
},

GlsUtil.prototype.RiempiZeroDx=function(Testo,LenTesto){
return this.padding_right(Testo,"0",LenTesto);
},

GlsUtil.prototype.AdaptStr=function(tmpstr,lungstr){
return this.padding_right(tmpstr," ",lungstr);
},

GlsUtil.prototype.IsWiFiNetwork=function(){

if(!0==settingsManager.getValue("sFlagAccessoConSim"))
return!0;









try{var


globalIPAddress=settingsManager.getValue("globalIPAddress"),
tok=globalIPAddress.split("."),
netclass=tok[0]+"."+tok[1];return(

Ti.API.info("########################### IsWiFiNetwork   globalIPAddress   "+globalIPAddress+"  ###########################"),
Ti.API.info("########################### IsWiFiNetwork   Network class   "+netclass+"  ###########################"),


"10.58"===netclass||

"10.61"===netclass||

"172.25"===netclass);





}catch(exception){
return!1;
}
},

GlsUtil.prototype.IsWiFiNetworkByIP=function(ipAddress){


var sSede=settingsManager.getValue("sSede");
if("Y"==this.Left(sSede.toUpperCase(),1))
return!0;



try{var

tok=ipAddress.split("."),
netclass=tok[0]+"."+tok[1];return(

Ti.API.info("########################### IsWiFiNetwork   globalIPAddress   "+ipAddress+"  ###########################"),
Ti.API.info("########################### IsWiFiNetwork   Network class   "+netclass+"  ###########################"),


"10.58"===netclass||

"10.61"===netclass||

"172.25"===netclass);





}catch(exception){
return!1;
}

},

GlsUtil.prototype.StrReverse=function(name){
return name.split("").reverse().join("");
},

GlsUtil.prototype.IsValidName=function(strname){var _StringfromCharCode=

String.fromCharCode;return!(-1<strname.indexOf(_StringfromCharCode(47)))&&!(

-1<strname.indexOf(_StringfromCharCode(92)))&&!(

-1<strname.indexOf(":"))&&!(

-1<strname.indexOf("*"))&&!(

-1<strname.indexOf("<"))&&!(

-1<strname.indexOf(">"))&&!(

-1<strname.indexOf("|"))&&!(

-1<strname.indexOf("?"))&&!(

-1<strname.indexOf("~"))&&!(

-1<strname.indexOf("@"))&&!(

-1<strname.indexOf("\"\""));



},

GlsUtil.prototype.CleanString=function(tmpstr){var _StringfromCharCode2=




String.fromCharCode,strname=tmpstr;































return-1<strname.indexOf(_StringfromCharCode2(47))&&(strname=strname.replace(/[\/]/g," ")),-1<strname.indexOf(_StringfromCharCode2(92))&&(strname=strname.replace(/[\\]/g," ")),-1<strname.indexOf(":")&&(strname=strname.replace(/[:]/g," ")),-1<strname.indexOf("*")&&(strname=strname.replace(/[*]/g," ")),-1<strname.indexOf("<")&&(strname=strname.replace(/</g," ")),-1<strname.indexOf(">")&&(strname=strname.replace(/>/g," ")),-1<strname.indexOf("|")&&(strname=strname.replace(/[|]/g," ")),-1<strname.indexOf("\"\"")&&(strname=strname.replace(/""/g," ")),strname;
},

GlsUtil.prototype.IsLetterOrNumber=function(Keychar){
var filter="/^[A-Za-z0-9]+$/";return!!

"/^[A-Za-z0-9]+$/".test(Keychar);




},

GlsUtil.prototype.FormatDesAutisti=function(descrizione){
return this.padding_right(descrizione," ",21);
},

GlsUtil.prototype.GetDescCausale=function(CodCaus){

if(""==CodCaus.trim())
return"";
if(!1==isNumeric(CodCaus))
return"";var


lrecord,
srecord,fCausali=require("/gls_moduli/libTextDataBase").createlibTextDataBase();return(

fCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSALI),

lrecord=fCausali.DbTextFind(CodCaus.trim(),2),
0>=lrecord)?(
fCausali.DbTextClose(),
""):(


srecord=fCausali.DbTextRecord(lrecord),
fCausali.DbTextClose(),

this.Mid(srecord,6,32).trim());
},

GlsUtil.prototype.GetTerzoOttetto=function(IPAddress){
var result="0";

try{
var tok=IPAddress.split(".");
result=tok[2];
}catch(exception){
}
return result;
},

exports.createGlsUtil=function(){
return new GlsUtil;
};