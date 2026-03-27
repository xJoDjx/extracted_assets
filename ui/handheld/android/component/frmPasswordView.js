









var App=require("/lib/setup").App;

exports.getCenterView=function(onEscCallBack,onEntCallback,parentWin){





































































function escCallback(){

App.settingsManager.setValue("bChkPassword",!1),
App.settingsManager.setValue("bShowProteggi",!1),


App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),



onEscCallBack&&
onEscCallBack();

}

function entCallback(){



















return App.settingsManager.setValue("sPasswordParametri",txtEdit.value),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_PARAMETRI,txtEdit.value),App.missing(keyboard)||(keyboard.isVisible()&&keyboard.close(),keyboard.dispose(),keyboard=null),void(onEntCallback&&onEntCallback());

}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmPasswordView_Settings").createSettingsManager(),lblCaption=Ti.UI.createLabel(frmSettings.getLblCaptionSettings());lblCaption.text=App.localeManager.i18n.getString("frmPassword.lblCaption"),viewDati.add(lblCaption);var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmPassword.lblInfo"),viewDati.add(lblInfo);var txtEdit=Ti.UI.createTextField(frmSettings.getTxtEditSettings());txtEdit.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=App.missing(parentWin)?new keybMgr("numbersonly",!0,null,!0,!0):new keybMgr("numbersonly",!0,null,!0,!0,parentWin),txtEdit.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(txtEdit),keyboard.show())}),viewDati.add(txtEdit),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),txtEdit.blur()});var escSettings={},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();


keyboard.setEnterCallback(entCallback);

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmPasswordView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmPasswordView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmPasswordView"},win.isDisposable=function(){return!1},setTimeout(function(){onLoad()},200),win;

};