var









App=require("/lib/setup").App,
MVC=require("/lib/mvc").MVC,
_=require("/lib/components/underscore")._,

GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),


Controller=MVC.Controller.extend(

{








init:function(win,filename,params){
this._super(win),

this.controllerFileName=filename,
this.startupParams=params,
this.restoreParameters=params,


this.windowDisposable=!1,

this.layout();

},
isDisposable:function(){

return this.windowDisposable;
},
getModuleFilename:function(){
return this.controllerFileName;
},
getStartupParameters:function(){
return this.startupParams;
},
setRestoreParameters:function(restoreParams){

this.restoreParameters=restoreParams;
},
getRestoreParameters:function(){return(

void 0!==this.restoreParameters&&null!==this.restoreParameters?
this.restoreParameters:

null);
},
setAnimationCompletedAction:function(callback){
this.animationCompletedAction=callback;

},
onAnimationCompleted:function(params){

try{
this.animationCompletedAction!==void 0&&null!==this.animationCompletedAction&&
this.animationCompletedAction(params);

}catch(excp){
Ti.API.error("[frmMainScreenWindowAnimationCompleted] Exception:"+excp);
}

},
setAnimationStartingAction:function(callback){
this.animationStartingAction=callback;

},
onAnimationStarting:function(params){

try{
this.animationStartingAction!==void 0&&null!==this.animationStartingAction&&
this.animationStartingAction(params);

}catch(excp){
Ti.API.error("[frmMainScreenWindowAnimationCompleted] Exception:"+excp);
}

},




layout:function(){





















function doNothing(){

}





function onCompleted(){
container.onAnimationCompleted();
}var intentMgr=require("/gls_moduli/intentManager").createIntentManager(),controllerRef=this,notificationEnabled=!0,_isInitializing=!1,win=this.win,p=this.startupParams,container=require("ui/handheld/android/component/frmmainView_BYOD").getCenterView(p);win.add(container),container.setParent(win);;win.addEventListener("androidback",doNothing),win.addEventListener("android:back",doNothing),

this.setAnimationCompletedAction(onCompleted),

win.innerClose=function(){
onCloseCleanup();
},

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{


function GetWiFiSSIDByModalitaAccessPoint(TagModoWiFi){

var wifi_value="";

switch(TagModoWiFi){

case App.glsGlobal.TagModoWiFi.SEDE_WPA:
wifi_value="apwsymbol3090";
break;
case App.glsGlobal.TagModoWiFi.CSM_WPA:
wifi_value="apwsymbol3090cs";
break;
case App.glsGlobal.TagModoWiFi.GLS_WPA:
wifi_value="apwsymbol3090it";
break;
case App.glsGlobal.TagModoWiFi.SEDE_WEP:
wifi_value="apwsymbol3090itW";
break;
case App.glsGlobal.TagModoWiFi.CSM_WEP:
wifi_value="apwsymbol3090itWCSM";
break;
case App.glsGlobal.TagModoWiFi.GLS_WEP:
wifi_value="apwsymbol3090itWGLS";
break;
case App.glsGlobal.TagModoWiFi.GLS_TEST_WEP:
wifi_value="apwsymbol3090itWTEST";
break;
case App.glsGlobal.TagModoWiFi.CSM_PLUS_WPA:
wifi_value="apwsymbol3090csplus";
break;
default:
wifi_value="";}




return wifi_value;
}



function beforeLoad(){


var permissionMgr=require("/libraries/permissionManager/permissionManager");

permissionMgr.storagePermission(function(){var

folderMgr=require("ch.iconmedia.foldermgr"),

externalDirs=folderMgr.getExternalFileDirs();

Ti.API.info("###### External dirs are "+externalDirs),

Ti.API.info("###### START creating folders in mainscreenwindow ");

var path=App.getAndroidAppData();

Ti.API.info("###### PATH is "+path);

var baseP=Ti.Filesystem.getFile(path);
if(!baseP.exists()){
var result=baseP.createDirectory();

Ti.API.info("###### CREATING PATH "+path+" with result "+result);
}else;




var dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_DOWNLOADPATH);
if(!dir.exists()){

var result=dir.createDirectory();
Ti.API.info("###### CREATING PATH "+(path+Ti.Filesystem.separator+App.glsGlobal.DIR_DOWNLOADPATH)+" with result "+result);
}else;




dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOADPATH),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOADPATH),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOADPATH),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOADPATH),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOAD_TMP),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOAD_TMP),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOAD_TMP),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOAD_TMP),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_TRXFIRMEDIGITALIPATH),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_TRXFIRMEDIGITALIPATH),
dir.createDirectory()),





dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_NONFIRMEPATH),
dir.exists()||(
Ti.API.info("###### CREATING PATH "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_NONFIRMEPATH),
dir.createDirectory());





try{

Ti.API.info("@@@@@ LOOKING FOR SETUP.INI FILE in mainScreenWindow "+(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME)),
GlsGeneral.WriteLog("@@@@@ LOOKING FOR SETUP.INI FILE in mainScreenWindow "+(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME));


var dest=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME);
if(!dest.exists()){

var src=Titanium.Filesystem.getFile(Ti.Filesystem.resourcesDirectory+App.glsGlobal.INIFILENAME);
src.copy(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),
src=null;
}else{
Ti.API.info("@@@@@ FOUND SETUP.INI FILE in mainScreenWindow "+(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME)),
GlsGeneral.WriteLog("@@@@@ FOUND SETUP.INI FILE in mainScreenWindow "+(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME));

var content=App.iniFileManager.getContent();




if(GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - STEP 1: "+content),GlsGeneral.WriteLog("@@@@@@@ se il contenuto \xE8 vuoto, trasferisco quello iniziale"),""==content||"ERROR"==content){
var src=Titanium.Filesystem.getFile(Ti.Filesystem.resourcesDirectory+App.glsGlobal.INIFILENAME);
src.copy(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),
src=null;
}

}

}catch(exception){
Ti.API.info("###### EXCEPTION while looking for setup.ini "+exception.message),
GlsGeneral.WriteLog("###### EXCEPTION while looking for setup.ini "+exception.message);
}




Ti.API.info("###### END creating folders in mainscreenwindow ");


},function(){


alert("Non \xE8 possibile usare la app senza i necessari permessi.");
}),



Ti.API.info("###### CALLING intentMgr.getTestMode "),

intentMgr.getTestMode(function(status){

before_load_started=!0,
Ti.App.Properties.setBool("test_mode",status);

try{

Ti.API.info("@@@@@@@@ MODALITA TEST - "+status+"      "),
onLoadUniqueID();

}catch(excp){
Ti.API.info("@@@@@@@@ ERRORE DURANTE RICHIESTA MODALITA TEST");
}

}),



setTimeout(function(){
!1==before_load_started?(
Ti.API.info("@@@@@@@@ getTestMode response timeout call onLoad() "),
onLoadUniqueID()):

Ti.API.info("@@@@@@@@ getTestMode response timeout do nothing");

},1e3);
}


function onLoadUniqueID(){

intentMgr.getDeviceUniqueID(function(result){
beforeUniqueIDStarted=!0,
Ti.App.Properties.setString("UDID",result);

try{

Ti.API.info("@@@@@@@@ UNIQUE ID - "+result+"      "),
onLoadMacAddress();

}catch(excp){
Ti.API.info("@@@@@@@@ ERRORE DURANTE RICHIESTA UNIQUE ID");
}

}),

setTimeout(function(){

!1==beforeUniqueIDStarted?(
Ti.API.info("@@@@@@@@ getDeviceUniqueID response timeout call onLoad() "),
onLoadMacAddress()):

Ti.API.info("@@@@@@@@ getDeviceUniqueID response timeout do nothing");


},5e3);

}


function onLoadMacAddress(){var

objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),

macAddress=objDeviceInfo.getMacAddress(),

macAddress=macAddress.replace(/:/g,"");

if(""==macAddress||"020000000000"==macAddress||"000000000000"==macAddress)

