









var App=require("/lib/setup").App;

exports.getCenterView=function(){


































































































































































































function enableClick(){
setTimeout(function(){
disableClick=!1;
},2e3);
}

function clearActWindow(){
setTimeout(function(){

disableClick=!1,

App.missing(actWindow)||(
actWindow.closeAsModal(),
actWindow=null);


},1e4);
}

function closeActWindow(){
App.missing(actWindow)||(
actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null),


clearActWindow();
}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),wificontroltimodule=require("ch.iconmedia.wificontroller"),parentWindow=null,alarmModule=require("bencoding.alarmmanager"),alarmManager=alarmModule.createAlarmManager(),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),GlsNetwork=require("/gls_moduli/network").createNetworkManager(),androidUtils=require("ch.iconmedia.androidutils"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),platformTools=require("bencoding.android.tools").createPlatform(),wasInForeGround=!0,mobile_data_off=!0,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width;var sem=require("ui/handheld/common/component/semaphore").getSemaphoreView();sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var wifi=require("ui/handheld/common/component/wifiStatus").getWifiStatusView();wifi.bottom=35,viewDati.add(wifi);var maininfo=require("ui/handheld/common/component/mainInfo").getMainInfoView();maininfo.bottom=70,viewDati.add(maininfo);var frmSettings=require("uiConfigs/android/handheld/frmmainView_Settings_BYOD").createSettingsManager(),labelSede=Ti.UI.createLabel(frmSettings.getLabelSedeSettings());labelSede.text=" "+App.localeManager.i18n.getString("frmmain.lblsede")+" "+App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,""),viewDati.add(labelSede);var labelLicenza=Ti.UI.createLabel(frmSettings.getLabelLicenzaSettings());labelLicenza.text="MAGAZZINO BOX - Licenza valida",viewDati.add(labelLicenza);var labelProgramma=Ti.UI.createLabel(frmSettings.getLabelProgrammaSettings());viewDati.add(labelProgramma);var labelUDID_shown=!1;labelProgramma.addEventListener("click",function(){if(!labelUDID_shown)return labelUDID_shown=!0,labelUDID.backgroundColor="lightgray",labelUDID.text=Ti.App.Properties.getString("UDID"),void setTimeout(function(){labelUDID.text="",labelUDID.backgroundColor="transparent",labelUDID_shown=!1},3e4)});var labelDataOra=Ti.UI.createLabel(frmSettings.getLabelDataOraSettings());labelDataOra.text=App.localeManager.i18n.getString("frmmain.lbldataOra")+" "+App.getDate(),viewDati.add(labelDataOra);var btnLettura=Ti.UI.createButton(frmSettings.getbtnLetturaSettings());btnLettura.title=App.localeManager.i18n.getString("frmmain.btnLettura"),viewDati.add(btnLettura);var btnTrasmissione=Ti.UI.createButton(frmSettings.getbtnTrasmissioneSettings());btnTrasmissione.title=App.localeManager.i18n.getString("frmmain.btnTrasmissione"),viewDati.add(btnTrasmissione);var btnRicezione=Ti.UI.createButton(frmSettings.getbtnRicezioneSettings());btnRicezione.title=App.localeManager.i18n.getString("frmmain.btnRicezione"),viewDati.add(btnRicezione);var btnUtilita=Ti.UI.createButton(frmSettings.getbtnUtilitaSettings());btnUtilita.title=App.localeManager.i18n.getString("frmmain.btnUtilita"),viewDati.add(btnUtilita);var btnCambioPrg=Ti.UI.createButton(frmSettings.getbtnCambioPrgSettings());btnCambioPrg.title=App.localeManager.i18n.getString("frmmain.btnCambioPrg"),viewDati.add(btnCambioPrg);var labelUDID=Ti.UI.createLabel({top:btnCambioPrg.top+45,font:{fontFamily:"Arial",fontSize:16,fontWeight:"bold"},left:5,right:5,height:25,borderRadius:30,color:"black",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER});viewDati.add(labelUDID);var GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),modRitiri=require("/gls_moduli/modRitiri").createModRitiriManager(),disableClick=!1,actWindow=null;


btnLettura.addEventListener("click",function(){

_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

setTimeout(function(){

var is_validDate=!0;


if(is_validDate=GlsGeneral.IsValidDateSmartDriver(),!1===is_validDate)
closeActWindow(),

App.UI.notification.showOKMessage(win,GlsGeneral.showMessageDataOraNonCorretta(),function(){
disableClick=!1;

});else

{var

pageWindow=App.createBaseControllerWindow(),
pageController=App.createController("ui/handheld/android/controller/frmLetturePrgMagazzinoScreenWindow",pageWindow,{
params:{
modeType:"frmLetturePrgMagazzino"}});



pageWindow.addEventListener("open",function(){
closeActWindow();
}),

App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);

}

},250);

}));

}),


btnTrasmissione.addEventListener("click",function(e){

_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

setTimeout(function(){

try{

var is_validDate=!0;


if(is_validDate=GlsGeneral.IsValidDateSmartDriver(),!1===is_validDate)
closeActWindow(),

App.UI.notification.showOKMessage(win,GlsGeneral.showMessageDataOraNonCorretta(),function(){
disableClick=!1;


});else

{var

pageWindow=App.createBaseControllerWindow(),
pageController=App.createController("ui/handheld/android/controller/frmTrasmissioneScreenWindow",pageWindow,{
params:{
modeType:"frmTrasmissione"}});



pageWindow.addEventListener("open",function(){
closeActWindow();
}),

App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);

}

}catch(exc){
Ti.API.error("Exception in: "+exc),
closeActWindow(),
disableClick=!1;
}

},250);

}));

}),


btnRicezione.addEventListener("click",function(){

_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

setTimeout(function(){

var is_validDate=!0;


if(is_validDate=GlsGeneral.IsValidDateSmartDriver(),!1===is_validDate)

closeActWindow(),

App.UI.notification.showOKMessage(win,GlsGeneral.showMessageDataOraNonCorretta(),function(){
disableClick=!1;


});else

{var

ProgramType=App.settingsManager.getValue("ProgramType"),

pageWindow=App.createBaseControllerWindow(),

pageController=App.createController("ui/handheld/android/controller/frmRicezioneScreenWindow",pageWindow,{
params:{
modeType:"ricezione"}});



pageWindow.addEventListener("open",function(){
closeActWindow();
}),

App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);
}

},250);

}));

}),


btnUtilita.addEventListener("click",function(){

_isWaiting||


disableClick||(


disableClick=!0,
actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

setTimeout(function(){var

pageWindow=App.createBaseControllerWindow(),

pageController=App.createController("ui/handheld/android/controller/frmUtilitaPrgMagScreenWindow",pageWindow,{
params:{
modeType:"utilita"}});



pageWindow.addEventListener("open",function(){
closeActWindow();
}),

App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);

},250);

}));

}),


