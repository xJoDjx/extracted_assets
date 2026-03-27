









var App=require("/lib/setup").App;

exports.getCenterView=function(){var


win=Ti.UI.createView({
backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,
layout:"vertical"}),


viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();

win.add(viewDati);




var lblMessage=Ti.UI.createLabel({
top:10,
right:10,
left:10,
color:"black",
font:{
fontSize:28,
fontFamily:"Arial"},

textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
text:App.localeManager.i18n.getString("frmUpdateProgramma.lblMessage")});


viewDati.add(lblMessage);var
noSettings={visible:!1},

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(noSettings,noSettings,noSettings,noSettings,noSettings,
null,null,null,null,null);

win.add(buttonView);var


_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),



App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmUpdateProgrammaView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmUpdateProgrammaView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmUpdateProgrammaView"},win.isDisposable=function(){return!1},setTimeout(function(){onLoad()},200),win;

};