try{

intentMgr.getMacAddressKnox(function(result){

macAddress=result,
GlsGeneral.WriteLog("@@@@@@@@ getMacAddressKnox: "+macAddress),

App.missing(macAddress)||""==macAddress?

intentMgr.getMacAddressBluetooth(function(result){

macAddress=result,(

App.missing(macAddress)||""==macAddress)&&(
macAddress="NONDISPXXXXX"),


GlsGeneral.WriteLog("@@@@@@@@ getMacAddressBluetooth: "+macAddress),
objDeviceInfo.writeFileMacAddress(macAddress),
onLoad();

}):(


objDeviceInfo.writeFileMacAddress(macAddress),
onLoad());

});

}catch(excp){
GlsGeneral.WriteLog("@@@@@@@@ ERRORE DURANTE RICHIESTA MAC ADDRESS: "+excp.message),
onLoad();
}else


onLoad();


}



function onLoad(){
!1===App.iniSharingEnabled?(

Ti.API.info("@@@@@@@@ standard startup --> no settings sharing "),

container.load()):(



Ti.API.info("@@@@@@@@ DashboardBox startup --> settings sharing "),



intentMgr.getProperty(win,function(result_ini){

started=!0;

var data="";

try{


if(data=JSON.parse(result_ini),!0===data.cambioprogramma){

GlsGeneral.WriteLog("@@@@@@@@ received setup ini from dashboard "+result_ini);



var iniData=data.setupini;

if(""!=data.setupini&&App.strStartsWith(data.setupini,"[dati_gls/GLSApps/Setup.ini]")){


GlsGeneral.WriteLog("@@@@@@@@ received setup ini from dashboard, updating sede e terminale");



var items=iniData.split("\r\n");

if(0<items.length){
var nSede=items[1].split("=")[1];

GlsGeneral.WriteLog("@@@@@@@@ received sede: "+nSede);

var nTerminale=items[3].split("=")[1];

GlsGeneral.WriteLog("@@@@@@@@ received terminale "+nTerminale),



App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,nSede),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILETERMINALE,nTerminale);
}

var content2=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - STEP 2: "+content2);

}



var wifi_value=data.wifi;

if(0!=wifi_value){

Ti.API.info("----------->>>>>>> @@@@@@@  WIFI NETWORK RECEIVED "+wifi_value);
var ssidName=GetWiFiSSIDByModalitaAccessPoint(wifi_value);

Ti.API.info("----------->>>>>>> @@@@@@@  WIFI NETWORK IS "+ssidName),

App.settingsManager.setValue("ModoWifi",wifi_value),
Ti.App.Properties.setObject("ModoWifi",wifi_value);



}else
App.settingsManager.setValue("ModoWifi",App.glsGlobal.TagModoWiFi.SEDE_WPA),
Ti.App.Properties.setObject("ModoWifi",App.glsGlobal.TagModoWiFi.SEDE_WPA);var





objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
SERIAL_device=objDeviceInfo.getDeviceSerialNumber(),
SIM_device=objDeviceInfo.getSIMSerialNumber(),
IMEI_device=objDeviceInfo.getDeviceIMEI();


intentMgr.setProperty(JSON.stringify({
cambioprogramma:!1,
wifi:data.wifi,
setupini:data.setupini,
serial_device:SERIAL_device,
sim:SIM_device,
imei:IMEI_device}));


}else

Ti.API.info("@@@@@@@@ received setup ini from dashboard but ignore it"+result_ini);



container.load();

}catch(excp){

Ti.API.info("@@@@@@@@ exception while JSON.parse result of "+excp.message+" for "+result_ini),

container.load();
}

}),

setTimeout(function(){

!1==started?(
Ti.API.info("@@@@@@@@ getProperty response timeout call container.load()"),
container.load()):

Ti.API.info("@@@@@@@@ getProperty response timeout do nothing");


},5e3));



}




function onCloseCleanup(){

Ti.API.info("@@@@@@@@ closing frmMainScreenWindow_BYOD"),

container.innerClose(),

win.removeEventListener("close",onCloseCleanup),
win.removeEventListener("open",onLoad),

win.removeEventListener("androidback",doNothing),
win.removeEventListener("android:back",doNothing);

};var before_load_started=!1,beforeUniqueIDStarted=!1,started=!1;;;




win.addEventListener("close",onCloseCleanup),


win.addEventListener("open",beforeLoad);



}
}});


module.exports.controller=Controller;