









var App=require("/lib/setup").App;

exports.getCenterView=function(onEntCallback,parentWin){

























function onOk(){

Titanium.UI.Android.hideSoftKeyboard(),
txtTerminale.blur();

var id=txtTerminale.value;
id=id.replace(".",""),

App.isNumeric(id)?

0<id?(

App.settingsManager.setValue("iTerminale",id),

intentMgr.setTerminalId(id),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILETERMINALE,id.toString()),

Titanium.UI.Android.hideSoftKeyboard(),
txtTerminale.blur(),


!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),



"function"==typeof onEntCallback?
onEntCallback():

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)):



txtTerminale.value="":




txtTerminale.value="";



}var intentMgr=require("/gls_moduli/intentManager").createIntentManager(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmIdTerminaleView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmIdTerminale.label1"),viewDati.add(label1);var btnOk=Ti.UI.createButton(frmSettings.getOkSettings());btnOk.title=App.localeManager.i18n.getString("frmIdTerminale.ok"),viewDati.add(btnOk),

btnOk.addEventListener("click",onOk);
var txtTerminale=Ti.UI.createTextField(frmSettings.getTxtTerminaleSettings());
txtTerminale.value=App.settingsManager.getValue("iTerminale"),

txtTerminale.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var
keyboard=null,
keybMgr=require("ui/handheld/common/component/glsKeyboard");


keyboard=App.missing(parentWin)?new keybMgr("numbersonly",!0,null,!0,!0):

new keybMgr("numbersonly",!0,null,!0,!0,parentWin),


txtTerminale.addEventListener("touchstart",function(){

keyboard.isVisible()?





keyboard.close():(keyboard.setInputComponent(txtTerminale),keyboard.show());


}),

keyboard.setEnterCallback(onOk),


viewDati.add(txtTerminale),

viewDati.addEventListener("click",function(e){


keyboard.isVisible()&&
keyboard.close(),



Titanium.UI.Android.hideSoftKeyboard(),
txtTerminale.blur();
});var

escSettings=frmSettings.getEscSettings(),
entSettings=frmSettings.getEntSettings(),
buttonOneSettings=frmSettings.getButtonOneSettings(),
buttonThreeSettings=frmSettings.getButtonThreeSettings(),
buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,null,onOk,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmIdTerminaleView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmIdTerminaleView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmIdTerminaleView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};