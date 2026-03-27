









var App=require("/lib/setup").App;

exports.getCenterView=function(){




























































































function escCallback(){
EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
});
}

function entCallback(){return(

""==edtServer.value.trim()?void

App.UI.notification.showMessage(win,App.localeManager.i18n.getString("frmServerFTP.messageNoFTP")):void(



App.settingsManager.setValue("GlsFtpAddress",edtServer.value.trim()),



App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVERFTP,edtServer.value.trim()),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)));

}

function tabCallback(){
edtServer.value=App.glsGlobal.FTP_SERVER;
}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmServerFTPView_Settings").createSettingsManager(),lblhead=Ti.UI.createLabel(frmSettings.getlblHeadSettings());lblhead.text=App.localeManager.i18n.getString("frmServerFTP.lblhead"),viewDati.add(lblhead);var label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmServerFTP.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmServerFTP.esc"),viewDati.add(label2);var edtServer=Ti.UI.createTextField(frmSettings.getEdtServerSettings());edtServer.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),viewDati.add(edtServer),edtServer.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtServer),keyboard.show())}),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtServer.blur()});var btnOk=Ti.UI.createButton(frmSettings.getbtnPrg1Settings());btnOk.title=App.localeManager.i18n.getString("frmServerFTP.btnPrg1"),viewDati.add(btnOk);var btnChiudi=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnChiudi.title=App.localeManager.i18n.getString("frmServerFTP.btnPrg2"),viewDati.add(btnChiudi);var btnDefault=Ti.UI.createButton(frmSettings.getbtnPrg3Settings());btnDefault.title=App.localeManager.i18n.getString("frmServerFTP.btnPrg3"),viewDati.add(btnDefault);var escSettings=frmSettings.getEscSettings(),entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),EscActWin=null;

btnOk.addEventListener("click",entCallback),
btnChiudi.addEventListener("click",escCallback),
btnDefault.addEventListener("click",tabCallback);

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,entCallback,tabCallback,null,null);

win.add(buttonView);var


_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),



App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmServerFTPView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

edtServer.value=App.settingsManager.getValue("GlsFtpAddress"),

intervalID=setInterval(function(){
refresh();
},6e4);


}

function onCloseCleanup(){

clearInterval(intervalID),


App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null);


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













































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmServerFTPView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmServerFTPView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};