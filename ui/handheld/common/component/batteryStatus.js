

exports.getBatteryStatusView=function(){

















































function setBatteryValue(val){

if(!(-1>=val))



try{var
wd=84*batteryStatusViewSettings.getScaleFactor(),

new_wd=wd*val/100;

viewProgressBar.width=new_wd;

}catch(e){
Ti.API.info("########  SET BATTERY LEVEL EXCEPTION "+elevation.message);
}

}













function batteryEventListener(e){
Ti.API.info("########  BATTERY EVENT MONITORING"),
void 0!==e.level&&null!=e.level&&(

Ti.API.info("########  BATTERY EVENT MONITORING - LEVEL "+e.level),

labelBatteryValue.text=e.level+"%",

setBatteryValue(e.level));

}var localeManager=require("/libraries/localizationManager/internationalizationManager"),batteryStatusViewSettings=require("uiConfigs/android/handheld/batteryStatusView_Settings").createSettingsManager(),baseView=Ti.UI.createView({layout:"horizontal",height:Ti.UI.SIZE}),labelBattery=Ti.UI.createLabel(batteryStatusViewSettings.getLabelBatterySettings());labelBattery.text=localeManager.i18n.getString("batteryStatus.status"),baseView.add(labelBattery);var viewProgressContainer=Ti.UI.createView({left:3*batteryStatusViewSettings.getScaleFactor(),borderColor:"black",borderWidth:1,backgroundColor:"#CECFEF",height:15*batteryStatusViewSettings.getScaleFactor(),width:84*batteryStatusViewSettings.getScaleFactor()}),value=100,viewProgressBar=Ti.UI.createView({backgroundColor:"#000084",left:0,height:13*batteryStatusViewSettings.getScaleFactor(),width:84*batteryStatusViewSettings.getScaleFactor()*value/100});viewProgressContainer.add(viewProgressBar),baseView.add(viewProgressContainer);var labelBatteryValue=Ti.UI.createLabel(batteryStatusViewSettings.getLabelBatteryValueSettings());baseView.add(labelBatteryValue);;baseView.refresh=function(){Ti.API.info("########  BATTERY REFRESH VALUE "+Titanium.Platform.batteryLevel),-1<Titanium.Platform.batteryLevel&&(labelBatteryValue.text=Titanium.Platform.batteryLevel+"%",setBatteryValue(Titanium.Platform.batteryLevel))};;













return baseView.startMonitoring=function(){Ti.API.info("######## START BATTERY MONITORING"),Ti.Platform.addEventListener("battery",batteryEventListener)},baseView.stopMonitoring=function(){Ti.API.info("######## STOP BATTERY MONITORING"),Ti.Platform.removeEventListener("battery",batteryEventListener)},baseView;

};