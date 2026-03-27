var









App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){





































































































function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


0<edtCodice.value.trim().length){

var code=GlsGeneral.FormatCodice(edtCodice.value);

if(1<code.length){


if(code=GlsGeneral.CheckCodiceIdCollo(code),""===code)





return App.UI.notification.showMessage(win,"Id Collo non valido.",function(){}),void(edtCodice.value="");


m_buttonClicked=!0,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

LetturaBarcode(code,function(e){

!0===e&&
soundManager.play_600_1000(),


m_buttonClicked=!1,

edtCodice.value="";


});

}

}

}


function LetturaBarcode(sCodice,onCompletedCallback){var

sCodiceAutista="",
sStartLinea="",
sDataOra="";



if(""==sCodice.trim())





return void("function"==typeof onCompletedCallback&&onCompletedCallback(!1));



var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI);
var ret_fdati=fDati.DbTextFind(App.settingsManager.getValue("sTipoLettura")+sCodice,1);


if(fDati.DbTextClose(),0<ret_fdati)


App.UI.notification.showMessage(win,"Id Collo "+sCodice+" g\xE0 letto.",function(){


}),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);else



{
sStartLinea="***",
sCodiceAutista=lblCodiceAutista.text;


var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
GlsGeneral.AppendiRecord(App.settingsManager.getValue("sTipoLettura")+sCodice+sCodiceAutista+sStartLinea+sDataOra),

lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

refresh(),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


}



}









function buttonTwoCallback(){
if(!_isWaiting&&!


m_buttonClicked&&


!1!==b_barcodeReadEnabled){


m_buttonClicked=!0,

b_barcodeReadEnabled=!1;

try{

setTimeout(function(){

m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

},3e3);var

numb=App.settingsManager.getValue("lNumRecords"),
barcodeModule="ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD";

require("ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD").showBarcodeReader(numb,
function(value,responseCallback){
Titanium.API.info("#################################   in frmLetturaIdColloInMagView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(value);
var code=edtCodice.value;

if(1<=code.length){



if(code=GlsGeneral.CheckCodiceIdCollo(code),""===code)

















return App.UI.notification.showMessage(win,"Id Collo non valido.",function(){b_barcodeReadEnabled=!0,m_buttonClicked=!1}),edtCodice.value="",numb=App.settingsManager.getValue("lNumRecords"),void("function"==typeof responseCallback&&responseCallback({status:!0,action:"open",message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",count:numb}));


b_barcodeReadEnabled=!1,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

LetturaBarcode(code,function(e){
!0===e&&
soundManager.play_600_1000(),


edtCodice.value="",

numb=App.settingsManager.getValue("lNumRecords"),



"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"open",
message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",
count:numb}),



b_barcodeReadEnabled=!0,
m_buttonClicked=!1;
});
}

},function(){
Titanium.API.info("#################################   in frmLetturaIdColloInMagView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmLetturaIdColloInMagView_BYOD e barcodeFailureCallback #################################"),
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


App.UI.navController.goBack(2,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1);

}var GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaIdColloInMagView_Settings_BYOD").createSettingsManager(),lblAutista=Ti.UI.createLabel(frmSettings.getLabel1Settings());lblAutista.text=App.localeManager.i18n.getString("frmLetturaIdColloInMag.lblAutista"),viewDati.add(lblAutista);var lblCodiceAutista=Ti.UI.createLabel(frmSettings.getLabelCodiceAutistaSettings());lblCodiceAutista.text=App.padLeft("0000",App.settingsManager.getValue("iAutistaxIdCollo")),viewDati.add(lblCodiceAutista);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaIdColloInMag.esc");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaIdColloInMag.label3"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(entCallback);var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1;;

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,entCallback,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaIdColloInMagView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

battery&&

battery.stopMonitoring(),



clearInterval(intervalID);

}

function refresh(){

try{

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


battery&&

battery.refresh();



}catch(exception){

}

}var intervalID=-1;;;

}

















































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaIdColloInMagView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaIdColloInMagView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};