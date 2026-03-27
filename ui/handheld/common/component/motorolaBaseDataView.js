var App=require("/lib/setup").App;

exports.getMotorolaBaseDataView=function(){var

baseDataViewSettings=require("uiConfigs/android/handheld/motorolaBaseDataView_Settings").createSettingsManager(),

viewDati=Ti.UI.createView({
top:0,
left:0,
right:0,

height:baseDataViewSettings.getBaseDataViewSize().height,
backgroundColor:baseDataViewSettings.getBaseDataViewSettings().backgroundColor});



return viewDati;
};