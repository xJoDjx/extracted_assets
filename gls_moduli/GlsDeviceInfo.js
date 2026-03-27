var GlsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
androidUtils=require("ch.iconmedia.androidutils"),
systemInfo=androidUtils.getSystemInfo(),
objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),






App=require("/lib/setup").App,


GlsDeviceInfo=function(){
};





GlsDeviceInfo.prototype.isAndroid10_Plus=function(){return!!(

29<=systemInfo.VERSION_SDK_NUMBER);





},


GlsDeviceInfo.prototype.getDeviceSerialNumber=function(){var

byod_release=Ti.App.Properties.getBool("byod_release"),

SERIAL_DEVICE=null;

if(byod_release&&29<=systemInfo.VERSION_SDK_NUMBER){
var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.FILE_CODE_SERIAL_DEVICE),
SERIAL_DEVICE=fCode.DbTextFirst(),
fCode.DbTextClose();

}else{

SERIAL_DEVICE=androidUtils.getDeviceSerialNumber();

try{
SERIAL_DEVICE=androidUtils.getDeviceSerialNumber(),

"UNKNOWN"==SERIAL_DEVICE.toUpperCase()&&(
SERIAL_DEVICE=androidUtils.getAndroidIdNumber());

}catch(e){
GlsGeneral.WriteLog("GET DEVICE SERIAL NUMBER -  "+e),
SERIAL_DEVICE="UNKNOWN";
}

}

return SERIAL_DEVICE;
},


GlsDeviceInfo.prototype.getDeviceIMEI=function(){

var byod_release=Ti.App.Properties.getBool("byod_release");

if(byod_release&&
29<=systemInfo.VERSION_SDK_NUMBER){

var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.FILE_CODE_IMEI);
var IMEI=fCode.DbTextFirst();


if(fCode.DbTextClose(),null!=IMEI&&15==IMEI.length)
return IMEI;
}


return androidUtils.getDeviceIMEI();
},


GlsDeviceInfo.prototype.getSIMSerialNumber=function(){

var byod_release=Ti.App.Properties.getBool("byod_release");

if(byod_release&&
29<=systemInfo.VERSION_SDK_NUMBER){

var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.FILE_CODE_SIM);
var SIMSerialNumber=fCode.DbTextFirst();


if(fCode.DbTextClose(),null!=SIMSerialNumber&&19<=SIMSerialNumber.length)
return SIMSerialNumber;
}


return androidUtils.getSIMSerialNumber();
},


exports.createGlsDeviceInfo=function(){
return new GlsDeviceInfo;
},


GlsDeviceInfo.prototype.writeFileCodeDeviceSerial=function(code){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_CODE_SERIAL_DEVICE)&&(
!1==objlibFileSystem.ExistDir(GlsGlobal.DIR_PROGRAMPATH)&&
objlibFileSystem.MakeDir(GlsGlobal.DIR_PROGRAMPATH),

objlibFileSystem.CreateFile(GlsGlobal.FILE_CODE_SERIAL_DEVICE));


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextCreate(GlsGlobal.FILE_CODE_SERIAL_DEVICE),
fCode.DbTextAppend(code),
fCode.DbTextClose();
},


GlsDeviceInfo.prototype.writeFileCodeIMEI=function(code){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_CODE_IMEI)&&(
!1==objlibFileSystem.ExistDir(GlsGlobal.DIR_PROGRAMPATH)&&
objlibFileSystem.MakeDir(GlsGlobal.DIR_PROGRAMPATH),

objlibFileSystem.CreateFile(GlsGlobal.FILE_CODE_IMEI));


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextCreate(GlsGlobal.FILE_CODE_IMEI),
fCode.DbTextAppend(code),
fCode.DbTextClose();
},


GlsDeviceInfo.prototype.writeFileCodeSIM=function(code){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_CODE_SIM)&&(
!1==objlibFileSystem.ExistDir(GlsGlobal.DIR_PROGRAMPATH)&&
objlibFileSystem.MakeDir(GlsGlobal.DIR_PROGRAMPATH),

objlibFileSystem.CreateFile(GlsGlobal.FILE_CODE_SIM));


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextCreate(GlsGlobal.FILE_CODE_SIM),
fCode.DbTextAppend(code),
fCode.DbTextClose();
},


GlsDeviceInfo.prototype.getActvationMode=function(){
var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
if(!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_ACTIVATION))
return null;


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.FILE_ACTIVATION);
var activation=fCode.DbTextFirst();

return fCode.DbTextClose(),activation;
},

