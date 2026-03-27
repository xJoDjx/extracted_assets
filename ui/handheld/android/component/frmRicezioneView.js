









var App=require("/lib/setup").App;

exports.getCenterView=function(){































































































































































function escCallback(){
_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

setTimeout(function(){


actWindow.closeAsModal(),
actWindow=null,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);


},250);

}));
}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmRicezioneView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmRicezione.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmRicezione.esc");var sem=null;if(!0===App.byod_release){label2.top+=30;var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var disableClick=!1,actWindow=null,btnPrg1=Ti.UI.createButton(frmSettings.getbtnPrg1Settings());btnPrg1.title=App.localeManager.i18n.getString("frmRicezione.btnPrg1"),viewDati.add(btnPrg1),btnPrg1.addEventListener("click",function(){_isWaiting||disableClick||(disableClick=!0,actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWindow.openAsModal(function(){setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),componentName="ui/handheld/android/controller/frmRicezioneTabelleScreenWindow",pageController=App.createController(componentName,pageWindow,{params:{modeType:"ricezione"}});actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE)},250)}))});var btnPrg2=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnPrg2.title=App.localeManager.i18n.getString("frmRicezione.btnPrg2"),viewDati.add(btnPrg2),btnPrg2.addEventListener("click",function(){_isWaiting||disableClick||(disableClick=!0,actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWindow.openAsModal(function(){setTimeout(function(){if(!0==App.settingsManager.getValue("bDataOn"))actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.notification.showMessage(win,"Trasmettere i dati in archivio.",function(){disableClick=!1});else{var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmRicezioneProgrammaScreenWindow",pageWindow,{params:{modeType:"ricezione"}});actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE)}},250)}))});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmRicezioneView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{

function onLoad(){

_isWaiting=!1,

intervalID=setInterval(function(){
refresh();
},6e4);


}

function onCloseCleanup(){

clearInterval(intervalID);

}

function refresh(){

try{


0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(exception){

}

}var intervalID=-1;;;

}












































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmRicezioneView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmRicezioneView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};