btnCambioPrg.addEventListener("click",function(e){

_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

setTimeout(function(){
try{

var is_validDate=!0;


if(is_validDate=GlsGeneral.IsValidDateSmartDriver(),!1===is_validDate)

closeActWindow(),

App.UI.notification.showOKMessage(win,GlsGeneral.showMessageDataOraNonCorretta(),function(){
disableClick=!1;


});else



if(!0==App.settingsManager.getValue("bDataOn"))

closeActWindow(),

App.UI.notification.showMessage(win,"Trasmettere i dati in archivio.",function(){
disableClick=!1;

});else



try{



if(Ti.App.Properties.hasProperty("SmartdriverBox")){





function doNothing(){

}var msgWin=App.createBaseControllerWindow();;

msgWin.addEventListener("androidback",doNothing),
msgWin.addEventListener("android:back",doNothing);

var chkPassword=require("ui/handheld/android/component/frmChkPasswordView").getCenterView(function(){

msgWin.close(),
msgWin.removeEventListener("androidback",doNothing),
msgWin.removeEventListener("android:back",doNothing),
msgWin=null,
disableClick=!1;

},function(){

try{

if(!0===App.iniSharingEnabled){var



objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
SERIAL_device=objDeviceInfo.getDeviceSerialNumber(),
SIM_device=objDeviceInfo.getSIMSerialNumber(),
IMEI_device=objDeviceInfo.getDeviceIMEI(),

setupIni=App.iniFileManager.getContent();
intentMgr.setProperty(JSON.stringify({
cambioprogramma:!0,
wifi:App.settingsManager.getValue("ModoWifi"),
setupini:setupIni,
serial_device:SERIAL_device,
sim:SIM_device,
imei:IMEI_device}));

}

Ti.API.info("############  MAGAZZINOBOX  - Avvio Cambio Programma  ###########"),
Ti.App.Properties.setString("exit","OK"),

Ti.API.info("############   calling  intentMgr.signalExitForActivity() ###########"),

intentMgr.signalExit(),

intentMgr.signalExitForActivity(Ti.Android.rootActivity),

Ti.API.info("############   called  intentMgr.signalExitForActivity() ###########"),

setTimeout(function(){


battery&&

battery.stopMonitoring(),



Ti.App.removeEventListener("app:setmobiledataon",setMobileDataOn),
Ti.App.removeEventListener("app:settime",setDeviceTime),

Ti.App.removeEventListener("app:misstime",setMissTime),

Ti.App.removeEventListener("app:setmobiledataoff",setMobileDataOff),
Ti.App.removeEventListener("app:updateavailable",requestUpdate),
Titanium.Network.removeEventListener("change",networkChange),

Ti.App.removeEventListener("app:resumed",onResumed),
Ti.App.removeEventListener("app:paused",onPaused),

Ti.API.info("############   calling  intentMgr.signalExitForActivity() ###########"),

intentMgr.signalExit(),

intentMgr.signalExitForActivity(Ti.Android.rootActivity),

Ti.API.info("############   called  intentMgr.signalExitForActivity() ###########"),



Ti.API.info("############   MAGAZZINOBOX - Avvio Cambio Programma - inizio rimozione avvio background service manager ###########"),

alarmManager.cancelAlarmService(100),



Ti.API.info("############   MAGAZZINOBOX - Avvio Cambio Programma - fine rimozione avvio background service manager ###########"),


setTimeout(function(){






Ti.API.info("############   calling  Ti.Android.currentActivity.finish() ###########"),

Ti.Android.rootActivity.finish(),
Ti.API.info("############   called  Ti.Android.currentActivity.finish() ###########");

try{
intentMgr.launchApp("com.glsitaly.dashboard");
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM resume Dashboard: "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");
}

},1e3);

},1e3);

}catch(exception){

Ti.API.info("############   EXCEPTION ON EXIT  "+exception.message),

intentMgr.signalExitForActivity(Ti.Android.rootActivity),

Ti.Android.rootActivity.finish(),
App.UI.navController.closeAll();
}

},msgWin,"cambioprogramma");

msgWin.add(chkPassword),

msgWin.addEventListener("open",function(){
closeActWindow();
}),

msgWin.open();


}else

setTimeout(function(){

Ti.App.Properties.setString("exit","OK"),

stopTimerAndService(),

battery&&

battery.stopMonitoring(),



Ti.App.removeEventListener("app:notvalid",onAppNotValid),
Ti.App.removeEventListener("app:simnotvalid",onSimNotValid),
Ti.App.removeEventListener("app:restart",onAppRestart),

Ti.App.removeEventListener("app:setmobiledataon",setMobileDataOn),
Ti.App.removeEventListener("app:settime",setDeviceTime),

Ti.App.removeEventListener("app:misstime",setMissTime),

Ti.App.removeEventListener("app:setmobiledataoff",setMobileDataOff),
Ti.App.removeEventListener("app:updateavailable",requestUpdate),
Titanium.Network.removeEventListener("change",networkChange),

Ti.App.removeEventListener("app:resumed",onResumed),
Ti.App.removeEventListener("app:paused",onPaused),













setTimeout(function(){

Ti.API.info("############   calling  Ti.Android.currentActivity.finish() ###########"),
Ti.Android.currentActivity.finish(),
Ti.API.info("############   called  Ti.Android.currentActivity.finish() ###########"),

Ti.Android.rootActivity.finish();



},1e3);

},1e3);




}catch(exception){

Ti.API.info("############   EXCEPTION ON BYOD EXIT "+exception.message+" ###########"),
Ti.Android.currentActivity.finish(),
App.UI.navController.closeAll();
}





}catch(excp){


return closeActWindow(),void(disableClick=!1);
}

},1e3);

}));

});var

escSettings=frmSettings.getEscSettings(),
entSettings=frmSettings.getEntSettings(),
buttonOneSettings=frmSettings.getButtonOneSettings(),
buttonThreeSettings=frmSettings.getButtonThreeSettings(),
buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,null,null,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmmainView BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{
function DisplayProgramType(){

}











function showSocketEmergenzaRequestDialog(nextCallback){

!1===showSocketEmergenzaRequest?

"function"==typeof nextCallback&&
nextCallback():




App.UI.notification.showDialog(win,"Attenzione! E' attualmente configurata come porta per la comunicazione Socket, una porta di emergenza. Mantenere la configurazione? In caso negativo, verr\xE0 ripristinata la configurazione standard.",function(){


App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,!0===App.settingsManager.getValue("sFlagEmergenzaSocketPort")?"1":"0"),

App.settingsManager.setValue("sMySocketPort",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"")),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort"));

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?1:0;
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag),

"function"==typeof nextCallback&&
nextCallback();

},function(){


App.settingsManager.setValue("sFlagEmergenzaSocketPort",!1),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,!0===App.settingsManager.getValue("sFlagEmergenzaSocketPort")?"1":"0"),

App.settingsManager.setValue("sMySocketPort",App.glsGlobal.PORT_SOCKET),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"");

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?1:0;
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag),

"function"==typeof nextCallback&&
nextCallback();


});



}

function showServerEmergenzaRequestDialog(nextCallback){

!1==showServerEmergenzaRequest?

"function"==typeof nextCallback&&
nextCallback():




App.UI.notification.showDialog(win,"Attenzione! E' attualmente configurato come percorso di carico/scarico dati, un server di emergenza. Mantenere la configurazione? In caso negativo, verr\xE0 ripristinata la configurazione standard.",function(){

Ti.App.Properties.hasProperty("ASK_User_Server_Em")&&
Ti.App.Properties.removeProperty("ASK_User_Server_Em"),

App.settingsManager.setValue("sMyServerIPAddress",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,"")),
App.settingsManager.setValue("EmergencyServerIPAddress",App.settingsManager.getValue("sMyServerIPAddress")),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,App.settingsManager.getValue("sFlagEmergenza")?"1":"0");

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?"1":"0";










if(App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag),intentMgr.setEmergencyUrl("http://"+App.settingsManager.getValue("sMyServerIPAddress")+"/glsmobile_swd/"),!0===objGlsUtil.IsWiFiNetwork()){


!0==App.network.GetCertificato()?
GlsGeneral.WriteLog("@@@@@@@ frmMainView_BYOD - RECUPERO CERTIFICATO DAL SERVER: ESEGUITO"):

GlsGeneral.WriteLog("@@@@@@@ frmMainView_BYOD - RECUPERO CERTIFICATO DAL SERVER: ERRORE DI CONNESSIONE FTP"),



App.settingsManager.setValue("SetAlignSede",!1),
App.settingsManager.setValue("sSede",""),

App.network.GetAndSetSiglaSede(!0);

var sPunto=App.network.ReadSiglaPuntoFile();

App.settingsManager.setValue("sPunto",sPunto);

var BrigdePresence=App.network.IsBridgeInstalled();
App.settingsManager.setValue("BrigdePresence",BrigdePresence);

var sForcedServerIPAddress=App.network.ReadForcedServerIPAddress();
App.settingsManager.setValue("sForcedServerIPAddress",sForcedServerIPAddress),
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  sForcedServerIPAddress = "+sForcedServerIPAddress);

var GlsChkFirmwareUpdate=require("/gls_moduli/GlsChkFirmwareUpdate").createGlsChkFirmwareUpdate();
!0==GlsChkFirmwareUpdate.IsNewVersionAvailable(App.settingsManager.getValue("sMyServerIPAddress"),"KERNEL")?
showUpdateFirmwareRequest="KERNEL":

!0==GlsChkFirmwareUpdate.IsNewVersionAvailable(App.settingsManager.getValue("sMyServerIPAddress"),"COMMONES")&&(
showUpdateFirmwareRequest="COMMONES");



}

App.settingsManager.setValue("sSede",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,"")),

labelSede.text=" "+App.localeManager.i18n.getString("frmmain.lblsede")+" "+App.settingsManager.getValue("sSede"),



"function"==typeof nextCallback&&
nextCallback();


},function(){

Ti.App.Properties.hasProperty("ASK_User_Server_Em")&&
Ti.App.Properties.removeProperty("ASK_User_Server_Em"),

App.settingsManager.setValue("sFlagEmergenza",!1),

App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"))),
App.settingsManager.setValue("EmergencyServerIPAddress",App.settingsManager.getValue("sMyServerIPAddress")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,""),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,App.settingsManager.getValue("sFlagEmergenza")?"1":"0");

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?"1":"0";









