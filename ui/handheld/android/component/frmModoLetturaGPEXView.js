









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
}

function onButtonOneCallback(){

_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

App.settingsManager.setValue("ModoLettura",App.glsGlobal.TagModoLettura.EXECUTIVE),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMODOLETTURA,App.glsGlobal.TagModoLettura.EXECUTIVE),

setTimeout(function(){

actWindow.closeAsModal(),
actWindow=null,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);

},250);

}));

}

function onButtonTwoCallback(){
_isWaiting||


disableClick||(


disableClick=!0,

actWindow=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWindow.openAsModal(function(){

App.settingsManager.setValue("ModoLettura",App.glsGlobal.TagModoLettura.GP),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMODOLETTURA,App.glsGlobal.TagModoLettura.GP),

setTimeout(function(){

actWindow.closeAsModal(),
actWindow=null,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);

},250);

}));
}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmModoLetturaGPEXView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmModoLetturaGPEX.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmModoLetturaGPEX.esc");var sem=null;if(!0===App.byod_release){label2.top+=30;var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmModoLetturaGPEX.labelModalita"),viewDati.add(label3);var lblModalita=Ti.UI.createLabel(frmSettings.getLblModalitaSettings());viewDati.add(lblModalita);var mod=App.settingsManager.getValue("ModoLettura");lblModalita.text=mod==App.glsGlobal.TagModoLettura.EXECUTIVE?"Gls Nazionale":"Gls Internazionale";var disableClick=!1,actWindow=null,btnPrg1=Ti.UI.createButton(frmSettings.getbtnPrg1Settings());btnPrg1.title=App.localeManager.i18n.getString("frmModoLetturaGPEX.btnPrg1"),viewDati.add(btnPrg1),btnPrg1.addEventListener("click",function(){onButtonOneCallback()});var btnPrg2=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnPrg2.title=App.localeManager.i18n.getString("frmModoLetturaGPEX.btnPrg2"),viewDati.add(btnPrg2),btnPrg2.addEventListener("click",function(){onButtonTwoCallback()});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,onButtonOneCallback,onButtonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmModoLetturaGPEXView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

_isWaiting=!1;

}

function onCloseCleanup(){

};;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmModoLetturaGPEXView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmModoLetturaGPEXView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};