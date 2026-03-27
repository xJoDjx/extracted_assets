









var App=require("/lib/setup").App;

exports.getCenterView=function(){



















































































































































































































































































































function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
}));

}var GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLettureMenuGiacenzeView_Settings").createSettingsManager(),labelSede=Ti.UI.createLabel(frmSettings.getLabelSedeSettings());labelSede.text=" "+App.localeManager.i18n.getString("frmLettureMenuGiacenze.lblsede")+" "+App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,""),viewDati.add(labelSede);var lblHead=Ti.UI.createLabel(frmSettings.getlblHeadSettings());lblHead.text=App.localeManager.i18n.getString("frmLettureMenuGiacenze.lblHead"),viewDati.add(lblHead);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLettureMenuGiacenze.label2");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var btnPrg1=Ti.UI.createButton(frmSettings.getbtnPrg1Settings());btnPrg1.title=App.localeManager.i18n.getString("frmLettureMenuGiacenze.btnGiacenze"),viewDati.add(btnPrg1);var m_buttonClicked=!1,actWin=null;btnPrg1.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages();App.settingsManager.setValue("sTipoLettura","U"),GlsGeneral.WriteLog("Attivazione LetturaGiacenze - Impostato TipoLettura U "),actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){App.network.resetSocketIp();var BrigdePresence=App.network.IsBridgeInstalled();App.settingsManager.setValue("BrigdePresence",BrigdePresence);var glsCheckGiacenze=require("/gls_moduli/GlsCheckStock").createGlsCheckStock();GlsGeneral.WriteLog("Attivazione LetturaGiacenze - controllo connessione "),glsCheckGiacenze.checkConnectivity(function(){if(GlsGeneral.WriteLog("Attivazione LetturaGiacenze - connessione ATTIVA"),Ti.App.Properties.hasProperty("SmartdriverBox")){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaGiacenzeScreenWindow",pageWindow,{params:{modeType:"letturemagazzino"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1}else if("Checked"!==App.settingsManager.getValue("sFlagRingScanner")){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaGiacenzeScreenWindow",pageWindow,{params:{modeType:"letturemagazzino"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1}else{var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOn(),Ti.App.Properties.hasProperty("scanner_type")&&Ti.App.Properties.removeProperty("scanner_type"),setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaGiacenzeScreenWindow",pageWindow,{params:{modeType:"letturemagazzino"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},2e3)}},function(){GlsGeneral.WriteLog("Attivazione LetturaGiacenze - connessione NON ATTIVA"),Ti.App.Properties.setBool("checkAssignmentConnectivity",!1),fuoriTuttiMessageManager.showGiacenzeNoConnessioneMessage(win,"stop","UTILIZZARE IL MENU\r\n1 LETTURA\r\n2 ASS AUTISTA USCITA\r\nPER ASSEGNARE LE GIACENZE",function(){return actWin.hide(),actWin.closeAsModal(),actWin=null,void(m_buttonClicked=!1)})})},250)})}});var btnPrg2=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnPrg2.title=App.localeManager.i18n.getString("frmLettureMenuGiacenze.btnSegnacollatura"),viewDati.add(btnPrg2),btnPrg2.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages();actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){App.network.resetSocketIp();var BrigdePresence=App.network.IsBridgeInstalled();App.settingsManager.setValue("BrigdePresence",BrigdePresence);var glsCheckRID=require("/gls_moduli/GlsCheckRID").createGlsCheckRID();GlsGeneral.WriteLog("Attivazione Segnacollatura guidata - controllo connessione "),glsCheckRID.checkConnectivity(function(){GlsGeneral.WriteLog("Attivazione Segnacollatura guidata - connessione ATTIVA"),Ti.App.Properties.setBool("checkAssignmentConnectivity",!0);var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaSegnacollaturaGuidataScreenWindow",pageWindow,{params:{modeType:"Segnacollatura"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},function(){GlsGeneral.WriteLog("Attivazione Segnacollatura guidata - connessione NON ATTIVA"),Ti.App.Properties.setBool("checkAssignmentConnectivity",!1),fuoriTuttiMessageManager.showSegnacollaturaNoConnessioneMessage(win,"stop","PROCEDERE CON LA\r\nSEGNACOLLATURA MANUALE\r\nDI RESI, INOLTRI E DISGUIDI",function(){return actWin.hide(),actWin.closeAsModal(),actWin=null,void(m_buttonClicked=!1)})})},250)})}});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLettureMenuGiacenzeView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

battery&&(

battery.startMonitoring(),

battery.refresh()),



intervalID=setInterval(function(){
refresh();
},6e4);

}

function onCloseCleanup(){

battery&&

battery.stopMonitoring(),



clearInterval(intervalID);

}

function refresh(){

try{

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


battery.refresh();

}catch(exception){

}

}var intervalID=-1;;;

}












































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLettureMenuGiacenzeView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLettureMenuGiacenzeView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};