var









App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){







































































































function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


0<edtCodice.value.trim().length){

var code=edtCodice.value;

if(1<code.length){








if(b_barcodeReadEnabled=!1,m_buttonClicked=!0,16===code.length&&(code+="  "),code.length>=glsGlobal.LENGTH_BARCODE_2D){


var GlsInfo2DBarcode=require("/gls_moduli/GlsInfo2DBarcode").createGlsInfo2DBarcode();
code=GlsInfo2DBarcode.IsGls2D(code);
}

var msg=modGabbie.checkSegnacolloGls(code);
""==msg?











modGabbie.IdentificaLineaFromSegnacollo(code.toUpperCase(),function(e){



if(!1===e.result)












return""!=e.message&&App.UI.notification.showMessage(win,e.message,function(){}),edtCodice.value="",m_buttonClicked=!1,void(b_barcodeReadEnabled=!0);




""!=App.settingsManager.getValue("PrecedenteLineaLavoro")&&(App.settingsManager.getValue("PrecedenteLineaLavoro")!=App.settingsManager.getValue("LineaLavoro")||App.settingsManager.getValue("TipoLineaLavoro")!=App.settingsManager.getValue("PrecedenteTipoLineaLavoro"))?

App.settingsManager.setValue("StatoAutomaSedi",App.glsGlobal.AutomaGabbieState.SHOW_INFO_STOP_LINEA):


App.settingsManager.setValue("StatoAutomaSedi",App.glsGlobal.AutomaGabbieState.SHOW_INFO_START_LINEA);var



pageWindow=App.createBaseControllerWindow(),

pageController=App.createController("ui/handheld/android/controller/frmGestioneGabbieSediScreenWindow",pageWindow,{
params:{
modeType:"letturaSegnacolloSedi"}});



App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1;





}):App.UI.notification.showMessage(win,msg,function(){return edtCodice.value="",m_buttonClicked=!1,void(b_barcodeReadEnabled=!0)});



}

}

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
Titanium.API.info("#################################   in frmLetturaSegnaColloSediView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(value),

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),
entCallback(),

"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"close",
message:"",
count:1});




},function(){
Titanium.API.info("#################################   in frmLetturaSegnaColloSediView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmLetturaSegnaColloSediView_BYOD e barcodeFailureCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
});


}catch(exception){

m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

}}

}

function escCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

b_barcodeReadEnabled=!1,




!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),


m_buttonClicked=!1);

}var GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),modGabbie=require("/gls_moduli/modGabbie").createModGabbieManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,m_buttonClicked=!1,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaSegnacolloSediView_Settings_BYOD").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaSegnacolloSedi.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaSegnacolloSedi.esc");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaSegnacolloSedi.label3"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.editable=!1,edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():keyboard.setInputComponent(edtCodice)}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(function(){App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),entCallback()});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();;

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,entCallback,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaSegnaColloSediView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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
b_barcodeReadEnabled=!0,

battery&&(

battery.startMonitoring(),

battery.refresh()),



intervalID=setInterval(function(){
refresh();
},6e4);

}

function onCloseCleanup(){

clearInterval(intervalID),

battery&&
battery.stopMonitoring();


}

function refresh(){

try{

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(exception){

}

}var intervalID=-1;;;

}
















































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaSegnaColloSediView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaSegnaColloSediView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};