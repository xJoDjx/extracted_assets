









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
}var androidUtils=require("ch.iconmedia.androidutils"),objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),netInfos=androidUtils.getNetworkInfo(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmNetInfoView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmNetInfo.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmNetInfo.label2"),viewDati.add(label2);var label5=Ti.UI.createLabel(frmSettings.getLabel5Settings());label5.text=App.localeManager.i18n.getString("frmNetInfo.label5"),viewDati.add(label5);var label4=Ti.UI.createLabel(frmSettings.getLabel4Settings());label4.text=App.localeManager.i18n.getString("frmNetInfo.label4"),viewDati.add(label4);var label9=Ti.UI.createLabel(frmSettings.getLabel9Settings());label9.text=App.localeManager.i18n.getString("frmNetInfo.label9"),viewDati.add(label9);var label7=Ti.UI.createLabel(frmSettings.getLabel7Settings());label7.text=App.localeManager.i18n.getString("frmNetInfo.label7"),viewDati.add(label7);var label11=Ti.UI.createLabel(frmSettings.getLabel11Settings());label11.text=App.localeManager.i18n.getString("frmNetInfo.label11"),viewDati.add(label11);var label13=Ti.UI.createLabel(frmSettings.getLabel13Settings());label13.text=App.localeManager.i18n.getString("frmNetInfo.label13"),viewDati.add(label13);var label6=Ti.UI.createLabel(frmSettings.getLabel6Settings());label6.text=App.localeManager.i18n.getString("frmNetInfo.label6"),viewDati.add(label6);var label99=Ti.UI.createLabel(frmSettings.getLabel99Settings());label99.text=App.localeManager.i18n.getString("frmNetInfo.label99"),viewDati.add(label99);var label10=Ti.UI.createLabel(frmSettings.getLabel10Settings());label10.text=App.localeManager.i18n.getString("frmNetInfo.label10"),viewDati.add(label10);var label12=Ti.UI.createLabel(frmSettings.getLabel12Settings());label12.text=App.localeManager.i18n.getString("frmNetInfo.label12"),viewDati.add(label12);var lblIndirizzoIP=Ti.UI.createLabel(frmSettings.getlblIndirizzoIPSettings());lblIndirizzoIP.text="0.0.0.0"==Titanium.Platform.address?androidUtils.getCellularIpAddress():Titanium.Platform.address,viewDati.add(lblIndirizzoIP);var lblSubNetMask=Ti.UI.createLabel(frmSettings.getlblSubnetMaskSettings());lblSubNetMask.text=netInfos.IPMASK,viewDati.add(lblSubNetMask);var lblMacAddress=Ti.UI.createLabel(frmSettings.getlblMacAddressSettings());lblMacAddress.text=objDeviceInfo.getMacAddress(),viewDati.add(lblMacAddress);var lblGateway=Ti.UI.createLabel(frmSettings.getlblGatewaySettings());lblGateway.text=netInfos.IPGATEWAY,viewDati.add(lblGateway);var lblDhcpServer=Ti.UI.createLabel(frmSettings.getlblDhcpServerSettings());lblDhcpServer.text=netInfos.IPDHCP,viewDati.add(lblDhcpServer);var lblLeaseObtained=Ti.UI.createLabel(frmSettings.getlblLeaseObtainedSettings());lblLeaseObtained.text="-",viewDati.add(lblLeaseObtained);var lblLeaseExpires=Ti.UI.createLabel(frmSettings.getlblLeaseExpiresSettings());lblLeaseExpires.text="-",viewDati.add(lblLeaseExpires);var lblLeaseDuration=Ti.UI.createLabel(frmSettings.getlblLeaseDurationSettings());lblLeaseDuration.text=netInfos.LEASEDURATION,viewDati.add(lblLeaseDuration);var lblPrimaryWinsServer=Ti.UI.createLabel(frmSettings.getlblPrimaryWinsServerSettings());lblPrimaryWinsServer.text=netInfos.DNS1,viewDati.add(lblPrimaryWinsServer);var lblSecondaryWinsServer=Ti.UI.createLabel(frmSettings.getlblSecondaryWinsServerSettings());lblSecondaryWinsServer.text=netInfos.DNS2,viewDati.add(lblSecondaryWinsServer);var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,null,null,null,null);

win.add(buttonView);var


_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),



App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmNetInfoView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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












































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmNetInfoView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmNetInfoView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};