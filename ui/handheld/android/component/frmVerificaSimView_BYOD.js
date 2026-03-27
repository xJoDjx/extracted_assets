









var App=require("/lib/setup").App;

exports.getCenterView=function(){




























































function escCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE));
}

function entCallback(){

if(!_isWaiting&&!


m_buttonClicked){


m_buttonClicked=!0;

var threadActivity=App.settingsManager.getValue("ThreadActivity");

if(!0===threadActivity)






return void App.UI.notification.showMessage(win,"E' in corso la trasmissione automatica dei dati. Riprovare piu tardi.",function(){return lblInfo.text="Ent - Verifica      Esc - Uscita",void(m_buttonClicked=!1)});



Ti.App.Properties.setString("verificaSIM","on"),

GlsGeneral.WriteLog("OK - Inizio Verifica SIM - MAGAZZINO BOX."),

App.settingsManager.setValue("MasterActivity",!0),

soundManager.play_600_1000(),
lblInfo.text="";



var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();





if(GlsGeneral.WriteLog("OK - Avvio verifica, attendere prego..."),lblMessage.text="Avvio verifica, attendere prego...",Ti.App.Properties.hasProperty("SmartdriverBox")){




GlsGeneral.WriteLog("OK - Disattivazione Wi-Fi, attendere prego..."),
lblMessage.text="Disattivazione Wi-Fi, attendere prego...";

var wificontroltimodule=require("ch.iconmedia.wificontroller");
wificontroltimodule.wifi_off_api(),

setTimeout(function(){

GlsGeneral.WriteLog("OK - Attivazione connessione Gprs/Umts."),
lblMessage.text="Attivazione connessione Gprs/Umts, attendere prego...",

GlsGeneral.WriteLog("########################   IP WIFI  "+Titanium.Platform.address);

var simIp=androidUtils.getCellularIpAddress();

GlsGeneral.WriteLog("########################   connessione attiva con IP mobile "+simIp),

setTimeout(function(){

GlsGeneral.WriteLog("OK - Verifica connessione Gls WebService attendere prego...."),

wsCaller.ws_pda_ping_async(function(info){


try{

if(null!=info&&null!=info&&""!==info&&

""!==info[0]){

var result=JSON.parse(info[0]);

if(!0==result.ws_Pda_PingResult)































return GlsGeneral.WriteLog("OK - ws_pda_ping_async"),Ti.App.Properties.setInt("semaforo",1),GlsGeneral.WriteLog("OK - Attivazione Wi-Fi, attendere prego..."),lblMessage.text="Attivazione Wi-Fi, attendere prego...",wificontroltimodule.wifi_on_api(),lblInfo.text="Ent - Verifica      Esc - Uscita",lblMessage.text="",GlsGeneral.WriteLog("OK - Fine Verifica SIM."),void(objDeviceInfo.IsLowConnectionSIM()?App.UI.notification.showMessage(win,"Connessione Gprs/Umts bassa! Potrebbero esserci dei rallentamenti.",function(){return App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM")}):App.UI.notification.showMessage(win,"Connessione Gprs/Umts avvenuta con successo.",function(){return App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM")}));

}


}catch(exc){
GlsGeneral.WriteLog("###########################    EXCEPTION IN ws_pda_ping_async - "+exc.message);
}


GlsGeneral.WriteLog("NOT OK - ws_pda_ping_async"),
Ti.App.Properties.setInt("semaforo",0),

GlsGeneral.WriteLog("NOT OK - APN non valido o copertura rete mobile non disponibile"),

GlsGeneral.WriteLog("OK - Attivazione Wi-Fi, attendere prego..."),
lblMessage.text="Attivazione Wi-Fi, attendere prego...",

wificontroltimodule.wifi_on_api(),

lblInfo.text="Ent - Verifica      Esc - Uscita",
lblMessage.text="",
GlsGeneral.WriteLog("OK - Fine Verifica SIM."),

App.UI.notification.showMessage(win,"Connessione Gprs/Umts non avvenuta. Potrebbero esserci anche problemi di comunicazione con i webservice",function(){



return App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM");
});

});

},3e3);

},3e3);



}else if(Ti.App.Properties.hasProperty("smartdriver_easy"))

setTimeout(function(){

wsCaller.ws_smartdriverEasy_ControlloStato(
function(result){

Ti.App.Properties.setInt("semaforo",1),

"0"===result?

App.UI.notification.showMessage(win,"Lo smartphone non \xE8 abilitato, contattare il responsabile di sede.",function(){
Ti.Android.currentActivity.finish();

}):

"2"===result?

App.UI.notification.showMessage(win,"Lo smartphone \xE8 sospeso, contattare il responsabile di sede.",function(){
Ti.Android.currentActivity.finish();

}):




App.UI.notification.showMessage(win,"Connessione avvenuta con successo.",function(){








return lblInfo.text="Ent - Verifica      Esc - Uscita",lblMessage.text="",App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,void Ti.App.Properties.removeProperty("verificaSIM");
});



},function(result){


App.UI.notification.showMessage(win,"Connessione fallita, verificare lo stato della connessione internet.",function(){













return lblInfo.text="Ent - Verifica      Esc - Uscita",lblMessage.text="",GlsGeneral.WriteLog("NOT OK - Copertura rete mobile non disponibile."),GlsGeneral.WriteLog("OK - Fine Verifica SIM."),App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,Ti.App.Properties.removeProperty("verificaSIM"),void Ti.App.Properties.setInt("semaforo",0);
});
});


},3e3);else





















































































return void wsCaller.ws_pda_controlloStatoAttivazione(Ti.App.Properties.getString("activation_code",""),function(result){Ti.App.Properties.setInt("semaforo",1),App.UI.notification.showMessage(win,"Connessione avvenuta con successo.",function(){if(lblInfo.text="Ent - Verifica      Esc - Uscita",lblMessage.text="",App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,Ti.App.Properties.removeProperty("verificaSIM"),"9999"==result)Ti.API.info("########################### SIM non autorizzata ###########################"),Ti.App.fireEvent("app:simnotvalid");else if("1000"==result){var d=new Date,n=d.getTime();Ti.App.Properties.setInt("device_timestamp",n),Ti.API.info("########################### codice di attivazione valido: "+Ti.App.Properties.getString("activation_code","")+" a ms "+n)}else Ti.API.info("########################### codice di attivazione NON VALIDO: "+Ti.App.Properties.getString("activation_code","")),Ti.App.fireEvent("app:notvalid")})},function(){App.UI.notification.showMessage(win,"Connessione fallita, verificare lo stato della connessione internet.",function(){lblInfo.text="Ent - Verifica      Esc - Uscita",lblMessage.text="",GlsGeneral.WriteLog("NOT OK - Copertura rete mobile non disponibile."),GlsGeneral.WriteLog("OK - Fine Verifica SIM."),App.settingsManager.setValue("MasterActivity",!1),m_buttonClicked=!1,Ti.App.Properties.removeProperty("verificaSIM");var d=new Date,n=d.getTime(),old_value=Ti.App.Properties.getInt("device_timestamp",0);return 600000<old_value-n?(Ti.API.info("########################### data modificata - codice di attivazione NON VALIDO: "+Ti.App.Properties.getString("activation_code","")),Ti.App.fireEvent("app:notvalid")):Ti.App.Properties.setInt("device_timestamp",n),void Ti.App.Properties.setInt("semaforo",0)})})}





}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),objFtp=require("/gls_moduli/ftp").createFtpManager(12e4),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),androidUtils=require("ch.iconmedia.androidutils"),objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,viewDati.add(ritiriIn);var sem=require("ui/handheld/common/component/semaphore").getSemaphoreView();sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem);var frmSettings=require("uiConfigs/android/handheld/frmVerificaSimView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmVerificaSim.label1"),viewDati.add(label1);var lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());viewDati.add(lblMessage);var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmVerificaSim.lblInfo"),viewDati.add(lblInfo);var escSettings={},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmVerificaSimView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

}

function onLoad(){

refreshInfo(),

_isWaiting=!1;

}

function onCloseCleanup(){

null!==ritiriIn&&
ritiriIn.dispose(),


!0===App.byod_release&&(
sem.stop(),
sem=null);


};;;

}
















































return win.onAnimationCompleted=function(){dataIn&&(!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmVerificaSimView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmVerificaSimView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};