if(App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag),!0===objGlsUtil.IsWiFiNetwork()){


!0==App.network.GetCertificato()?
GlsGeneral.WriteLog("@@@@@@@ frmMainView_BYOD - RECUPERO CERTIFICATO DAL SERVER: ESEGUITO"):

GlsGeneral.WriteLog("@@@@@@@ frmMainView_BYOD - RECUPERO CERTIFICATO DAL SERVER: ERRORE DI CONNESSIONE FTP"),



App.settingsManager.setValue("SetAlignSede",!1),
App.settingsManager.setValue("sSede",""),

App.network.GetAndSetSiglaSede(!0);

var sPunto=App.network.ReadSiglaPuntoFile();
App.settingsManager.setValue("sPunto",sPunto);

var BrigdePresence=App.network.IsBridgeInstalled();
App.settingsManager.setValue("BrigdePresence",BrigdePresence);

var sForcedServerIPAddress=App.network.ReadForcedServerIPAddress();
App.settingsManager.setValue("sForcedServerIPAddress",sForcedServerIPAddress),
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  sForcedServerIPAddress = "+sForcedServerIPAddress);

var GlsChkFirmwareUpdate=require("/gls_moduli/GlsChkFirmwareUpdate").createGlsChkFirmwareUpdate();
!0==GlsChkFirmwareUpdate.IsNewVersionAvailable(App.settingsManager.getValue("sMyServerIPAddress"),"KERNEL")?
showUpdateFirmwareRequest="KERNEL":

!0==GlsChkFirmwareUpdate.IsNewVersionAvailable(App.settingsManager.getValue("sMyServerIPAddress"),"COMMONES")&&(
showUpdateFirmwareRequest="COMMONES");



}

App.settingsManager.setValue("sSede",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,"")),

labelSede.text=" "+App.localeManager.i18n.getString("frmmain.lblsede")+" "+App.settingsManager.getValue("sSede"),



"function"==typeof nextCallback&&
nextCallback();


});



}

function showSIMCardRequestDialog(nextCallback){

!1==showSIMCardRequest?

"function"==typeof nextCallback&&
nextCallback():




App.UI.notification.showDialog(win,"Attenzione! E' attualmente configurata come tipologia di comunicazione la SIM CARD. Mantenere la configurazione? In caso negativo, verr\xE0 ripristinata la configurazione WI-Fi standard.",function(){

Ti.App.Properties.hasProperty("ASK_User_SIM_perm")&&
Ti.App.Properties.removeProperty("ASK_User_SIM_perm"),

App.settingsManager.setValue("sFlagAccessoConSim",App.network.EmergencyConnectWithSIMCARD(App.settingsManager.getValue("sFlagAccessoConSim")));

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?1:0;
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag);


var wificontroltimodule=require("ch.iconmedia.wificontroller");
wificontroltimodule.wifi_off_api(),

"function"==typeof nextCallback&&
nextCallback();


},function(){

Ti.App.Properties.hasProperty("ASK_User_SIM_perm")&&
Ti.App.Properties.removeProperty("ASK_User_SIM_perm"),

App.settingsManager.setValue("sFlagAccessoConSim",!1);

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?1:0;
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag);


var wificontroltimodule=require("ch.iconmedia.wificontroller");
wificontroltimodule.wifi_on_api(),

"function"==typeof nextCallback&&
nextCallback();


});



}

function showFTPServerRequestDialog(nextCallback){

if(!0)

"function"==typeof nextCallback&&
nextCallback();else


{
var vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVERFTP,App.glsGlobal.FTP_SERVER);

App.UI.notification.showDialog(win,"E' attualmente configurato come FTP server, il server di emergenza "+vVariant.trim().toLowerCase()+" Mantenere la configurazione? In caso negativo, verr\xE0 ripristinato il server FTP standard.",function(){


"function"==typeof nextCallback&&
nextCallback();


},function(){


App.settingsManager.setValue("GlsFtpAddress",App.glsGlobal.FTP_SERVER),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVERFTP,App.glsGlobal.FTP_SERVER),

"function"==typeof nextCallback&&
nextCallback();


});

}

}

function requestIdSedeDialog(nextCallback){

if(!1==requestIdSede)

"function"==typeof nextCallback&&
nextCallback();else


{var

msgWin=App.createBaseControllerWindow(),

idSede=require("ui/handheld/android/component/frmsedeView").getCenterView(function(){

setTimeout(function(){
msgWin.close(),
msgWin=null;
},500),

"function"==typeof nextCallback&&
nextCallback();


},msgWin);

msgWin.add(idSede),

msgWin.open();

}

}



function requestRecuperaDataOra(nextCallback){

if(!0)

"function"==typeof nextCallback&&
nextCallback();else


{var
msgWin=App.createBaseControllerWindow(),

recuperaDataOra=require("ui/handheld/android/component/frmRecuperaDataOraView").getCenterView(function(){

setTimeout(function(){
msgWin.close(),
msgWin=null;
},500),

"function"==typeof nextCallback&&
nextCallback();


});

msgWin.add(recuperaDataOra),

msgWin.open();

}

}

function requestIdTerminaleDialog(nextCallback){

if(!1==requestIdTerminale)

"function"==typeof nextCallback&&
nextCallback();else


{var

msgWin=App.createBaseControllerWindow(),

idSede=require("ui/handheld/android/component/frmIdTerminaleView").getCenterView(function(){

setTimeout(function(){
msgWin.close(),
msgWin=null;
},500),

"function"==typeof nextCallback&&
nextCallback();


},msgWin);

msgWin.add(idSede),

msgWin.open();

}

}

function doLoopRequest(){




showFTPServerRequestDialog(function(){

showSIMCardRequestDialog(function(){

showServerEmergenzaRequestDialog(function(){

showSocketEmergenzaRequestDialog(function(){

requestIdSedeDialog(function(){

requestIdTerminaleDialog(function(){



refresh(),

Ti.App.Properties.setString("started","OK"),

Ti.App.fireEvent("app:setresume");


});
});
});

});

});

});

}

function initApp(){

var path=App.getAndroidAppData();

Ti.API.info("########## getAndroidAppData IS "+path);var

vVariant,
tmpval=0,
NetworkOperator="",


dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_DOWNLOADPATH);
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOADPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOADPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOAD_TMP),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOAD_TMP),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_TRXFIRMEDIGITALIPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_NONFIRMEPATH),
dir.exists()||
dir.createDirectory();



try{

var dest=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME);
if(!dest.exists()){

var src=Titanium.Filesystem.getFile(Ti.Filesystem.resourcesDirectory+App.glsGlobal.INIFILENAME);
src.copy(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),
src=null;
}

}catch(exception){
}


var modGabbie=require("/gls_moduli/modGabbie").createModGabbieManager();
modGabbie.ClearInfoLinea();var

IsMobileConnected=!1,
iStatoLoad=!0;

App.settingsManager.setValue("GpsFileAccessMasterActivity",!1),
App.settingsManager.setValue("GpsFileAccessGPSActivity",!1),
App.settingsManager.setValue("GpsFileAccessEyeKnowActivity",!1),


App.iniFileManager.forceInit(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME);




























var content=App.iniFileManager.getContent();

Ti.API.info("----------->>>>>>> @@@@@@@  SETTINGS CONTENT INTO INITAPP "+content);

var m_sede=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,"");


if(Ti.App.Properties.hasProperty("SmartdriverBox")&&




!Ti.App.Properties.hasProperty("SmartdriverBox_firstrun")){

Ti.App.Properties.setString("SmartdriverBox_firstrun","K"),

Ti.API.info("----------->>>>>>> @@@@@@@  SETTING WIFI to default");var



ssidName=App.network.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.SEDE_WPA),

wificontroltimodule=require("ch.iconmedia.wificontroller");
wificontroltimodule.wifi_create_gls_wpa_apwsymbol3090_api(),

App.settingsManager.setValue("ModoWifi",App.glsGlobal.TagModoWiFi.SEDE_WPA),

Ti.App.Properties.setObject("ModoWifi",App.glsGlobal.TagModoWiFi.SEDE_WPA);
}




vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEBANDAWIFI,""),

null!=vVariant&&null!=vVariant&&""!=vVariant&&App.isNumeric(vVariant)?
App.settingsManager.setValue("BandaWifi",vVariant):(


App.settingsManager.setValue("BandaWifi","1"),


App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEBANDAWIFI,"1")),


App.settingsManager.setValue("ProgramType",App.glsGlobal.TagProgramType.MAGAZZINO),



vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMODOLETTURA,""),
App.isNumeric(vVariant)?(
App.settingsManager.setValue("ModoLettura",vVariant),
GlsGeneral.WriteLog("MODO LETTURA DA FILE INI: "+(1==vVariant)?"NAZIONALE":"INTERNAZIONALE")):(


App.settingsManager.setValue("ModoLettura",App.glsGlobal.TagModoLettura.EXECUTIVE),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMODOLETTURA,App.glsGlobal.TagModoLettura.EXECUTIVE),
GlsGeneral.WriteLog("MODO LETTURA NAZIONALE PER DEFUALT"));var





