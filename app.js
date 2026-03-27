
var App=null;global.App =App,


function(){

App=require("/lib/setup").App;var

initialLaunchPerformed=!1,

resumeAlreadySet=!1,

activationWindow=null,

androidUtils=require("ch.iconmedia.androidutils"),
platformTools=require("bencoding.android.tools").createPlatform(),




systemInfo=androidUtils.getSystemInfo();

Ti.API.info("------------->>>>>>>>>> STARTING APP MAGAZZINO versione "+Ti.App.version+" dispositivo "+systemInfo.MODEL+" <<<<<<<<<<<<<<<------------"),

Ti.API.info("@@@@@@ SYSTEM INFO "+JSON.stringify(systemInfo)),





Ti.App.Properties.removeProperty("test_mode"),

Ti.App.Properties.removeProperty("ip_sedepunto"),



Ti.App.Properties.removeProperty("smartdriver_easy"),


Ti.App.Properties.removeProperty("SmartdriverBox"),
Ti.App.Properties.removeProperty("last_validity_date"),

Ti.App.Properties.removeProperty("StopAssTransmission"),
Ti.App.Properties.removeProperty("byod"),



Ti.App.Properties.setString("appData",""),
Ti.App.Properties.removeProperty("appSettings"),

Ti.App.Properties.removeProperty("appUpdateMessage"),

Ti.App.Properties.removeProperty("started"),

Ti.App.Properties.removeProperty("updating"),

Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),

Ti.App.Properties.removeProperty("GpsLock"),
Ti.App.Properties.removeProperty("skipEyeKnow"),

Ti.App.Properties.removeProperty("verificaSIM"),

Ti.App.Properties.removeProperty("exit"),


Ti.App.Properties.setString("wifiPower",-1),

App===void 0&&(

Ti.API.info("@@@ APP IS UNDEFINED"),

App=require("/lib/setup").App);

var byod_release="";

try{
Ti.App.Properties.setBool("byod_release",App.byod_release),
byod_release=Ti.App.Properties.getBool("byod_release"),
Ti.App.Properties.setBool("is_production",App.isProduction()),
Ti.App.Properties.setBool("byod_encryption",App.byod_encryption),
Ti.App.Properties.setBool("autoUpdateEnabled",App.autoUpdateEnabled);
}catch(excp){
Ti.API.info("#### Exception at startup load parameters --> "+excp.message);
}











setTimeout(function(){

var permissionMgr=require("/libraries/permissionManager/permissionManager");

permissionMgr.storagePermission(function(){



permissionMgr.gpsPermission(function(){



permissionMgr.cameraPermission(function(){



permissionMgr.phonePermission(function(){


try{var

startpageWindow,
startpageController;




































































if(void 0===App&&(App=require("/lib/setup").App),Ti.App.Properties.setBool("is_production",App.isProduction()),Ti.App.Properties.setBool("autoUpdateEnabled",App.autoUpdateEnabled),Ti.App.Properties.setBool("byod_release",App.byod_release),byod_release=Ti.App.Properties.getBool("byod_release"),Ti.App.Properties.setBool("is_production",App.isProduction()),Ti.App.Properties.setBool("byod_encryption",App.byod_encryption),Titanium.Platform.batteryMonitoring=!0,!1===byod_release&&(Ti.API.info("------------->>>>>>>>>> LOCKING APP MAGAZZINO <<<<<<<<<<<<<<<------------"),androidUtils.startLockRootTask(),Ti.API.info("------------->>>>>>>>>> LOCKED APP MAGAZZINO <<<<<<<<<<<<<<<------------"),Ti.API.info("------------->>>>>>>>>> MAGAZZINO  ID "+Ti.App.id+" VER "+Ti.App.version+"  <<<<<<<<<<<<<<<------------")),void 0===App.UI.notification&&App.UI.extend({notification:require("/ui/common/notifierManager").createNotifierManager()}),App.analytics&&void 0===App.UI.analyticsManager&&App.UI.extend({analyticsManager:require("/libraries/analyticManager/analyticRepoManager").createAnalyticManager()}),void 0===App.UI.navController&&App.UI.extend({navController:require("/helpers/navigation").createNavigation()}),App.entryAnimation=App.UI.navController.ANIMATION_MODE_SLIDE,"android"===App.osname&&void 0===App.UI.settingsManager&&App.UI.extend({settingsManager:require("/uiConfigs/android/handheld/settings").createSettingsManager()}),App.analytics){

var analyticInfo={
timestamp_in:App.getDateTime(),
operation:"STARTUP",
screen:"MAIN"};


App.UI.analyticsManager.insertAnalytic(analyticInfo);
}

if(!0===byod_release){



var GlsActivationByodApp=require("/gls_moduli/GlsActivationApp").createGlsActivationByodApp();
GlsActivationByodApp.startActivationScreen();

}else{

startpageWindow=App.createBaseControllerWindow();

var controllerName=!0===byod_release?"/ui/handheld/android/controller/frmMainScreenWindow_BYOD":"/ui/handheld/android/controller/frmMainScreenWindow";

startpageController=App.createController(controllerName,startpageWindow,{
params:{
modeType:"basic"}}),



App.UI.navController.closeAll(),
App.UI.navController.clearWindowStack(),

App.UI.navController.open(startpageWindow,startpageController,App.UI.navController.ANIMATION_MODE_FADE),

initialLaunchPerformed=!0;

}




}catch(exception){
Ti.API.info("#### Exception at startup --> restart for "+exception.message),

androidUtils&&
androidUtils.stopLockRootTask();

try{
var intentMgr=require("/gls_moduli/intentManager").createIntentManager();

intentMgr&&
intentMgr.signalExit(),


platformTools?
platformTools.exitApp():

Ti.Android.rootActivity.finish();


}catch(excap){
Ti.API.info("#### Exception at startup app exit --> "+excap.message),
Ti.Android.rootActivity.finish();
}
}

},function(){

alert("Non \xE8 possibile usare la app senza i necessari permessi.");
});

},function(){

alert("Non \xE8 possibile usare la app senza i necessari permessi.");
});

},function(){

alert("Non \xE8 possibile usare la app senza i necessari permessi.");

});

},function(){


alert("Non \xE8 possibile usare la app senza i necessari permessi.");
});

},2e3);

}();