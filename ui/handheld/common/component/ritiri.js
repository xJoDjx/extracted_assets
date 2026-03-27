var App=require("/lib/setup").App;

exports.getRitiriView=function(ritiriStatus){


















































function onRitiriCheck(){



!0===App.settingsManager.getValue("bShowRicezioneRitiri")?(
ritiriIn.text="Rit: New",
ritiriIn.color="white",
ritiriIn.backgroundColor="red",


App.playSound("600_1000.wav")):




!0===App.settingsManager.getValue("bShowPresenzaRitiri")?(
ritiriIn.text="Rit: Si",
ritiriIn.color="white",
ritiriIn.backgroundColor="#008100"):(

ritiriIn.text="Rit: No",
ritiriIn.color="white",
ritiriIn.backgroundColor="black");



}var sound_interval=3e3,ritiriViewSettings=require("uiConfigs/android/handheld/ritiriView_Settings").createSettingsManager(),ritiriIn=Ti.UI.createLabel(ritiriViewSettings.getRitiriViewSettings());!0===ritiriStatus?(ritiriIn.text=App.localeManager.i18n.getString("ritiri.datisi"),ritiriIn.backgroundColor=ritiriViewSettings.getRitiriYesSettings().backgroundColor):(ritiriIn.text=App.localeManager.i18n.getString("ritiri.datino"),ritiriIn.backgroundColor=ritiriViewSettings.getRitiriNoSettings().backgroundColor),ritiriIn.setRitiriNo=function(){ritiriIn.text=App.localeManager.i18n.getString("ritiri.datino"),ritiriIn.backgroundColor=ritiriViewSettings.getRitiriNoSettings().backgroundColor},ritiriIn.setRitiriYes=function(){ritiriIn.text=App.localeManager.i18n.getString("ritiri.datisi"),ritiriIn.backgroundColor=ritiriViewSettings.getRitiriYesSettings().backgroundColor},!0===App.settingsManager.getValue("bShowRicezioneRitiri")?(ritiriIn.text="Rit: New",ritiriIn.color="white",ritiriIn.backgroundColor="red",App.playSound("600_1000.wav")):!0===App.settingsManager.getValue("bShowPresenzaRitiri")?(ritiriIn.text="Rit: Si",ritiriIn.color="white",ritiriIn.backgroundColor="#008100"):(ritiriIn.text="Rit: No",ritiriIn.color="white",ritiriIn.backgroundColor="black");;

var intervalID=-1;

































return ritiriIn.startCheckInterval=function(){intervalID=setInterval(onRitiriCheck,3000)},ritiriIn.refresh=function(){onRitiriCheck()},ritiriIn.dispose=function(){-1!==intervalID&&(clearInterval(intervalID),intervalID=-1)},ritiriIn;
};