ModoWifi=App.settingsManager.getValue("ModoWifi"),

wifiLabel=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(ModoWifi);


vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEDATAINVIOREPOSITORY_MAG,""),

App.settingsManager.setValue("DataUltimoInvioRepository",vVariant),


vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPROGRESSIVO,""),

App.isNumeric(vVariant)?
App.settingsManager.setValue("iProgressivo",vVariant):(

App.settingsManager.setValue("iProgressivo","1"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPROGRESSIVO,"1")),




vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_CAMBIOPROGRAMMA,""),
""==vVariant?(
App.settingsManager.setValue("sPasswordCambioProgramma","1234"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_CAMBIOPROGRAMMA,"1234")):

App.settingsManager.setValue("sPasswordCambioProgramma",vVariant),



vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_PARAMETRI,""),
""==vVariant?(
App.settingsManager.setValue("sPasswordParametri","1234"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_PARAMETRI,"1234")):

App.settingsManager.setValue("sPasswordParametri",vVariant),



vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_SERVIZIO,""),
""==vVariant?(
App.settingsManager.setValue("sPasswordServizio","1234"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_SERVIZIO,"1234")):

App.settingsManager.setValue("sPasswordServizio",vVariant),




vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILELETTURE,""),
""==vVariant?(

App.settingsManager.setValue("sLetture","C"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILELETTURE,"C")):

App.settingsManager.setValue("sLetture",vVariant);var



strAPN=[6],
NameAPN=[6];
strAPN[0]="gls.vodafone.it",
NameAPN[0]="APN_priv_vodafone",

strAPN[1]="web.omnitel.it",
NameAPN[1]="APN_pub_vodafone",

strAPN[2]="MOBILE.GLSDISTRIBUZIONE.DYNAMIC",
NameAPN[2]="APN_priv_wind",

strAPN[3]="internet.wind",
NameAPN[3]="APN_pub_wind",

strAPN[4]="nuvola.tim.it",
NameAPN[4]="APN_priv_tim",

strAPN[5]="ibox.tim.it",
NameAPN[5]="APN_pub_tim",

strAPN[6]="Nessuna Sim",
NameAPN[6]="No_APN",

App.settingsManager.setValue("strAPN",strAPN),
App.settingsManager.setValue("NameAPN",NameAPN),


App.settingsManager.setValue("sTipoTrx",App.glsGlobal.TipoTrasmissione.WiFi),

DisplayProgramType(),


vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVERFTP,App.glsGlobal.FTP_SERVER),

App.settingsManager.setValue("GlsFtpAddress",vVariant),

"Y"==objGlsUtil.Left(m_sede,1).toUpperCase()?
App.settingsManager.setValue("GlsFtpAddress",App.glsGlobal.FTP_SERVER_TESTSYSTEM):

App.settingsManager.setValue("GlsFtpAddress",App.glsGlobal.FTP_SERVER),



vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVERLMS,App.glsGlobal.LMS_SERVER),
App.settingsManager.setValue("GlsLmsAddress",vVariant),

App.settingsManager.setValue("RicRitDalleOre","9"),
vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILERICDALLEORE,""),
App.isNumeric(vVariant)&&
App.settingsManager.setValue("RicRitDalleOre",vVariant),


App.settingsManager.setValue("RicRitDalMin","0"),
vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILERICDALMIN,""),
App.isNumeric(vVariant)&&
App.settingsManager.setValue("RicRitDalMin",vVariant),


App.settingsManager.setValue("RicRitAlleOre","19"),
vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILERICALLEORE,""),
App.isNumeric(vVariant)&&
App.settingsManager.setValue("RicRitAlleOre",vVariant),


App.settingsManager.setValue("RicRitAlMin","0"),
vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILERICALMIN,""),
App.isNumeric(vVariant)&&
App.settingsManager.setValue("RicRitAlMin",vVariant),



App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREPROGRAMMA,"GLS_AUT.apk"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICAMAG,"tabelle.dat"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICAAUT,"tabaut.dat"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,"tabritiri.dat"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,"scond.dat");

var par1=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREPROGRAMMA,"");
""!=par1&&
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  WRITE INTO INITAPP INIFILESHAREPROGRAMMA");

var par2=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICAMAG,"");
""!=par2&&
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  WRITE INTO INITAPP INIFILESHAREANAGRAFICAMAG");

var par3=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICAAUT,"");
""!=par3&&
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  WRITE INTO INITAPP INIFILESHAREANAGRAFICAAUT");

var par4=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICAAUT,"");
""!=par4&&
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  WRITE INTO INITAPP INIFILESHAREANAGRAFICARIT");

var par5=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,"");
""!=par5&&
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  WRITE INTO INITAPP INIFILESHAREANAGRAFICANONCONF");

var content3=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - STEP 3: "+content3),


App.settingsManager.setValue("globalIPAddress",Titanium.Platform.address),

vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,""),
null!=vVariant&&null!=vVariant&&""!=vVariant&&""==vVariant.trim()?
App.settingsManager.setValue("sFlagEmergenza",!1):

"1"==vVariant.trim()?App.settingsManager.setValue("sFlagEmergenza",!0):App.settingsManager.setValue("sFlagEmergenza",!1),


vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,""),
null!=vVariant&&null!=vVariant&&""!=vVariant&&""==vVariant.trim()?
App.settingsManager.setValue("sFlagAccessoConSim",!1):

"1"==vVariant.trim()?App.settingsManager.setValue("sFlagAccessoConSim",!0):App.settingsManager.setValue("sFlagAccessoConSim",!1);



var wificontroltimodule=require("ch.iconmedia.wificontroller");


















if(!0==App.settingsManager.getValue("sFlagAccessoConSim")?(showSIMCardRequest=!0,Ti.App.Properties.setBool("ASK_User_SIM_perm",!0),wificontroltimodule.wifi_off_api()):wificontroltimodule.wifi_on_api(),!0==App.settingsManager.getValue("sFlagAccessoConSim")||!0==App.settingsManager.getValue("sFlagEmergenza"))

showServerEmergenzaRequest=!0,
Ti.App.Properties.setBool("ASK_User_Server_Em",!0);else

{

App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"))),
App.settingsManager.setValue("EmergencyServerIPAddress",App.settingsManager.getValue("sMyServerIPAddress")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,"");

var flag=!0==App.settingsManager.getValue("sFlagEmergenza")?1:0;
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,flag);
}

vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,""),
null!=vVariant&&null!=vVariant&&""!=vVariant&&""==vVariant.trim()?
App.settingsManager.setValue("sFlagEmergenzaSocketPort",!1):

"1"==vVariant.trim()?App.settingsManager.setValue("sFlagEmergenzaSocketPort",!0):App.settingsManager.setValue("sFlagEmergenzaSocketPort",!1),



!1==App.settingsManager.getValue("sFlagEmergenzaSocketPort")?(

App.settingsManager.setValue("sMySocketPort",App.glsGlobal.PORT_SOCKET),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"")):


showSocketEmergenzaRequest=!0;


var flag=!0==App.settingsManager.getValue("sFlagEmergenzaSocketPort")?1:0;
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,flag),

App.settingsManager.setValue("bShowRicezioneRitiri",!1),


0<modRitiri.CountValidRitiri()&&
App.settingsManager.setValue("bShowPresenzaRitiri",!0),



App.settingsManager.setValue("lockTrx",!1);


var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI);
var lNumRecords=fDati.DbTextRecordCount();
fDati.DbTextClose();


var fGabbie=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fGabbie.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE),
lNumRecords+=fGabbie.DbTextRecordCount(),
fGabbie.DbTextClose(),

App.settingsManager.setValue("lNumRecords",lNumRecords);


var fDatiGP=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDatiGP.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP);
var lNumRecordsGP=fDatiGP.DbTextRecordCount();
fDatiGP.DbTextClose(),

App.settingsManager.setValue("lNumRecordsGP",lNumRecordsGP);



var glsCheckReturn=require("/gls_moduli/GlsCheckReturn").createGlsCheckReturn();
glsCheckReturn.removeAllSpedChecked();


for(var b_files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),counterA=0,
lnA=b_files.length;counterA<lnA;counterA++)

App.strStartsWith(b_files[counterA],"X_BA_")&&(
Ti.API.info("#### REMOVING BORDERO FILE "+b_files[counterA]),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+b_files[counterA]));


b_files=objlibFileSystem.GetFilesList(App.glsGlobal.DIR_FIRMEPATH);
for(var counterB=0,
lnB=b_files.length;counterB<lnB;counterB++)

