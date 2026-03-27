var









App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){



























































































































function entCallback(){

_isWaiting||


m_buttonClicked||


0<edtCodice.value.trim().length&&(

m_buttonClicked=!0,
App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

LetturaEXGP(),
m_buttonClicked=!1);



}








function LetturaEXGP(){var

sDataOra="",
RecPos=0;

switch(StatoLettura){

case App.glsGlobal.TagStatoLettura.NESSUNA_LETTURA:


if(12==edtCodice.value.trim().length){
sCodiceGP=edtCodice.value.trim();



var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();



if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),RecPos=fDati.DbTextFind(sCodiceGP,19),fDati.DbTextClose(),0<RecPos)






return App.UI.notification.showMessage(win,"Codice  GP"+sCodiceGP+" gi\xE0 letto.",function(){}),void(sCodiceGP="");

StatoLettura=App.glsGlobal.TagStatoLettura.LETTURA_EXECUTIVE,
lblEX.text="NO",
lblGP.text="SI",
lblNumLetture.text=App.settingsManager.getValue("lNumRecordsGP");


}else


if(sCodiceEX=GlsGeneral.CheckCodice(edtCodice.value),""!=sCodiceEX){
var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),RecPos=fDati.DbTextFind(sCodiceEX,1),fDati.DbTextClose(),0<RecPos)









return App.UI.notification.showMessage(win,"Codice  "+GlsUtil.Mid(sCodiceEX,1,8)+" "+GlsUtil.Mid(sCodiceEX,9)+" gi\xE0 letto.",function(){}),sCodiceEX="",void(edtCodice.value="");


StatoLettura=App.glsGlobal.TagStatoLettura.LETTURA_GP,
lblEX.text="SI",
lblGP.text="NO",
lblNumLetture.text=App.settingsManager.getValue("lNumRecordsGP");


}else


App.UI.notification.showMessage(win,"Codice non valido",function(){


}),
edtCodice.value="";





break;

case App.glsGlobal.TagStatoLettura.LETTURA_EXECUTIVE:




if(sCodiceEX=GlsGeneral.CheckCodice(edtCodice.value),""==sCodiceEX)









return App.UI.notification.showMessage(win,"Codice non valido.",function(){}),void(edtCodice.value="");;




var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();





if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),RecPos=fDati.DbTextFind(sCodiceEX,1),fDati.DbTextClose(),0<RecPos)








return App.UI.notification.showMessage(win,"Codice  "+GlsUtil.Mid(sCodiceEX,1,8)+" "+GlsUtil.Mid(sCodiceEX,9)+" gi\xE0 letto.",function(){}),sCodiceEX="",void(edtCodice.value="");







if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),RecPos=fDati.DbTextFind(sCodiceGP,19),fDati.DbTextClose(),0<RecPos)







return App.UI.notification.showMessage(win,"Codice  GP"+sCodiceGP+" gi\xE0 letto.",function(){}),void(edtCodice.value="");



var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
GlsGeneral.AppendiRecordGP(sCodiceEX+sCodiceGP+sDataOra),
soundManager.play_600_1000(),

refresh(),

StatoLettura=App.glsGlobal.TagStatoLettura.NESSUNA_LETTURA,
lblEX.text="NO",
lblGP.text="NO",
lblNumLetture.text=App.settingsManager.getValue("lNumRecordsGP");

break;

case App.glsGlobal.TagStatoLettura.LETTURA_GP:


if(12!=edtCodice.value.trim().length)






return App.UI.notification.showMessage(win,"Codice  GP non valido.",function(){}),void(edtCodice.value="");


sCodiceGP=edtCodice.value.trim();

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();





if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),RecPos=fDati.DbTextFind(sCodiceGP,19),fDati.DbTextClose(),0<RecPos)








return App.UI.notification.showMessage(win,"Codice  GP"+sCodiceGP+" gi\xE0 letto.",function(){}),sCodiceGP="",void(edtCodice.value="");







if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),RecPos=fDati.DbTextFind(sCodiceEX,1),fDati.DbTextClose(),0<RecPos)







return App.UI.notification.showMessage(win,"Codice  "+GlsUtil.Mid(sCodiceEX,1,8)+" "+GlsUtil.Mid(sCodiceEX,9)+" gi\xE0 letto.",function(){}),void(edtCodice.value="");



var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
GlsGeneral.AppendiRecordGP(sCodiceEX+sCodiceGP+sDataOra),
soundManager.play_600_1000(),

refresh(),

StatoLettura=App.glsGlobal.TagStatoLettura.NESSUNA_LETTURA,
lblEX.text="NO",
lblGP.text="NO",
lblNumLetture.text=App.settingsManager.getValue("lNumRecordsGP");}





edtCodice.value="";


}

function barcodeReadSuccessCallback(e){




if(Titanium.API.info("#################################   in frmLetturaGP e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),GlsGeneral.WriteLog("OK - Lettura Parcel, lettura barcode "+e.barcodeData),!!b_barcodeReadEnabled){



b_barcodeReadEnabled=!1;

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(e.barcodeData),

0<edtCodice.value.trim().length&&(
App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),
LetturaEXGP()),


b_barcodeReadEnabled=!0}
}

function buttonTwoCallback(){

if(!_isWaiting&&!


m_buttonClicked&&(


m_buttonClicked=!0,

!1!=b_barcodeReadEnabled)){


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
Titanium.API.info("#################################   in frmLetturaGPView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}


edtCodice.value=GlsGeneral.FormatCodice(value),

0<edtCodice.value.trim().length&&(
App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),
LetturaEXGP()),



"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"open",
message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",
count:App.settingsManager.getValue("lNumRecords")}),



m_buttonClicked=!1,
b_barcodeReadEnabled=!0;


},function(){
Titanium.API.info("#################################   in frmLetturaGPView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmLetturaGPView_BYOD e barcodeFailureCallback #################################"),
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


!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
}),

m_buttonClicked=!1);
}var StatoLettura,GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),m_buttonClicked=!1,b_barcodeReadEnabled=!0,sCodiceEX="",sCodiceGP="",win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaGPView_Settings_BYOD").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaGP.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaGP.esc");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaGP.label3"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(entCallback);var label4=Ti.UI.createLabel(frmSettings.getLabel4Settings());label4.text=App.localeManager.i18n.getString("frmLetturaGP.label4"),viewDati.add(label4);var lblEX=Ti.UI.createLabel(frmSettings.getLblExSettings());lblEX.text="NO",viewDati.add(lblEX);var label5=Ti.UI.createLabel(frmSettings.getLabel5Settings());label5.text=App.localeManager.i18n.getString("frmLetturaGP.label5"),viewDati.add(label5);var lblGP=Ti.UI.createLabel(frmSettings.getLblGPSettings());lblGP.text="NO",viewDati.add(lblGP);var label6=Ti.UI.createLabel(frmSettings.getLabel6Settings());label6.text=App.localeManager.i18n.getString("frmLetturaGP.label6"),viewDati.add(label6);var lblNumLetture=Ti.UI.createLabel(frmSettings.getLblNumLettureSettings());lblNumLetture.text="0",viewDati.add(lblNumLetture),edtCodice.addEventListener("return",function(){entCallback()});;var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,
buttonThreeSettings,escCallback,entCallback,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaGPView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

StatoLettura=App.glsGlobal.TagStatoLettura.NESSUNA_LETTURA,
lblEX.text="NO",
lblGP.text="NO",
lblNumLetture.text=App.settingsManager.getValue("lNumRecordsGP"),

edtCodice.value="",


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
















































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaGPView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaGPView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};