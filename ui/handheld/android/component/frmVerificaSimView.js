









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
}















































































































































































































function entCallback(){

if(!_isWaiting&&!


m_buttonClicked){


m_buttonClicked=!0;

var threadActivity=App.settingsManager.getValue("ThreadActivity");

if(!0===threadActivity)






return void App.UI.notification.showMessage(win,"E' in corso la trasmissione automatica dei dati. Riprovare piu tardi.",function(){return lblInfo.text="Ent - Verifica      Esc - Uscita",void(m_buttonClicked=!1)});



Ti.App.Properties.setString("verificaSIM","on"),

GlsGeneral.WriteLog("OK - Inizio Verifica SIM."),

App.settingsManager.setValue("MasterActivity",!0),

soundManager.play_600_1000(),
lblInfo.text="";


var withSim=androidUtils.getIsSIMSupported();
!1===withSim?(
GlsGeneral.WriteLog("NOT OK - Sim card non presente o attualmente non attiva."),

Ti.API.info("########################   NOT OK - Sim card non presente o attualmente non attiva."),

App.UI.notification.showMessage(win,"Sim card non presente o attualmente non attiva.",function(){

















return!1==App.settingsManager.getValue("sFlagAccessoConSim")&&intentMgr.setWiFiOn(),lblMessage.text="",lblInfo.text="Ent - Verifica      Esc - Uscita",App.settingsManager.setValue("MasterActivity",!1),GlsGeneral.WriteLog("OK - Fine Test SIM."),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM");
})):(




GlsGeneral.WriteLog("OK - Disattivazione Wi-Fi, attendere prego..."),
lblMessage.text="Disattivazione Wi-Fi, attendere prego...",


Ti.App.fireEvent("app:setmobiledataon"),

setTimeout(function(){

intentMgr.setWiFiOff();var

strAPN=App.settingsManager.getValue("strAPN"),
idxAPNTest=App.settingsManager.getValue("idxAPN");
GlsGeneral.WriteLog("OK - Attivazione connessione Gprs/Umts. Segnale: "+App.settingsManager.getValue("networkOperatorSignalLevel")),
lblMessage.text="Attivazione connessione Gprs/Umts (Apn: "+strAPN[idxAPNTest]+"), attendere prego...",

setTimeout(function(){

Ti.API.info("########################   IP WIFI  "+Titanium.Platform.address);

var simIp=androidUtils.getCellularIpAddress();

Ti.API.info("########################   connessione attiva con IP mobile "+simIp),

GlsGeneral.WriteLog("OK - Verifica connessione Gls WebService attendere prego.... Segnale: "+App.settingsManager.getValue("networkOperatorSignalLevel")),
lblMessage.text="Verifica connessione  Gls WebService attendere prego...",

GlsEyeWS.ws_Eye_Test(function(result){return(

Ti.API.info("########################   GlsEyeWS.ws_Eye_Test result = "+result),

"GLS_OK"==result?(

Ti.API.info("########################   Avvenuta connessione "+result),

GlsGeneral.WriteLog("OK - UTILIZZO EYEKNOW OK !!!"),
lblMessage.text="UTILIZZO EYEKNOW OK.",


Ti.App.fireEvent("app:setmobiledataoff"),

GlsGeneral.WriteLog("OK - Attivazione Wi-Fi, attendere prego..."),
lblMessage.text="Attivazione Wi-Fi, attendere prego...",



!1==App.settingsManager.getValue("sFlagAccessoConSim")&&

intentMgr.setWiFiOn(),


lblInfo.text="Ent - Verifica      Esc - Uscita",
lblMessage.text="",
GlsGeneral.WriteLog("OK - Fine Verifica SIM."),void

App.UI.notification.showMessage(win,"Connessione Gprs/Umts avvenuta con successo.\nApn : "+strAPN[idxAPNTest],function(){



return App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM");
})):void(





Ti.API.info("########################   FALLITA connessione Webservice Gls "),

GlsGeneral.WriteLog("NOT OK - APN non valido o copertura rete mobile non disponible.: "+App.settingsManager.getValue("networkOperatorSignalLevel")+" "+strAPN[idxAPNTest]),


Ti.App.fireEvent("app:setmobiledataoff"),

GlsGeneral.WriteLog("OK - Attivazione Wi-Fi, attendere prego..."),
lblMessage.text="Attivazione Wi-Fi, attendere prego...",



!1==App.settingsManager.getValue("sFlagAccessoConSim")&&

intentMgr.setWiFiOn(),


lblInfo.text="Ent - Verifica      Esc - Uscita",
lblMessage.text="",
GlsGeneral.WriteLog("OK - Fine Verifica SIM."),

App.UI.notification.showMessage(win,"Connessione Gprs/Umts non avvenuta.\nApn : "+strAPN[idxAPNTest]+" Potrebbero esserci anche problemi di comunicazione con i webservice",function(){



return App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM");
})));



});

},1e4);

},1e4))}





}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),GlsEyeWS=require("/gls_moduli/GlsEyeWebService").createGlsEyeWebService(),objFtp=require("/gls_moduli/ftp").createFtpManager(12e4),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),androidUtils=require("ch.iconmedia.androidutils"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,viewDati.add(ritiriIn);var gprs=require("ui/handheld/common/component/gprs").getGprsView();gprs.left=ritiriIn.left+ritiriIn.width,viewDati.add(gprs);var frmSettings=require("uiConfigs/android/handheld/frmVerificaSimView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmVerificaSim.label1"),viewDati.add(label1);var lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());viewDati.add(lblMessage);var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmVerificaSim.lblInfo"),viewDati.add(lblInfo);var escSettings={},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1,EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmVerificaSimView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{
function refreshInfo(){

ritiriIn.refresh(),
ritiriIn.startCheckInterval(),

!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();var


opName=App.settingsManager.getValue("networkOperatorName"),
opSignalLevel=App.settingsManager.getValue("networkOperatorSignalLevel");

gprs.text="SIM "+opSignalLevel+"% "+opName;
}

function onLoad(){

refreshInfo(),

_isWaiting=!1;

}

function onCloseCleanup(){

null!==ritiriIn&&
ritiriIn.dispose(),


viewDati;






};;;

}
















































return win.onAnimationCompleted=function(){dataIn&&(!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmVerificaSimView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmVerificaSimView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};