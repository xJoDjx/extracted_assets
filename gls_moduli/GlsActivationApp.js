var App=require("/lib/setup").App,
GlsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
activationWindow=null,
startpageWindow=null,
startpageController=null,

initialLaunchPerformed=!1,

objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
androidUtils=require("ch.iconmedia.androidutils"),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),


started=!1,


GlsActivationByodApp=function(){
};

GlsActivationByodApp.prototype.startActivationScreen=function(){

var content=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - STEP ATTIVAZIONE: "+content),

Ti.API.info("------------->>>>>>>>>> SCHERMATA ATTIVAZIONE SMARTDRIVER BYOD  <<<<<<<<<<<<<<<------------");var

SIM=objDeviceInfo.getSIMSerialNumber(),
IMEI=objDeviceInfo.getDeviceIMEI();

Ti.API.info("------------->>>>>>>>>> STEP 1 <<<<<<<<<<<<<<<------------ SIM "+SIM+" IMEI "+IMEI);

var reset_data=!1;














if((null==SIM||!1==SIM||""==SIM||null==IMEI||!1==IMEI||""==IMEI)&&(reset_data=!0),Ti.API.info("------------->>>>>>>>>> STEP 2 <<<<<<<<<<<<<<<------------ resetDati "+reset_data),Ti.API.info("------------->>>>>>>>>> startActivationScreen <<<<<<<<<<<<<<<------------ reset_data "+reset_data+" App.iniSharingEnabled "+App.iniSharingEnabled),!0==reset_data&&!0==App.iniSharingEnabled){

var intentMgr=require("/gls_moduli/intentManager").createIntentManager();

try{

var act=Ti.Android.currentActivity;
intentMgr.getPropertyByActivity(act,function(result_ini){

var data="";

try{

data=JSON.parse(result_ini);var

SERIAL_DEVICE=App.missing(data.serial_device)?"":data.serial_device,
IMEI=App.missing(data.imei)?"":data.imei,
SIM=App.missing(data.sim)?"":data.sim;

Ti.API.info("------------->>>>>>>>>> RECUPERO DATI DA DASHBOARD <<<<<<<<<<<<<<<------------ SIM:"+SIM+" IMEI:"+IMEI+" SERIAL DEVICE:"+SERIAL_DEVICE),


intentMgr.getSamsungDeviceSerialNumberByActivity(act,function(result){
Ti.API.info("@@@@@@ SAMSUNG SERIAL DEVICE IS "+result),
objDeviceInfo.writeFileCodeDeviceSerial(result),
Ti.API.info("------------->>>>>>>>>> SERIAL DEVICE MEMORIZZATO <<<<<<<<<<<<<<<------------ ");
});


var resetDati_property=!1;(

null==SIM||!1==SIM||""==SIM||null==IMEI||!1==IMEI||""==IMEI)&&(
resetDati_property=!0),


""!=IMEI&&null!=IMEI&&!1!=IMEI&&(
objDeviceInfo.writeFileCodeIMEI(IMEI),
Ti.API.info("------------->>>>>>>>>> IMEI MEMORIZZATA <<<<<<<<<<<<<<<------------ ")),









setTimeout(function(){

""!=SIM&&null!=SIM&&!1!=SIM?(

objDeviceInfo.writeFileCodeSIM(SIM),
Ti.API.info("------------->>>>>>>>>> SIM MEMORIZZATA <<<<<<<<<<<<<<<------------ "),
startByodActivationScreen(resetDati_property)):



intentMgr.getSamsungSIMSerialNumberByActivity(act,function(result){

Ti.API.info("@@@@@@ SAMSUNG SIM SERIAL NUMBER IS "+result),
objDeviceInfo.writeFileCodeSIM(result),
Ti.API.info("------------->>>>>>>>>> SIM MEMORIZZATA <<<<<<<<<<<<<<<------------ "),
startByodActivationScreen(resetDati_property);

});



},3e3);

}catch(excap){
Ti.API.info("#### Exception while parsing result in  startActivationScreen --> "+excap.message),
startByodActivationScreen(reset_data);
}

}),


setTimeout(function(){

!1===started?(
Ti.API.info("@@@@@@@@ getProperty response timeout call startByodActivationScreen(reset_data);"),
startByodActivationScreen(reset_data)):

Ti.API.info("@@@@@@@@ getProperty response timeout do nothing");


},3e4);


}catch(excap){
Ti.API.info("#### Exception at startActivationScreen --> "+excap.message),
startByodActivationScreen(reset_data);
}


}else
Ti.API.info("#### startActivationScreen"),
startByodActivationScreen(reset_data);


},


GlsActivationByodApp.prototype.startByodActivationScreen=function(){
startByodActivationScreen(!0);
};