GlsDeviceInfo.prototype.setActivationMode=function(mode){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_ACTIVATION)&&(
!1==objlibFileSystem.ExistDir(GlsGlobal.DIR_PROGRAMPATH)&&
objlibFileSystem.MakeDir(GlsGlobal.DIR_PROGRAMPATH),

objlibFileSystem.CreateFile(GlsGlobal.FILE_ACTIVATION));


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextCreate(GlsGlobal.FILE_ACTIVATION),
fCode.DbTextAppend(mode);var

currentTime=new Date,

month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),

now_date=month+"/"+day+"/"+year;

fCode.DbTextAppend(now_date),

fCode.DbTextClose();
},


GlsDeviceInfo.prototype.getActivationDate=function(){

var date_activation=getActivationDate();return(

null==date_activation?
null:

new Date(date_activation));
};


function getActivationDate(){
var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
if(!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_ACTIVATION))
return null;


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.FILE_ACTIVATION);
var date=fCode.DbTextNext();

return fCode.DbTextClose(),date;
};



GlsDeviceInfo.prototype.IsActivated=function(){

var date_activation=getActivationDate();

if(null==date_activation)
return!1;var

date1=new Date,
date2=new Date(date_activation),


Difference_In_Time=date1.getTime()-date2.getTime(),

Difference_In_Days=Difference_In_Time/86400000;return!!(

7>=Difference_In_Days);



},


GlsDeviceInfo.prototype.IsActivatedBackgroundService=function(){

var date_activation=getActivationDate();

if(null==date_activation)
return!1;var

date1=new Date,
date2=new Date(date_activation),


Difference_In_Time=date1.getTime()-date2.getTime(),

Difference_In_Days=Difference_In_Time/86400000;return!!(

14>=Difference_In_Days);



},


GlsDeviceInfo.prototype.deleteAcitvation=function(){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
if(!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_ACTIVATION))
return!1;


var risp=objlibFileSystem.DeleteFile(GlsGlobal.FILE_ACTIVATION);

return risp;
},


GlsDeviceInfo.prototype.IsLowConnectionSIM=function(){


if(!1==App.settingsManager.getValue("sFlagAccessoConSim")&&
!0===objGlsUtil.IsWiFiNetwork())
return!1;



var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.DIR_PROGRAMPATH+GlsGlobal.MIN_CONNECTIVITY);
var min_connect=fCode.DbTextFirst();
fCode.DbTextClose();

var power_signal=App.settingsManager.getValue("networkOperatorSignalLevel");return(

GlsGeneral.WriteLog("Check connection SIM -> power_signal= "+power_signal),

App.missing(power_signal)||""==power_signal)?(
GlsGeneral.WriteLog("Check connection SIM -> info rete non presente"),
App.settingsManager.setValue("ThreadActivity",!1),!1):((



App.missing(min_connect)||""==min_connect)&&(
min_connect=5),!!(

parseInt(power_signal)<=parseInt(min_connect))&&(
GlsGeneral.WriteLog("LOW SIGNAL CONNECTION SIM! - MIN CONNECT= "+min_connect+" - POWER SIGNAL= "+power_signal),
App.settingsManager.setValue("ThreadActivity",!1),!0));




},



GlsDeviceInfo.prototype.getMacAddress=function(){

var byod_release=Ti.App.Properties.getBool("byod_release");

if(byod_release&&33<=systemInfo.VERSION_SDK_NUMBER){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

if(!0==objlibFileSystem.ExistFile(GlsGlobal.FILE_MAC_ADDRESS)){
var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextOpenOnly(GlsGlobal.FILE_MAC_ADDRESS);
var macaddress=fCode.DbTextFirst();

return fCode.DbTextClose(),macaddress;
}
return androidUtils.getDeviceMacAddress();


}

return androidUtils.getDeviceMacAddress();
},

GlsDeviceInfo.prototype.writeFileMacAddress=function(code){

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

!1==objlibFileSystem.ExistFile(GlsGlobal.FILE_MAC_ADDRESS)&&(
!1==objlibFileSystem.ExistDir(GlsGlobal.DIR_PROGRAMPATH)&&
objlibFileSystem.MakeDir(GlsGlobal.DIR_PROGRAMPATH),

objlibFileSystem.CreateFile(GlsGlobal.FILE_MAC_ADDRESS));


var fCode=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fCode.DbTextCreate(GlsGlobal.FILE_MAC_ADDRESS),
fCode.DbTextAppend(code),
fCode.DbTextClose();
};