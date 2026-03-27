exports.getMainInfoView=function(){




























function getIp(){
if("0.0.0.0"!=Titanium.Platform.address)
return Titanium.Platform.address;

var ipPhone=androidUtils.getCellularIpAddress();return(

""==ipPhone.trim()?


Titanium.Platform.address:ipPhone);



}var App=require("/lib/setup").App,androidUtils=require("ch.iconmedia.androidutils"),mainInfoViewSettings=require("uiConfigs/android/handheld/mainInfoView_Settings").createSettingsManager(),baseView=Ti.UI.createView({layout:"horizontal",height:Ti.UI.SIZE}),term=Ti.UI.createLabel(mainInfoViewSettings.getTermSettings()),str=App.settingsManager.getValue("iTerminale"),terminale=str,pad="000";term.text=" T "+pad.substring(0,pad.length-str.length)+str,baseView.add(term);var lblIPAddress=Ti.UI.createLabel(mainInfoViewSettings.getLblIPAddressNameSettings());lblIPAddress.text="IP: "+getIp(),baseView.add(lblIPAddress);;

















return baseView.refresh=function(){var str=App.settingsManager.getValue("iTerminale"),pad="000";term.text=" T "+pad.substring(0,pad.length-str.length)+str,pad="0000",lblIPAddress.text="IP: "+getIp()},baseView.refreshIP=function(){lblIPAddress.text="IP: "+getIp()},baseView;

};