function startByodActivationScreen(reset_data){
Ti.API.info("------------->>>>>>>>>> STEP 2 <<<<<<<<<<<<<<<------------"),

!1==started&&(
started=!0);



















var ask_code=!1;
if(!Ti.App.Properties.hasProperty("activation_code")||!Ti.App.Properties.hasProperty("activation_date"))
ask_code=!0;else
{var
now=App.getDateTimeObject(),
now_date=now.day+"/"+now.month+"/"+now.year,
activation_date=Ti.App.Properties.getString("activation_date","");

activation_date!=now_date&&(
ask_code=!0);

}

Ti.API.info("------------->>>>>>>>>> AUTISTI  ID "+Ti.App.id+" VER "+Ti.App.version+"  <<<<<<<<<<<<<<<------------");var


d=new Date,
n=d.getTime(),

old_value=Ti.App.Properties.getInt("device_timestamp",0);











if(600000<old_value-n&&(ask_code=!0,Ti.App.Properties.removeProperty("activation_code"),Ti.App.Properties.removeProperty("activation_date")),Ti.API.info("------------->>>>>>>>>> ASK FOR ACTIVATION CODE "+ask_code+" <<<<<<<<<<<<<<<------------"),reset_data){

var activationByodSettingIMEI="/ui/handheld/android/component/activationByodSettingIMEI.js";
activationWindow=require("/ui/handheld/android/component/activationByodSettingIMEI.js").getactivationByodSettingIMEI(function(){


var SIM=objDeviceInfo.getSIMSerialNumber();

if(null==SIM||!1==SIM||""==SIM){
var activationByodSettingSIM="/ui/handheld/android/component/activationByodSettingSIM.js";
activationWindow=require("/ui/handheld/android/component/activationByodSettingSIM.js").getactivationByodSettingSIM(function(){

startPalmareSmart();
}),
activationWindow.open();
}else
startPalmareSmart();

}),
activationWindow.open();
}else
startPalmareSmart();















}


function startTestApp(){var
startpageWindow=App.createBaseControllerWindow(),
controllerName="/ui/handheld/android/controller/frmMainScreenWindow_BYOD",
startpageController=App.createController(controllerName,startpageWindow,{
params:{
modeType:"basic"}});


Titanium.API.info(">>>>>>>>>>>>>> OPEN START TEST APP <<<<<<<<<<<<<<<<<"),
App.UI.navController.open(startpageWindow,startpageController,App.UI.navController.ANIMATION_MODE_FADE),
Titanium.API.info(">>>>>>>>>>>>>> END START TEST APP <<<<<<<<<<<<<<<<<");
}


function startPalmareSmart(){

var content1=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - startPalmareSmart: "+content1),

Ti.App.Properties.setString("SmartdriverBox","smartbox"),


Ti.App.Properties.hasProperty("byod_webservice")&&
Ti.App.Properties.removeProperty("byod_webservice");var



providerFromPhone=androidUtils.getNetworkOperatorName(),



carrier="NSIM";

-1===providerFromPhone.toLowerCase().indexOf("wind")?

-1===providerFromPhone.toLowerCase().indexOf("voda")?

providerFromPhone.toLowerCase().startsWith("vf ")?

carrier="VODA":

-1!==providerFromPhone.toLowerCase().indexOf("tim")&&(
carrier="TIM"):carrier="VODA":carrier="WIND",


App.settingsManager.setValue("networkOperatorName",carrier),

Ti.App.Properties.setInt("semaforo",1);

var ws_url=require("/gls_moduli/GlsBaseUrl").getBaseUrl();

Ti.App.Properties.setString("byod_webservice",ws_url),

Ti.API.info("@@@@@@@@ byod_webservice:"+ws_url),




Ti.API.info("@@@@@@@@ Preparazione struttura cartelle "),



startpageWindow=App.createBaseControllerWindow();

var controllerName="/ui/handheld/android/controller/frmMainScreenWindow_BYOD";

startpageController=App.createController("/ui/handheld/android/controller/frmMainScreenWindow_BYOD",startpageWindow,{
params:{
modeType:"basic"}});




var content2=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - open Main View: "+content2),

App.UI.navController.open(startpageWindow,startpageController,App.UI.navController.ANIMATION_MODE_FADE),

initialLaunchPerformed=!0;

}
























































function showDialogActivationNoMagazzinoBox(ask_code){
App.UI.notification.showMessage(activationWindow,"L'applicazione non pu\xF2 essere attivata.",function(){
clicked=!1;



});
}

function startSmartDriverEasy(ask_code){

if(ask_code){










function onOk(){

startpageWindow=App.createBaseControllerWindow();

var controllerName="/ui/handheld/android/controller/frmMainScreenWindow_BYOD";

startpageController=App.createController("/ui/handheld/android/controller/frmMainScreenWindow_BYOD",startpageWindow,{
params:{
modeType:"basic"}}),



App.UI.navController.open(startpageWindow,startpageController,App.UI.navController.ANIMATION_MODE_FADE),

initialLaunchPerformed=!0,

activationWindow.close(),
activationWindow=null;

}Ti.App.Properties.hasProperty("byod_webservice")&&Ti.App.Properties.removeProperty("byod_webservice");var activationPageController="/ui/handheld/android/component/activationByodStartupScreenWindow";

activationWindow=require("/ui/handheld/android/component/activationByodStartupScreenWindow").getActivationCodeWindow(onOk),
activationWindow.openAsModal();

}else{

startpageWindow=App.createBaseControllerWindow();

var controllerName="/ui/handheld/android/controller/frmMainScreenWindow_BYOD";

startpageController=App.createController("/ui/handheld/android/controller/frmMainScreenWindow_BYOD",startpageWindow,{
params:{
modeType:"basic"}}),



App.UI.navController.open(startpageWindow,startpageController,App.UI.navController.ANIMATION_MODE_FADE),

initialLaunchPerformed=!0;

}

}


exports.createGlsActivationByodApp=function(){
return new GlsActivationByodApp;
};