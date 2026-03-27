var









App=require("/lib/setup").App,
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
soundManager=require("libraries/soundManager/soundManager").createSoundManager(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();

exports.getCenterView=function(){var _StringfromCharCode=


























































































































String.fromCharCode;function goNext(){App.settingsManager.setValue("sTipoLettura","W");var pageWindowTwo=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaIdColloInMagScreenWindow",pageWindowTwo,{params:{modeType:"letturemagazzino"}});App.UI.navController.open(pageWindowTwo,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1}function onOk(){m_buttonClicked=!0;var id=txtAutista.value;id=id.replace(".",""),App.isNumeric(id)?0<id&&1e4>id?(App.settingsManager.setValue("iAutistaxIdCollo",id),Titanium.UI.Android.hideSoftKeyboard(),txtAutista.blur(),openDecoder(!1),!App.missing(keyboard)&&(keyboard.isVisible()&&keyboard.close(),keyboard.dispose(),keyboard=null),goNext()):txtAutista.value="":txtAutista.value="",txtAutista.fireEvent("change"),m_buttonClicked=!1}function barcodeReadSuccessCallback(e){if(Titanium.API.info("#################################   in frmIdAutistaxIdCollo e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),GlsGeneral.WriteLog("OK - LetturaIdAutistaxIdCollo, lettura barcode "+e.barcodeData),!!b_barcodeReadEnabled){b_barcodeReadEnabled=!1;try{soundManager.play_decode(),Titanium.Media.vibrate()}catch(exception){Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE")}txtAutista.value=GlsGeneral.FormatCodice(e.barcodeData)+_StringfromCharCode(13),
txtAutista.fireEvent("change")}

}

function buttonTwoCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


!1!=b_barcodeReadEnabled){


m_buttonClicked=!0,

b_barcodeReadEnabled=!1;

try{

setTimeout(function(){

m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

},3e3);var


numb=0,
barcodeModule="ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD";

require("ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD").showBarcodeReader(0,
function(value,responseCallback){
GlsGeneral.WriteLog("OK - IdAutistaxIdCollo, lettura barcode "+value),
Titanium.API.info("#################################   in frmIdAutistaxIdColloView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

txtAutista.value=GlsGeneral.FormatCodice(value)+_StringfromCharCode(13),
txtAutista.fireEvent("change"),

"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"close",
message:"",
count:1});




},function(){
Titanium.API.info("#################################   in frmIdAutistaxIdColloView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmIdAutistaxIdColloView_BYOD e barcodeFailureCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
});

}catch(exception){

m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

}}
}




function openDecoder(bEnable){


b_barcodeReadEnabled=!0==bEnable;




}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),b_barcodeReadEnabled=!1,viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmIdAutistaxIdColloView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmIdAutistaxIdCollo.label1"),viewDati.add(label1);var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();label1.top+=5,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}var btnOk=Ti.UI.createButton(frmSettings.getOkSettings());btnOk.title=App.localeManager.i18n.getString("frmIdAutistaxIdCollo.ok"),viewDati.add(btnOk);var actWin=null;;var m_buttonClicked=!1;


btnOk.addEventListener("click",onOk);

var txtAutista=Ti.UI.createTextField(frmSettings.getTxtAutistaSettings());
txtAutista.value=GlsUtil.RiempiZeroSx(App.settingsManager.getValue("iAutistaxIdCollo"),4),
txtAutista.fireEvent("change"),
txtAutista.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var
keyboard=null,
keybMgr=require("ui/handheld/common/component/glsKeyboard");
keyboard=new keybMgr("numbersonly",!0,null,!0,!0),

txtAutista.addEventListener("touchstart",function(){

keyboard.isVisible()?





keyboard.close():(keyboard.setInputComponent(txtAutista),keyboard.show());


}),

keyboard.setEnterCallback(onOk),

txtAutista.addEventListener("change",function(e){

_isWaiting||


m_buttonClicked||


GlsUtil.Right(txtAutista.value.trim(),1)==_StringfromCharCode(13)&&

1<txtAutista.value.trim().length&&(
m_buttonClicked=!0,
txtAutista.value=GlsUtil.Mid(txtAutista.value.trim(),1,txtAutista.value.trim().length-1),
txtAutista.fireEvent("change"),
onOk(),

m_buttonClicked=!1);



}),

viewDati.add(txtAutista),

viewDati.addEventListener("click",function(e){

keyboard.isVisible()&&
keyboard.close(),


Titanium.UI.Android.hideSoftKeyboard(),
txtAutista.blur();
});var

escSettings=frmSettings.getEscSettings(),
entSettings=frmSettings.getEntSettings(),
buttonOneSettings=frmSettings.getButtonOneSettings(),
buttonThreeSettings=frmSettings.getButtonThreeSettings(),
buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,
buttonThreeSettings,null,onOk,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmIdAutistaxIdColloView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

_isWaiting=!1,

openDecoder(!0);

}

function onCloseCleanup(){

};;

}












































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmIdAutistaxIdColloView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmIdAutistaxIdColloView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};