-1!=b_files[counterB].indexOf(".zop")&&(
Ti.API.info("#### REMOVING BORDERO FILE "+b_files[counterB]),
objlibFileSystem.DeleteFile(App.glsGlobal.DIR_FIRMEPATH+b_files[counterB]));






var numb=0;

try{


for(var files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)
App.strStartsWith(files[counter],"tx")&&

numb++,


App.strStartsWith(files[counter],"BM_")&&
numb++;



}catch(exception){
}







































































if(0<numb?App.settingsManager.setValue("ReadyTrxFile",!0):App.settingsManager.setValue("ReadyTrxFile",!1),(0<numb||0<lNumRecords||0<lNumRecordsGP)&&App.settingsManager.setValue("bDataOn",!0),vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMAXRECORDS,""),App.isNumeric(vVariant)&&App.settingsManager.setValue("lMaxRecords",vVariant),0>=App.settingsManager.getValue("lMaxRecords")&&(App.settingsManager.setValue("lMaxRecords",App.glsGlobal.IMAXRECORDSDEFAULT),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMAXRECORDS,App.glsGlobal.IMAXRECORDSDEFAULT)),vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGASSAUT,""),""==vVariant?(App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGASSAUT,"Unchecked"),App.settingsManager.setValue("sFlagAssAutista","Unchecked")):App.settingsManager.setValue("sFlagAssAutista",vVariant),vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILECONTROLLOLINEACSM,""),App.isNumeric(vVariant)?App.settingsManager.setValue("iControlloLineaCSM",vVariant):App.settingsManager.setValue("iControlloLineaCSM","1"),vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEATTIVALINEEDIRETTEXGABBIE,""),App.isNumeric(vVariant)?App.settingsManager.setValue("iAttivaLineeDirettexGabbie",vVariant):App.settingsManager.setValue("iAttivaLineeDirettexGabbie","0"),GlsGeneral.RemoveOldLogEntries(5),App.settingsManager.setValue("iTerminale",""),vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILETERMINALE,""),App.isNumeric(vVariant)&&App.settingsManager.setValue("iTerminale",vVariant),""==App.settingsManager.getValue("iTerminale"))
requestIdTerminale=!0;else
{
var idt=App.settingsManager.getValue("iTerminale");
Ti.API.info("########## setTerminalId "+idt),
intentMgr.setTerminalId(idt);
}



if(!0===objGlsUtil.IsWiFiNetwork()&&!1==showServerEmergenzaRequest){


!0==App.network.GetCertificato()?
GlsGeneral.WriteLog("@@@@@@@ frmMainView_BYOD - RECUPERO CERTIFICATO DAL SERVER: ESEGUITO"):

GlsGeneral.WriteLog("@@@@@@@ frmMainView_BYOD - RECUPERO CERTIFICATO DAL SERVER: ERRORE DI CONNESSIONE FTP"),



App.settingsManager.setValue("SetAlignSede",!1),
App.settingsManager.setValue("sSede",""),

App.network.GetAndSetSiglaSede(!0);

var sPunto=App.network.ReadSiglaPuntoFile();
App.settingsManager.setValue("sPunto",sPunto);

var BrigdePresence=App.network.IsBridgeInstalled();
App.settingsManager.setValue("BrigdePresence",BrigdePresence);

var sForcedServerIPAddress=App.network.ReadForcedServerIPAddress();
App.settingsManager.setValue("sForcedServerIPAddress",sForcedServerIPAddress),
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  sForcedServerIPAddress = "+sForcedServerIPAddress);











}


App.settingsManager.setValue("sSede",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,"")),

labelSede.text=" "+App.localeManager.i18n.getString("frmmain.lblsede")+" "+App.settingsManager.getValue("sSede"),

""==App.settingsManager.getValue("sSede")&&(
requestIdSede=!0),



vVariant=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEAUTISTA,""),
App.isNumeric(vVariant)&&
App.settingsManager.setValue("iAutista",vVariant),



objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.FILEGPS);var












objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
strMacAddress=objDeviceInfo.getMacAddress().replace(/:/g,"");

App.settingsManager.setValue("strMacAddress",strMacAddress),

GlsGeneral.WriteLog("OK - SETTING MacAddress "+strMacAddress),
""!=strMacAddress&&
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMACADDRESS,strMacAddress),


App.playSound("infbeg.wav"),
App.settingsManager.setValue("MasterActivity",!1);

var systemInfo=androidUtils.getSystemInfo();

GlsGeneral.WriteLog("OK - Avvio APP Magazzino completata. Modello "+systemInfo.MODEL),


Ti.App.Properties.setBool("start_app",!0),
Ti.App.Properties.setBool("showMessageMissTime",!0);


var content4=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - STEP 4: "+content4);

}

function stopTimerAndService(){
clearInterval(intervalID),
intervalID=null,

null!=backgroundServiceManager&&(
alarmManager.cancelAlarmService(100),
backgroundServiceManager=null),


backgroundServiceManager=null;

}

function restartTimerAndService(){

checkServiceStatus(),

intervalID=setInterval(function(){
refreshInfo(),
checkServiceStatus();
},6e4);

}

function setDeviceTime(){
try{


if(Ti.API.info("################ RICEVUTA RICHIESTA DI CAMBIO DATA E ORA   "),Ti.App.Properties.hasProperty("isotime")){

var newTimeToSet=Ti.App.Properties.getString("knox_time","");





if(Ti.API.info("################ NUOVA DATA E ORA DA IMPOSTARE:    "+newTimeToSet),Ti.App.Properties.removeProperty("knox_time"),""!=newTimeToSet){var

date_parts=newTimeToSet.split("_"),
year=date_parts[0],
month=date_parts[1],
day=date_parts[2],
hour=date_parts[3],
minute=date_parts[4],
second=date_parts[5];

stopTimerAndService(),

intentMgr.setSamsungDateAndTime(year,month,day,hour,minute,second),

restartTimerAndService(),

setTimeout(function(){
labelDataOra.text=App.localeManager.i18n.getString("frmmain.lbldataOra")+" "+App.getDate(),

Ti.API.info("###############   Orario letto: "+labelDataOra.text);
},5e3);

}

}
}catch(exception){

}
}




function setMissTime(){
App.UI.notification.showMessage(win,
GlsGeneral.showMissTime(),function(){

});
}





function setMobileDataOn(){
return;
try{
!0===mobile_data_off&&(

mobile_data_off=!1);

}catch(exception){

}
}




function setMobileDataOff(){
return;
try{
var simPermanente=App.settingsManager.getValue("sFlagAccessoConSim");

!0===simPermanente||





!1===mobile_data_off&&(

mobile_data_off=!0,
Ti.API.info("############################# intentMgr.mobileDataOff(); "));


}catch(exception){

}
}






function timerHideWait(){
setTimeout(function(){

try{

actWinUpd.hide(),
actWinUpd.closeAsModal(),
actWinUpd=null,

App.UI.notification.showMessage(win,"Procedura aggiornamento terminata! Controllare che la versioni siano aggiornate, in caso contrario effettuare l'aggiornamento da dashboard. Se il problema persiste contattare il supporto.",function(){







return GlsGeneral.WriteLog("KO - App Magazzino non aggiornata per timeout scaduto."),Ti.App.Properties.removeProperty("appUpdateMessage"),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.removeProperty("updating"),void Ti.App.Properties.removeProperty("confirm_update");
});

}catch(excp){

}

},900000);
}

function MsgBackupToSdCardNotOk(){
return;
App.UI.notification.showMessage(win,"Impossibile effettuare il Backup su sdcard. Si prega di contattare il responsabile di magazzino",function(){
});
}

