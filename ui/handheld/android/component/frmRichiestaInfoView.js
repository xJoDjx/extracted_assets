









var App=require("/lib/setup").App;

exports.getCenterView=function(){

































































































































































































































function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,


ObjSocket.CloseSocket(),

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
}));

}var ObjSocket=require("/gls_moduli/GlsSocketCallback").createTiSocket(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmRichiestaInfoView_Settings").createSettingsManager(),lblHead=Ti.UI.createLabel(frmSettings.getlblHeadSettings());lblHead.text=App.localeManager.i18n.getString("frmRichiestaInfo.lblHead"),viewDati.add(lblHead);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmRichiestaInfo.label2"),viewDati.add(label2);var btnPrg1=Ti.UI.createButton(frmSettings.getbtnPrg1Settings());btnPrg1.title=App.localeManager.i18n.getString("frmRichiestaInfo.btnDettagli"),viewDati.add(btnPrg1);var m_buttonClicked=!1,actWin=null;btnPrg1.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmRichiestaInfo_DettagliScreenWindow",pageWindow,{params:{modeType:"richiestainfo"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},function(){actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"Attenzione: comunicazione con il server per richiesta informazioni non attiva!",function(){m_buttonClicked=!1})})},250)}))});var btnPrg2=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnPrg2.title=App.localeManager.i18n.getString("frmRichiestaInfo.btnStorico"),btnPrg2.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmRichiestaInfo_StoricoScreenWindow",pageWindow,{params:{modeType:"richiestainfo"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},function(){actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"Attenzione: comunicazione con il server per richiesta informazioni non attiva!",function(){m_buttonClicked=!1})})},250)}))});var btnPrg3=Ti.UI.createButton(frmSettings.getbtnPrg3Settings());btnPrg3.title=App.localeManager.i18n.getString("frmRichiestaInfo.btnGiacenze"),btnPrg3.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmRichiestaInfo_GiacenzaScreenWindow",pageWindow,{params:{modeType:"richiestainfo"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},function(){actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"Attenzione: comunicazione con il server per richiesta informazioni non attiva!",function(){m_buttonClicked=!1})})},250)}))});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmRichiestaInfoView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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












































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmRichiestaView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmRichiestaInfoView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};