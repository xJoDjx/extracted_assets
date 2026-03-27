









var App=require("/lib/setup").App;

exports.getCenterView=function(){var

win=Ti.UI.createView({
backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor}),


_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard();var

headers=require("ui/handheld/common/component/headers"),

mainHeader=headers.createMainHeaderWithTitle(App.localeManager.i18n.getString("screen.glsweb.title"),App.UI.settingsManager.getHomePageConfig().title.color,App.UI.settingsManager.getHomePageConfig().title.font);

mainHeader.backgroundColor=App.UI.settingsManager.getHomePageConfig().topBar.backgroundColor;var

logoConfig=App.UI.settingsManager.getLogoConfig(),

logoContainer=Ti.UI.createView(logoConfig.logoContainer);

logoContainer.add(Ti.UI.createImageView({
image:logoConfig.appLogo.image})),


mainHeader.add(logoContainer),

win.add(mainHeader);

var viewContainer=Ti.UI.createView({
left:"0dp",
right:"0dp",
top:"60dp",
bottom:"0dp",
backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor});


win.add(viewContainer);

var pageView=null;


App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** gls web site page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

null==pageView,



_isWaiting=!1;

}

function onCloseCleanup(){

pageView&&(

pageView.clear(),
viewContainer.remove(pageView),
pageView=null);



};;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"GLSWEBSITE"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"glsBaseScreenView"},win.isDisposable=function(){return!1},setTimeout(function(){onLoad()},200),win;

};									