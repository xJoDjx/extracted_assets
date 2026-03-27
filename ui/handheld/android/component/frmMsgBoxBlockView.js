









var App=require("/lib/setup").App;

exports.getCenterView=function(){var


win=Ti.UI.createView({
backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,
layout:"vertical"}),


viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();

win.add(viewDati);var




frmSettings=require("uiConfigs/android/handheld/frmMsgBoxBlockView_Settings").createSettingsManager(),

lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());
lblMessage.text=App.localeManager.i18n.getString("frmMsgBoxBlock.lblMessage"),

viewDati.add(lblMessage);







var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());
edtCodice.hintText=App.localeManager.i18n.getString("frmMsgBoxBlock.lblInfo"),
viewDati.add(edtCodice),

viewDati.addEventListener("click",function(e){
Titanium.UI.Android.hideSoftKeyboard(),
edtCodice.blur();
});var


escSettings=frmSettings.getEscSettings(),
entSettings=frmSettings.getEntSettings(),
buttonOneSettings=frmSettings.getButtonOneSettings(),
buttonThreeSettings=frmSettings.getButtonThreeSettings(),
buttonTwoSettings=frmSettings.getButtonTwoSettings(),



buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
null,null,null,null,null);


win.add(buttonView);var


_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),



App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmMsgBoxBlockView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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



_isWaiting=!1;

}

function onCloseCleanup(){

viewDati;






};;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmMsgBoxBlockView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmMsgBoxBlockView"},win.isDisposable=function(){return!1},setTimeout(function(){onLoad()},200),win;

};