function requestUpdate(response){

if(!Ti.App.Properties.hasProperty("appUpdateMessage")){




actWinUpd=null;


var numb=App.settingsManager.getValue("NumRichiesteUpd");
numb=parseInt(numb);



var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();

GlsSoftwareDistribution.getRules(function(rules){


Ti.API.info("@@@@@@  frmMainView_BYOD requestUpdate GlsSoftwareDistribution.getRules response rules is "+JSON.stringify(rules));

var incasellamento_rollback=Ti.App.Properties.getString("rollback_uniquecode","");

if(incasellamento_rollback==rules.uniqueCode)


GlsGeneral.WriteLog("OK - frmMainView_BYOD requestUpdate nessun aggiornamento da applicare per esecuzione rollback di incasellamento "+incasellamento_rollback);else







if(!0!=rules.aggiorna)


































































































































































































































































































GlsGeneral.WriteLog("OK - frmMainView_BYOD requestUpdate nessun aggiornamento da applicare in base alle regole "+JSON.stringify(rules));else if(!1==rules.chiedi)App.settingsManager.setValue("NumRichiesteUpd",0),Ti.App.Properties.setString("updating",""),backgroundServiceManager&&(Ti.API.info("############   frmMainView_BYOD in requestUpdate  --> removing backgroundServiceManager ###########"),alarmManager.cancelAlarmService(100),backgroundServiceManager=null),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),actWinUpd=App.UI.notification.showActivityIndicatorForUpdate(win,"Aggiornamento del software palmare in corso. \r\nAttendere prego... \r\n(max 5 minuti)",response,function(){}),actWinUpd.openAsModal(function(baseWin){var counter=0;intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),GlsGeneral.WriteLog("OK - MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("rollback_uniquecode",""),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),intentMgr.startProvisionInstall(response.packageList),timerHideWait()}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("rollback_uniquecode",""),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),intentMgr.startProvisionInstall(response.packageList),timerHideWait())}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("rollback_uniquecode",""),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),intentMgr.startProvisionInstall(response.packageList),timerHideWait())})});else{var lastReqDate=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEDATAREQUPDATE),now=App.getDateTimeObject(),today="";if(today=today.concat(now.year.toString(),now.month.toString(),now.day.toString()),lastReqDate==today)GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento facoltativo gi\xE0 proposto per "+today);else if(numb<rules.maxNumRetries){++numb,App.settingsManager.setValue("NumRichiesteUpd",numb),Ti.App.Properties.setString("appUpdateMessage",""),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEDATACHKUPDATE,today);var message="";message=!0===response.currentAppToUpdate?"Attenzione! E' disponibile un aggiornamento. Si desidera installarlo? In caso negativo, verr\xE0 mantenuta la versione attuale.":"Attenzione! E' disponibile un aggiornamento di sistema. Si desidera installarlo? In caso negativo, verr\xE0 mantenuta la versione attuale.",App.UI.notification.showDialog(win,message+"\r\nTentativo N\xB0 ("+numb+" di "+rules.maxNumRetries+"). Al tentativo N\xB0"+rules.maxNumRetries+" l'aggiornamento avverr\xE0 automaticamente.\r\nProcedere ora con l'aggiornamento ?",function(){return Ti.App.Properties.setString("updating",""),backgroundServiceManager&&(Ti.API.info("############   frmMainView_BYOD in requestUpdate  --> removing backgroundServiceManager ###########"),alarmManager.cancelAlarmService(100),backgroundServiceManager=null),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento automatico accettato."),Ti.API.info("##################  OK - App MagazzinoBox aggiornamento automatico accettato."),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,numb.toString()),actWinUpd=App.UI.notification.showActivityIndicatorForUpdate(win,"Aggiornamento del software palmare in corso. \r\nAttendere prego... \r\n(max 5 minuti)",response,function(){}),void actWinUpd.openAsModal(function(baseWin){var counter=0;intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait()}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait())}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait())})})},function(){return App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,numb.toString()),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento automatico rifiutato."),Ti.API.info("##################  OK - App MagazzinoBox aggiornamento automatico rifiutato."),void Ti.App.Properties.removeProperty("appUpdateMessage")})}else App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEDATACHKUPDATE,today),App.settingsManager.setValue("NumRichiesteUpd",0),Ti.App.Properties.setString("updating",""),backgroundServiceManager&&(Ti.API.info("############   frmMainView in requestUpdate  --> removing backgroundServiceManager ###########"),alarmManager.cancelAlarmService(100),backgroundServiceManager=null),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),actWinUpd=App.UI.notification.showActivityIndicatorForUpdate(win,"Aggiornamento del software palmare in corso. \r\nAttendere prego... \r\n(max 5 minuti)",response,function(){}),actWinUpd.openAsModal(function(baseWin){var counter=0;intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait()}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait())}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait())})})}





},function(message){




if(3>numb){++

numb,


App.settingsManager.setValue("NumRichiesteUpd",numb),

Ti.App.Properties.setString("appUpdateMessage","");

var message="";

message=!0===response.currentAppToUpdate?"Attenzione! E' disponibile un aggiornamento. Si desidera installarlo? In caso negativo, verr\xE0 mantenuta la versione attuale.":

"Attenzione! E' disponibile un aggiornamento di sistema. Si desidera installarlo? In caso negativo, verr\xE0 mantenuta la versione attuale.",



App.UI.notification.showDialog(win,message+"\r\nTentativo N\xB0 ("+numb+" di 4). Al tentativo N\xB04 l'aggiornamento avverr\xE0 automaticamente.\r\nProcedere ora con l'aggiornamento ?",function(){













































































return Ti.App.Properties.setString("updating",""),backgroundServiceManager&&(Ti.API.info("############   frmMainView_BYOD in requestUpdate  --> removing backgroundServiceManager ###########"),alarmManager.cancelAlarmService(100),backgroundServiceManager=null),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento automatico accettato."),Ti.API.info("##################  OK - App MagazzinoBox aggiornamento automatico accettato."),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,numb.toString()),actWinUpd=App.UI.notification.showActivityIndicatorForUpdate(win,"Aggiornamento del software palmare in corso. \r\nAttendere prego... \r\n(max 5 minuti)",response,function(){}),void actWinUpd.openAsModal(function(baseWin){var counter=0;intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),counter++,counter<response.packages.length?intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("confirm_update",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait()}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("confirm_update",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait())}):(GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),Ti.App.Properties.removeProperty("appUpdateMessage"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),Ti.App.Properties.setString("confirm_update",""),intentMgr.startProvisionInstall(response.packageList),timerHideWait())})});

},function(){





return App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,numb.toString()),GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento automatico rifiutato."),Ti.API.info("##################  OK - App MagazzinoBox aggiornamento automatico rifiutato."),void Ti.App.Properties.removeProperty("appUpdateMessage");

});

}else


App.settingsManager.setValue("NumRichiesteUpd",0),
Ti.App.Properties.setString("updating",""),
backgroundServiceManager&&(

Ti.API.info("############   frmMainView_BYOD in requestUpdate  --> removing backgroundServiceManager ###########"),

alarmManager.cancelAlarmService(100),
backgroundServiceManager=null),


App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),

actWinUpd=App.UI.notification.showActivityIndicatorForUpdate(win,"Aggiornamento del software palmare in corso. \r\nAttendere prego... \r\n(max 5 minuti)",response,function(){

}),

actWinUpd.openAsModal(function(baseWin){

var counter=0;

intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){
Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),
counter++,
counter<response.packages.length?


intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){
Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),
counter++,
counter<response.packages.length?


intentMgr.requestUpdateBackground(baseWin,response.packagesUrl[counter],response.packages[counter],function(){
Ti.API.info("########## UPDATEPROCESS GLS UPDATE DOWNLOADED "+response.packages[counter]),
GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),
Ti.App.Properties.removeProperty("appUpdateMessage"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),

Ti.App.Properties.setString("confirm_update",""),
intentMgr.startProvisionInstall(response.packageList),
timerHideWait();

}):(


GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),
Ti.App.Properties.removeProperty("appUpdateMessage"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),

Ti.App.Properties.setString("confirm_update",""),
intentMgr.startProvisionInstall(response.packageList),
timerHideWait());


}):(


GlsGeneral.WriteLog("OK - App MagazzinoBox aggiornamento scaricato, richiesta installazione."),
Ti.App.Properties.removeProperty("appUpdateMessage"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILENUMRICHIESTEUPD,"0"),

Ti.App.Properties.setString("confirm_update",""),
intentMgr.startProvisionInstall(response.packageList),
timerHideWait());


});

});



})}


}








function onAppNotValid(){

Ti.App.Properties.removeProperty("activation_code"),
Ti.App.Properties.removeProperty("activation_date"),

!0==message_shown||(



message_shown=!0,

App.UI.notification.showMessage(win,"Il codice di licenza non \xE8 pi\xF9 attivo.",function(){

setTimeout(function(){

Ti.App.removeEventListener("app:apnnotvalid",onAPNNotValid),

Ti.App.removeEventListener("app:notvalid",onAppNotValid),
Ti.App.removeEventListener("app:simnotvalid",onSimNotValid),
Ti.App.removeEventListener("app:restart",onAppRestart),

Ti.App.removeEventListener("app:setmobiledataon",setMobileDataOn),
Ti.App.removeEventListener("app:settime",setDeviceTime),

Ti.App.removeEventListener("app:misstime",setMissTime),

Ti.App.removeEventListener("app:setmobiledataoff",setMobileDataOff),
Ti.App.removeEventListener("app:updateavailable",requestUpdate),
Titanium.Network.removeEventListener("change",networkChange),

Ti.App.removeEventListener("app:resumed",onResumed),
Ti.App.removeEventListener("app:paused",onPaused),

Ti.App.Properties.setString("exit","OK"),



backgroundServiceManager&&

alarmManager.cancelAlarmService(100),



setTimeout(function(){

Ti.API.info("############   calling  Ti.Android.currentActivity.finish() ###########"),

platformTools.restartApp(1e3),
Ti.API.info("############   called  Ti.Android.currentActivity.finish() ###########");





},500),

message_shown=!1;

},1e3);


}));

}




