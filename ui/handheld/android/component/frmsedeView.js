var









App=require("/lib/setup").App,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();

exports.getCenterView=function(onEntCallback,parentWin){























function onOk(){

var id=txtSede.value;



if(id=id.trim(),2!=id.length)

return void(txtSede.value="");


if(App.isNumeric(id[0]))

return void(txtSede.value="");


var letterNumber=/^[0-9a-zA-Z]+$/;

if(id.match(letterNumber));else




return void(txtSede.value="");



var GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService();return(
checkSede=GlsWS.ws_checkSede(id),

0==checkSede||2==checkSede?void

App.UI.notification.showMessage(win,"Errore durante verifica dati per sede "+id+"\r\nDispositivo non in rete.",function(){

Ti.API.info("#### frmSede - PALMARE SMART - Errore durante ricevimento dati collegamento per sede "+id),

txtSede.value="";

}):void(




id=id.toUpperCase(),

App.settingsManager.setValue("sSede",id),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,id),


GlsGeneral.WriteLog("### CAMBIO SEDE PARAMETRI - CANCELLO LE TABELLE"),
GlsGeneral.DeleteTabelle(),




App.network.ImpostaAPN(),


!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


Titanium.UI.Android.hideSoftKeyboard(),
txtSede.blur(),

"function"==typeof onEntCallback?
onEntCallback():

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)));


}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmSedeView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmSede.label1"),viewDati.add(label1);var btnOk=Ti.UI.createButton(frmSettings.getOkSettings());btnOk.title=App.localeManager.i18n.getString("frmSede.ok"),viewDati.add(btnOk),


btnOk.addEventListener("click",onOk);

var txtSede=Ti.UI.createTextField(frmSettings.getTxtSedeSettings());

txtSede.value=App.settingsManager.getValue("sSede"),
txtSede.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var

keyboard=null,

keybMgr=require("ui/handheld/common/component/glsKeyboard");


keyboard=App.missing(parentWin)?new keybMgr("alphanumber",!0,null,!0,!0):

new keybMgr("alphanumber",!0,null,!0,!0,parentWin),



keyboard.setEnterCallback(onOk),

txtSede.addEventListener("touchstart",function(){

keyboard.isVisible()?




keyboard.close():(keyboard.setInputComponent(txtSede),keyboard.show());


}),

viewDati.add(txtSede),

viewDati.addEventListener("click",function(e){

keyboard.isVisible()&&
keyboard.close(),



Titanium.UI.Android.hideSoftKeyboard(),
txtSede.blur();
});var

escSettings=frmSettings.getEscSettings(),
entSettings=frmSettings.getEntSettings(),
buttonOneSettings=frmSettings.getButtonOneSettings(),
buttonThreeSettings=frmSettings.getButtonThreeSettings(),
buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,
buttonThreeSettings,null,onOk,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmsedeView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmsedeView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmsedeView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};									