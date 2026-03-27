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


if(code=GlsGeneral.CheckCodice(code),""===code)





return App.UI.notification.showMessage(win,"Codice non valido.",function(){}),void(edtCodice.value="");;




m_buttonClicked=!0,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

LetturaNormale(GlsGeneral.CheckCodice(GlsUtil.Mid(code,1,code.length)),function(e){

!0===e&&
soundManager.play_600_1000(),


App.settingsManager.getValue("ProgramShow")==App.glsGlobal.TagProgramShow.NORMALE&&(
edtCodice.value=""),




m_buttonClicked=!1;

});

}

}

}



function LetturaNormale(sCodice,onCompletedCallback){var

sCodiceAutista="",
sStartLinea="",
sDataOra="",
lRecord=0;

if(""===sCodice)




































































"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);else if(App.settingsManager.setValue("ProgramShow",App.glsGlobal.TagProgramShow.NORMALE),sCodiceAutista="0000",sStartLinea="***",7<=sCodice.length&&9>=sCodice.length){App.settingsManager.setValue("ProgramShow",App.glsGlobal.TagProgramShow.DISTINTA);var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmDistintaScreenWindow",pageWindow,{params:{modeType:"letturanormale",lblFrameDistintaText:sCodice,lblRecord:sCodiceAutista+sStartLinea,Tag_Text:lRecord+1}});App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),"function"==typeof onCompletedCallback&&onCompletedCallback(!1)}else{var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),lRecord=fDati.DbTextFind(App.settingsManager.getValue("sTipoLettura")+sCodice,1),fDati.DbTextClose(),0<lRecord)App.UI.notification.showMessage(win,"Codice  "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9)+" gi\xE0 letto.",function(){}),"function"==typeof onCompletedCallback&&onCompletedCallback(!0);else{var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(App.settingsManager.getValue("sTipoLettura")+sCodice+sCodiceAutista+sStartLinea+sDataOra),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),refresh(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}}



}







function buttonTwoCallback(){

if(!_isWaiting&&!


m_buttonClicked&&(


m_buttonClicked=!0,

!1!==b_barcodeReadEnabled)){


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
Titanium.API.info("#################################   in frmLetturaNormaleView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(value);
var code=edtCodice.value;

if(1<code.length){


if(code=GlsGeneral.CheckCodice(code),""===code)














return App.UI.notification.showMessage(win,"Codice non valido.",function(){}),edtCodice.value="",void("function"==typeof responseCallback&&responseCallback({status:!0,action:"open",message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",count:App.settingsManager.getValue("lNumRecords")}));


App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),
m_buttonClicked=!0,
b_barcodeReadEnabled=!1,

LetturaNormale(code,function(e){

!0===e?

"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"open",
message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",
count:App.settingsManager.getValue("lNumRecords")}):




"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"close",
message:"",
count:1}),




App.settingsManager.getValue("ProgramShow")==App.glsGlobal.TagProgramShow.NORMALE&&(
edtCodice.value=""),


m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

});
}



},function(){
Titanium.API.info("#################################   in frmLetturaNormaleView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmLetturaNormaleView_BYOD e barcodeFailureCallback #################################"),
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

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1);

}var GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),m_buttonClicked=!1,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaNormaleView_Settings_BYOD").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text="R"==App.settingsManager.getValue("sTipoLettura")?App.localeManager.i18n.getString("frmLetturaNormale.lbl_mancate_partenze"):App.localeManager.i18n.getString("frmLetturaNormale.lbl_normale"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaNormale.esc");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaNormale.lbl_codice_collo"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(entCallback);var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();;;

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,
buttonTwoSettings,buttonThreeSettings,
escCallback,entCallback,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaNormaleView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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
battery.stopMonitoring(),



App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null);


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
















































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaNormaleView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaNormaleView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};									