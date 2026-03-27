exports.getAppVersionView=function(){var

appVersionViewSettings=require("uiConfigs/android/handheld/appVersionView_Settings").createSettingsManager(),


ver=Ti.UI.createLabel(
appVersionViewSettings.getAppVersionViewSettings());




return ver.text="V: "+Ti.App.version,ver;

};									