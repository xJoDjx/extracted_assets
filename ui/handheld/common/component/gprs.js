var App=require("/lib/setup").App;

exports.getGprsView=function(){var

gprsViewSettings=require("uiConfigs/android/handheld/gprsView_Settings").createSettingsManager(),

gprs=Ti.UI.createLabel(
gprsViewSettings.getGprsViewSettings());




return gprs.text="SIM NSIM",gprs;
};