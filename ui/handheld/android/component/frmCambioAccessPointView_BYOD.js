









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
}var wificontroltimodule=require("ch.iconmedia.wificontroller"),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),GlsNetwork=require("/gls_moduli/network").createNetworkManager(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmCambioAccessPointView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmCambioAccessPoint.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmCambioAccessPoint.esc"),viewDati.add(label2);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmCambioAccessPoint.modcorrente"),viewDati.add(label3);var label4=Ti.UI.createLabel(frmSettings.getLabel4Settings());label4.text=App.localeManager.i18n.getString("frmCambioAccessPoint.modaccesspoint"),viewDati.add(label4);var lblModalita=Ti.UI.createLabel(frmSettings.getLblModalitaSettings());viewDati.add(lblModalita);var m_buttonClicked=!1,btnMod1=Ti.UI.createButton(frmSettings.getBtnMod1Settings());btnMod1.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod1"),btnMod1.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.SEDE_WPA);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.SEDE_WPA)}}),viewDati.add(btnMod1);var btnMod2=Ti.UI.createButton(frmSettings.getBtnMod2Settings());btnMod2.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod2"),btnMod2.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.CSM_WPA);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.CSM_WPA)}}),viewDati.add(btnMod2);var btnMod3=Ti.UI.createButton(frmSettings.getBtnMod3Settings());btnMod3.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod3"),btnMod3.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.GLS_WPA);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.GLS_WPA)}}),viewDati.add(btnMod3);var btnMod4=Ti.UI.createButton(frmSettings.getBtnMod4Settings());btnMod4.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod4"),btnMod4.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.SEDE_WEP);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.SEDE_WEP)}}),viewDati.add(btnMod4);var btnMod5=Ti.UI.createButton(frmSettings.getBtnMod5Settings());btnMod5.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod5"),btnMod5.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.CSM_WEP);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.CSM_WEP)}}),viewDati.add(btnMod5);var btnMod6=Ti.UI.createButton(frmSettings.getBtnMod6Settings());btnMod6.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod6"),btnMod6.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.GLS_WEP);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.GLS_WEP)}}),viewDati.add(btnMod6);var btnMod7=Ti.UI.createButton(frmSettings.getBtnMod7Settings());btnMod7.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod7"),btnMod7.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.GLS_TEST_WEP);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.GLS_TEST_WEP)}}),viewDati.add(btnMod7);var btnMod8=Ti.UI.createButton(frmSettings.getBtnMod8Settings());btnMod8.title=App.localeManager.i18n.getString("frmCambioAccessPoint.lblmod8"),btnMod8.addEventListener("click",function(){if(!_isWaiting&&!m_buttonClicked){m_buttonClicked=!0;var ssidName=GlsNetwork.GetWiFiSSIDByModalitaAccessPoint(App.glsGlobal.TagModoWiFi.CSM_PLUS_WPA);setRequestedWiFi(ssidName,App.glsGlobal.TagModoWiFi.CSM_PLUS_WPA)}}),viewDati.add(btnMod8);var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmCambioAccessPointView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{



function setRequestedWiFi(ssidName,TagModoWiFi){

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMODOWIFI,TagModoWiFi),

actWin.openAsModal(function(){

switch(TagModoWiFi){
case App.glsGlobal.TagModoWiFi.SEDE_WPA:

wificontroltimodule.wifi_create_gls_wpa_apwsymbol3090_api();
break;
case App.glsGlobal.TagModoWiFi.CSM_WPA:

wificontroltimodule.wifi_create_gls_wpa_apwsymbol3090cs_api();
break;
case App.glsGlobal.TagModoWiFi.GLS_WPA:

wificontroltimodule.wifi_create_gls_wpa_apwsymbol3090it_api();
break;
case App.glsGlobal.TagModoWiFi.SEDE_WEP:

wificontroltimodule.wifi_create_gls_wep_apwsymbol3090itW_api();
break;
case App.glsGlobal.TagModoWiFi.CSM_WEP:

wificontroltimodule.wifi_create_gls_wep_apwsymbol3090itWCSM_api();
break;
case App.glsGlobal.TagModoWiFi.GLS_WEP:

wificontroltimodule.wifi_create_gls_wep_apwsymbol3090itWGLS_api();
break;
case App.glsGlobal.TagModoWiFi.GLS_TEST_WEP:

wificontroltimodule.wifi_create_gls_wep_apwsymbol3090itWTEST_api();
break;
case App.glsGlobal.TagModoWiFi.CSM_PLUS_WPA:

wificontroltimodule.wifi_create_gls_wpa_apwsymbol3090csplus_api();
break;
default:}





setTimeout(function(){

var connectedSSID=wificontroltimodule.get_connected_ssid();

connectedSSID=connectedSSID.replace("\"",""),
connectedSSID=connectedSSID.replace("\"",""),

actWin.hide(),
actWin.closeAsModal(),

connectedSSID!==ssidName||"0.0.0.0"==Ti.Platform.address?

App.UI.notification.showMessage(win,"La connessione alla rete WiFi richiesta non \xE8 avvenuta, verificare che sia disponibile.",function(){










return App.settingsManager.setValue("ModoWifi",TagModoWiFi),Ti.App.Properties.setObject("ModoWifi",TagModoWiFi),lblModalita.text=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(App.settingsManager.getValue("ModoWifi")),Ti.API.info("#########   CambioAccessPoint "+lblModalita.text),void(m_buttonClicked=!1);
}):



App.UI.notification.showMessage(win,"Connessione avvenuta con successo.",function(){





if(App.settingsManager.setValue("ModoWifi",TagModoWiFi),Ti.App.Properties.setObject("ModoWifi",TagModoWiFi),!0===App.iniSharingEnabled){var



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





return lblModalita.text=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(App.settingsManager.getValue("ModoWifi")),void(m_buttonClicked=!1);
});



},4e4);

});

}

function onLoad(){

intentMgr.getConnectionStats(function(info){

lblModalita.text=GlsNetwork.GetWiFiLabelByModalitaAccessPoint(Ti.App.Properties.getObject("ModoWifi"));


}),

_isWaiting=!1;

}

function onCloseCleanup(){

viewDati;



}var actWin=null;;;;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmCambioAccessPointView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmCambioAccessPointView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};