function onAPNNotValid(){
return;

!0==message_shown||(



message_shown=!0,

App.UI.notification.showMessage(win,"Smartdriver BOX: l'APN configurato non \xE8 quello previsto per la SIM GLS, modificarlo in base alle indicazioni GLS.",function(){
message_shown=!1;

}));
}



function onSimNotValid(){

Ti.App.Properties.removeProperty("activation_code"),
Ti.App.Properties.removeProperty("activation_date"),

!0==message_shown||(



message_shown=!0,

App.UI.notification.showMessage(win,"La SIM inserita nel telefono non \xE8 autorizzata.",function(){

setTimeout(function(){

Ti.App.removeEventListener("app:apnnotvalid",onAPNNotValid),

Ti.App.removeEventListener("app:notvalid",onAppNotValid),
Ti.App.removeEventListener("app:simnotvalid",onSimNotValid),
Ti.App.removeEventListener("app:restart",onAppRestart),

Ti.App.removeEventListener("app:setmobiledataon",setMobileDataOn),
Ti.App.removeEventListener("app:settime",setDeviceTime),

Ti.App.removeEventListener("app:misstime",setMissTime),

Ti.App.removeEventListener("app:setmobiledataoff",setMobileDataOff),
Ti.App.removeEventListener("app:updateavailable",requestUpdate),
Titanium.Network.removeEventListener("change",networkChange),

Ti.App.removeEventListener("app:resumed",onResumed),
Ti.App.removeEventListener("app:paused",onPaused),

Ti.App.Properties.setString("exit","OK"),





backgroundServiceManager&&

alarmManager.cancelAlarmService(100),



setTimeout(function(){

Ti.API.info("############   calling  Ti.Android.currentActivity.finish() ###########"),

platformTools.restartApp(1e3),
Ti.API.info("############   called  Ti.Android.currentActivity.finish() ###########");





},500),

message_shown=!1;

},1e3);


}));

}





function onAppRestart(){


















































return Ti.App.Properties.removeProperty("activation_code"),Ti.App.Properties.removeProperty("activation_date"),void setTimeout(function(){Ti.App.removeEventListener("app:apnnotvalid",onAPNNotValid),Ti.App.removeEventListener("app:notvalid",onAppNotValid),Ti.App.removeEventListener("app:simnotvalid",onSimNotValid),Ti.App.removeEventListener("app:restart",onAppRestart),Ti.App.removeEventListener("app:setmobiledataon",setMobileDataOn),Ti.App.removeEventListener("app:settime",setDeviceTime),Ti.App.removeEventListener("app:misstime",setMissTime),Ti.App.removeEventListener("app:setmobiledataoff",setMobileDataOff),Ti.App.removeEventListener("app:updateavailable",requestUpdate),Titanium.Network.removeEventListener("change",networkChange),Ti.App.removeEventListener("app:resumed",onResumed),Ti.App.removeEventListener("app:paused",onPaused),Ti.App.Properties.setString("exit","OK"),backgroundServiceManager&&alarmManager.cancelAlarmService(100),setTimeout(function(){Ti.API.info("############   platformTools.restartApp(); ###########"),platformTools.restartApp(1e3),Ti.API.info("############   platformTools.restartApp(); ###########")},500)},1e3);

}






function networkChange(e){
Ti.API.info("#############################  NETWORK CHANGED  #############################");

try{





if(maininfo.refreshIP(),App.settingsManager.setValue("globalIPAddress",Titanium.Platform.address),Ti.App.Properties.hasProperty("SmartdriverBox")){


var connectedSSID=wificontroltimodule.get_connected_ssid();

connectedSSID=connectedSSID.replace("\"",""),
connectedSSID=connectedSSID.replace("\"",""),
Ti.API.info("#########   connectedSSID "+connectedSSID);

var wifiLabel=GlsNetwork.GetWiFiLabel(connectedSSID);



if(App.settingsManager.setValue("wifiLabel",wifiLabel),Ti.App.Properties.hasProperty("ModoWifi")){
var nm=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(Ti.App.Properties.getObject("ModoWifi",0));
App.missing(nm)||""==nm.toString().trim()||(
wifiLabel=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(Ti.App.Properties.getObject("ModoWifi",0)));

}else{
var nm=App.settingsManager.getValue("ModoWifi");
App.missing(nm)||""==nm.toString().trim()||(
wifiLabel=App.settingsManager.getValue("ModoWifi")),

Ti.App.Properties.setObject("ModoWifi",GlsNetwork.GetModalitaAccessPoint(connectedSSID));
}

Ti.API.info("#########   wifiLabel "+wifiLabel),

"UNKNOWN"==wifiLabel&&"0.0.0.0"==Ti.Platform.address&&
GlsNetwork.GetWiFiLabelByModalitaAccessPoint(App.settingsManager.getValue("ModoWifi")),


Ti.API.info("#########   new wifiLabel "+wifiLabel),

wifi.update(wifiLabel,0);

var result=wificontroltimodule.get_wifi_signal_level_percent();

wifi.update(wifiLabel,result);
}











































}catch(exception){

}

}




function refreshInfo(){

if(Ti.App.Properties.hasProperty("exit"))

return void Ti.API.info("##### No refresh - exit occuring");


try{

labelDataOra.text=App.localeManager.i18n.getString("frmmain.lbldataOra")+" "+App.getDate(),


battery.refresh(),


maininfo.refreshIP();
var simIp=androidUtils.getCellularIpAddress();

Ti.API.info("##### SIM IP -  "+simIp);

var simPermanente=App.settingsManager.getValue("sFlagAccessoConSim");

!0===simPermanente||(







App.settingsManager.setValue("globalIPAddress",Titanium.Platform.address),

!1===Ti.App.Properties.hasProperty("verificaSIM")&&

"0.0.0.0"==Titanium.Platform.address);































































}catch(exception){

}

}




function checkServiceStatus(){

if(Ti.App.Properties.hasProperty("exit"))

return void Ti.API.info("##### No checkServiceStatus - exit occuring");


try{

if(!0)
return;

null==backgroundServiceManager&&(

Ti.API.info("################ ALERT Background Service Manager and Backgroud Service Intent are NULL --> RECREATE "),

startBackgroundServiceManager());







}catch(exception){

}

}











function onLoad(){

Ti.API.info("###################################   Titanium.Platform.id   "+Titanium.Platform.id),







setTimeout(
function(){

var test_mode=Ti.App.Properties.getBool("test_mode",!1);

GlsGeneral.WriteLog("Test mode --> "+test_mode),


labelProgramma.html=test_mode?"<u>GLS Italy - Magazzino BOX - <b>TEST</b></u>":

"<u>GLS Italy - Magazzino BOX</u>",


initApp(),

actWin.hide(),
actWin.closeAsModal(),
actWin=null,

doLoopRequest(),

App.settingsManager.setValue("sMySocketPort",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"")),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort")),

Ti.App.Properties.hasProperty("ASK_User_Server_Em")&&
Ti.App.Properties.removeProperty("ASK_User_Server_Em"),

App.settingsManager.setValue("sMyServerIPAddress",App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,"")),
App.settingsManager.setValue("EmergencyServerIPAddress",App.settingsManager.getValue("sMyServerIPAddress")),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,App.settingsManager.getValue("sFlagEmergenza")?"1":"0");

var flag=!0==App.settingsManager.getValue("sFlagAccessoConSim")?"1":"0";
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,flag),


Ti.App.Properties.hasProperty("SmartdriverBox")&&(

!0==App.settingsManager.getValue("sFlagAccessoConSim")||!0==App.settingsManager.getValue("sFlagEmergenza")?(

App.settingsManager.setValue("sMyServerIPAddress",App.settingsManager.getValue("EmergencyServerIPAddress")),

""==App.settingsManager.getValue("sMyServerIPAddress").trim()&&
App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")))):




App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")))),





















refresh(),
refreshInfo(),
firstrun=!1,


alarmManager.requestIgnoreBatteryOptimizations(),

intervalID=setInterval(function(){





if(refresh(),refreshInfo(),checkServiceStatus(),!1===battery_init)

try{

battery&&(
battery.startMonitoring(),
battery.refresh(),
battery_init=!0);

}catch(excp){
GlsGeneral.WriteLog("OK - Batteria attualmente non monitorabile.");
}


},6e4),


Ti.App.Properties.setInt("numberOfRestart",0);var



app_version=Ti.App.Properties.getString("app_version",Ti.App.version),
min_version=Ti.App.Properties.getString("min_version",Ti.App.version);

Ti.API.info("@@@@ installed version is "+Ti.App.version+" latest version is "+app_version+" min version is "+min_version);

try{

battery&&(
battery.startMonitoring(),
battery.refresh(),
battery_init=!0);

}catch(excp){
GlsGeneral.WriteLog("OK - Batteria attualmente non monitorabile.");
}

GlsGeneral.WriteLog("OK - Aggiunto Titanium.Network.addEventListener "),
Titanium.Network.addEventListener("change",networkChange);

},5e3),





