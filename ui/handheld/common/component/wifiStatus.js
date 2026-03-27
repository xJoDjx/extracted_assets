exports.getWifiStatusView=function(){var

App=require("/lib/setup").App,

wifiStatusViewSettings=require("uiConfigs/android/handheld/wifiStatusView_Settings").createSettingsManager(),

baseView=Ti.UI.createView({
layout:"horizontal",
height:Ti.UI.SIZE}),


labelWifi=Ti.UI.createLabel(
wifiStatusViewSettings.getLabelWifiSettings());


labelWifi.text=App.localeManager.i18n.getString("wifiStatus.status"),

baseView.add(labelWifi);var

labelWifiName=Ti.UI.createLabel(
wifiStatusViewSettings.getLabelWifiNameSettings()),


val=75;

labelWifiName.text="UNKNOWN",

baseView.add(labelWifiName);var


viewProgressContainer=Ti.UI.createView({
left:1,
borderColor:"black",
borderWidth:1,
backgroundColor:"#CECFEF",
height:15*wifiStatusViewSettings.getScaleFactor(),
width:84*wifiStatusViewSettings.getScaleFactor()}),


viewProgressBar=Ti.UI.createView({
backgroundColor:"#000084",
left:1,
height:13*wifiStatusViewSettings.getScaleFactor(),
width:84*wifiStatusViewSettings.getScaleFactor()*val/100});


viewProgressContainer.add(viewProgressBar),

baseView.add(viewProgressContainer);

var labelwifiValue=Ti.UI.createLabel(
wifiStatusViewSettings.getLabelWifiValueSettings());






























return labelwifiValue.text="75%",baseView.add(labelwifiValue),baseView.setWifiValue=function(val){var wd=84*wifiStatusViewSettings.getScaleFactor(),new_wd=wd*val/100;viewProgressBar.width=new_wd},baseView.update=function(ssid,perc){labelWifiName.text=ssid,labelwifiValue.text=perc+"%";var wd=84*wifiStatusViewSettings.getScaleFactor(),new_wd=wd*perc/100;viewProgressBar.width=new_wd},baseView;

};