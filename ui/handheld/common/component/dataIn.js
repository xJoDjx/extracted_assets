var App=require("/lib/setup").App;

exports.getDataInView=function(datain){var

dataInViewSettings=require("uiConfigs/android/handheld/dataInView_Settings").createSettingsManager(),

dataIn=Ti.UI.createLabel(dataInViewSettings.getDataInViewSettings());



























return!0===datain?(dataIn.text=App.localeManager.i18n.getString("datiIn.datisi"),dataIn.backgroundColor=dataInViewSettings.getDataInYesSettings().backgroundColor):(dataIn.text=App.localeManager.i18n.getString("datiIn.datino"),dataIn.backgroundColor=dataInViewSettings.getDataInNoSettings().backgroundColor),dataIn.setDataInNo=function(){dataIn.text=App.localeManager.i18n.getString("datiIn.datino"),dataIn.backgroundColor=dataInViewSettings.getDataInNoSettings().backgroundColor},dataIn.setDataInYes=function(){dataIn.text=App.localeManager.i18n.getString("datiIn.datisi"),dataIn.backgroundColor=dataInViewSettings.getDataInYesSettings().backgroundColor},!0==App.settingsManager.getValue("bDataOn")?(dataIn.text=App.localeManager.i18n.getString("datiIn.datisi"),dataIn.backgroundColor=dataInViewSettings.getDataInYesSettings().backgroundColor):(dataIn.text=App.localeManager.i18n.getString("datiIn.datino"),dataIn.backgroundColor=dataInViewSettings.getDataInNoSettings().backgroundColor),dataIn;
};