setTimeout(function(){

startBackgroundServiceManager(),

null!=parentWindow&&(

Ti.API.info("######### SCANDIT BYOD  volume listener "),


parentWindow.addEventListener("androidvolup",function(){
Ti.API.info("######### SCANDIT BYOD  androidvolup ");

}),

parentWindow.addEventListener("androidvoldown",function(){
Ti.API.info("######### SCANDIT BYOD  androidvoldown ");

}));




var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();

GlsSoftwareDistribution.getMinVersion(function(response){


GlsGeneral.WriteLog("GlsSoftwareDistribution.getMinVersion -  "+JSON.stringify(response));var
incasellamento_rollback=Ti.App.Properties.getString("rollback_uniquecode",""),

min=response.minVersion,
is_ok=response.min_ok;

if(!1==is_ok&&""==incasellamento_rollback)


















return void App.UI.notification.showOKMessage(win,"La app deve essere aggiornata. Premere ok per proseguire.",function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmRicezioneProgrammaScreenWindow",pageWindow,{params:{modeType:"ForceUpdate"}});App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE)});
















if(Ti.App.Properties.hasProperty("confirm_update")&&GlsSoftwareDistribution.confirmUpdate(function(confirmResult){Ti.App.Properties.removeProperty("confirm_update"),GlsGeneral.WriteLog("GlsSoftwareDistribution.confirmUpdate -  SUCCESS - "+JSON.stringify(confirmResult))},function(confirmMessage){GlsGeneral.WriteLog("GlsSoftwareDistribution.confirmUpdate - ERROR - "+confirmMessage)}),Ti.App.Properties.hasProperty("pckToRollback")){

var m_packages=JSON.parse(Ti.App.Properties.getString("pckToRollback"));

GlsSoftwareDistribution.confirmRollback(m_packages,function(confirmResult){

Ti.App.Properties.removeProperty("pckToRollback"),
GlsGeneral.WriteLog("GlsSoftwareDistribution.confirmRollback -  SUCCESS - "+JSON.stringify(confirmResult));
},function(confirmMessage){

GlsGeneral.WriteLog("GlsSoftwareDistribution.confirmRollback - ERROR - "+confirmMessage);
});


}





},function(message){

GlsGeneral.WriteLog("GlsSoftwareDistribution.getMinVersion errorCallback -  "+message);

});





},1e4),

_isWaiting=!1;

}



function startBackgroundServiceManager(){

try{

Ti.API.info("################  STARTING Background Service Manager MagazzinoBox"),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0}),


backgroundServiceManager="done",

Ti.API.info("################  STARTED Background Service Manager MagazzinoBox");

}catch(exception){

}

}

function onResumed(e){








if(Titanium.API.info("@@@@@@@@@ ----> BYOD APP RESUMED "),App.settingsManager.setValue("stopGpsCounter",10),App.settingsManager.setValue("stopEyeKnowCounter",5),Ti.API.info("############ Set eyeknow and gps process counter to standard value for active decive"),Ti.App.Properties.hasProperty("SmartdriverBox")){var


providerFromPhone=androidUtils.getNetworkOperatorName(),
IP=androidUtils.getCellularIpAddress(),

carrier=App.network.GetMobileProviderName(providerFromPhone),

status=App.network.checkGlsSimApnFromCellularIp(IP,carrier);

status||(


Ti.API.info("########################### SIM GLS CON APN non privato "),

Ti.App.fireEvent("app:apnnotvalid"));



}

GlsGeneral.IsOldNtp()&&
Ti.App.Properties.setBool("start_app",!0);


}

function onPaused(e){
Titanium.API.info("@@@@@@@@@ ----> BYOD APP SUSPENDED "),


App.settingsManager.setValue("stopGpsCounter",2),
App.settingsManager.setValue("stopEyeKnowCounter",1),
Ti.API.info("############ Set eyeknow and gps process counter to minimal value for inactive device.");

}














function onCloseCleanup(){

Ti.API.info("############   frmMainView BYOD in onCloseCleanup ###########"),

Titanium.API.info("@@@@@@@@@ ----> BYOD APP CLOSED ");

}

function refresh(){

try{





if(labelSede.text=" "+App.localeManager.i18n.getString("frmmain.lblsede")+" "+App.settingsManager.getValue("sSede"),maininfo.refresh(),Ti.App.Properties.hasProperty("SmartdriverBox")){


var connectedSSID=wificontroltimodule.get_connected_ssid();

connectedSSID=connectedSSID.replace("\"",""),
connectedSSID=connectedSSID.replace("\"",""),
Ti.API.info("#########   connectedSSID "+connectedSSID);

var wifiLabel=GlsNetwork.GetWiFiLabel(connectedSSID);


if(App.settingsManager.setValue("wifiLabel",wifiLabel),Ti.App.Properties.hasProperty("ModoWifi")){
var nm=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(Ti.App.Properties.getObject("ModoWifi",0));
App.missing(nm)||""==nm.toString().trim()||(
wifiLabel=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(Ti.App.Properties.getObject("ModoWifi",0)));

}else{
var nm=App.settingsManager.getValue("ModoWifi");
App.missing(nm)||""==nm.toString().trim()||(
wifiLabel=App.settingsManager.getValue("ModoWifi")),

Ti.App.Properties.setObject("ModoWifi",GlsNetwork.GetModalitaAccessPoint(connectedSSID));
}

Ti.API.info("#########   wifiLabel "+wifiLabel),

"UNKNOWN"==wifiLabel&&"0.0.0.0"==Ti.Platform.address&&
GlsNetwork.GetWiFiLabelByModalitaAccessPoint(App.settingsManager.getValue("ModoWifi")),


Ti.API.info("#########   new wifiLabel "+wifiLabel),

wifi.update(wifiLabel,0);

var result=wificontroltimodule.get_wifi_signal_level_percent();

wifi.update(wifiLabel,result),
Ti.App.Properties.setString("wifiPower",result);
}

GlsGeneral.WriteLog("OK - Main Refresh function.  lNumRecords ="+App.settingsManager.getValue("lNumRecords")+" - lNumRecordsGP = "+App.settingsManager.getValue("lNumRecordsGP")+" - ReadyTrxFile = "+App.settingsManager.getValue("ReadyTrxFile")),

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(exception){

}

}var showFTPServerRequest=!1,showSIMCardRequest=!1,showServerEmergenzaRequest=!1,showSocketEmergenzaRequest=!1,showUpdateFirmwareRequest="",requestIdSede=!1,requestIdTerminale=!1;;;;var bRequestRecuperaDataOra=!1;;Ti.App.addEventListener("app:settime",setDeviceTime),Ti.App.addEventListener("app:misstime",setMissTime),Ti.App.addEventListener("app:setmobiledataon",setMobileDataOn),Ti.App.addEventListener("app:setmobiledataoff",setMobileDataOff);var actWinUpd=null;Ti.App.addEventListener("app:updateavailable",requestUpdate),Ti.App.addEventListener("app:BackupToSdCardNotOk",MsgBackupToSdCardNotOk);var message_shown=!1;Ti.App.addEventListener("app:notvalid",onAppNotValid),Ti.App.addEventListener("app:apnnotvalid",onAPNNotValid),Ti.App.addEventListener("app:simnotvalid",onSimNotValid),Ti.App.addEventListener("app:restart",onAppRestart);var checkEnabled=!1;;var intervalID,firstrun=!0,m_idxAPN=0,battery_init=!1,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego...");;var backgroundServiceManager=null;;;;Ti.App.addEventListener("app:resumed",onResumed),Ti.App.addEventListener("app:paused",onPaused),setInterval(function(){var isInForeground=platformTools.isInForeground();wasInForeGround!==isInForeground&&(Ti.App.fireEvent(isInForeground?"app:resumed":"app:paused"),wasInForeGround=isInForeground)},3e3);;

}


































































return win.onAnimationCompleted=function(){Ti.API.info("#####  FRMMAIN BYOD ANIMATION COMPLETED @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ available memory: "+Titanium.Platform.availableMemory),disableClick=!1;try{refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmmainView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)}catch(exception){}},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmmainView"},win.isDisposable=function(){return!1},win.load=function(){actWin.openAsModal(function(){setTimeout(function(){GlsGeneral.WriteLog("Start Onload"),onLoad(),GlsGeneral.WriteLog("Finish Onload")},500)})},win.setParent=function(parent){parentWindow=parent},win;

};