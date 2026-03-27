var









App=require("/lib/setup").App,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
soundManager=require("libraries/soundManager/soundManager").createSoundManager(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil();

exports.getCenterView=function(){














































































































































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

numb=NumBarcodeToPrint,
barcodeModule="ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD";


require("ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD").showBarcodeReader(numb,
function(value,responseCallback){
Titanium.API.info("#################################   in frmStampaImmediataView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(value);
var code=edtCodice.value;

1<=code.length&&(

b_barcodeReadEnabled=!1,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

LetturaBarcode(code,function(e){
!0===e&&
soundManager.play_600_1000(),


edtCodice.value="",

"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"open",
message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",
count:NumBarcodeToPrint}),



b_barcodeReadEnabled=!0,
m_buttonClicked=!1;
}));


},function(){
Titanium.API.info("#################################   in frmStampaImmediataView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmStampaImmediataView_BYOD e barcodeFailureCallback #################################"),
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


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE));
}var NumBarcodeToPrint=0,b_barcodeReadEnabled=!0,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmStampaImmediataView_Settings_BYOD").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmStampaImmediata.label1"),viewDati.add(label1);var lblCodiceTerminale=Ti.UI.createLabel(frmSettings.getLblCodiceTerminaleSettings());viewDati.add(lblCodiceTerminale);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmStampaImmediata.esc");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var lblContDesc=Ti.UI.createLabel(frmSettings.getLblContDescSettings());lblContDesc.text=App.localeManager.i18n.getString("frmStampaImmediata.letture"),viewDati.add(lblContDesc);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmStampaImmediata.label3"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(function(){if(0<edtCodice.value.trim().length){if(m_buttonClicked)return;var code=GlsGeneral.FormatCodice(edtCodice.value);1<code.length&&(m_buttonClicked=!0,App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),LetturaBarcode(code,function(e){!0===e&&soundManager.play_600_1000(),m_buttonClicked=!1,edtCodice.value=""}))}});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();;



var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,null,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0,

m_buttonClicked=!1;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmStampaImmediataView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{
function LetturaBarcode(sCodice,onCompletedCallback){

if(""===sCodice.trim())

return void onCompletedCallback(!1);


var ModoLettura=App.settingsManager.getValue("ModoLettura");

if(ModoLettura==App.glsGlobal.TagModoLettura.GP){



if(GlsGeneral.WriteLog("OK - Modo Lettura: Internazionale"),12!=sCodice.trim().length)






return void App.UI.notification.showMessage(win,"Barcode non valido. La lunghezza deve essere 12.",function(){GlsGeneral.WriteLog("NOT OK - Barcode non valido. La lunghezza deve essere 12."),onCompletedCallback(!1)});




if(!1===GlsGeneral.IsCheckDigitOK(sCodice.trim()))






return void App.UI.notification.showMessage(win,"Barcode non valido. Il Check Digit non \xE8 corretto.",function(){GlsGeneral.WriteLog("NOT OK - Barcode non valido. Il Check Digit non \xE8 corretto."),onCompletedCallback(!1)});




}else
GlsGeneral.WriteLog("OK - Modo Lettura: Nazionale");var


Now=App.getDateTimeObject(),
sDataOra=""+Now.hours+Now.minutes+Now.seconds,
nomefilestampa=lblCodiceTerminale.text+"-"+sDataOra+"-"+sCodice.trim(),


fLocalFile=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fLocalFile.DbTextCreate(App.glsGlobal.DATAPATH+nomefilestampa),fLocalFile.DbTextClose(),!1===objlibFileSystem.ExistFile(App.glsGlobal.DATAPATH+nomefilestampa))





return void App.UI.notification.showMessage(win,"Impossibile trasferire le informazioni di stampa al server.",function(){onCompletedCallback(!1)});




if(!0==App.settingsManager.getValue("sFlagAccessoConSim")){


var objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4);
!0===objGlsFtp.FTPCopyFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.DATAPATH+nomefilestampa,nomefilestampa)?(

Ti.API.info("###########################    frmStampaImmediataView_BYOD Trasferimento OK "+nomefilestampa+" ###########################"),
GlsGeneral.WriteLog("OK - Creazione file : "+nomefilestampa),

NumBarcodeToPrint+=1,

lblCont.text=GlsUtil.RiempiZeroSx(NumBarcodeToPrint,4),
onCompletedCallback(!0)):(

Ti.API.info("###########################    frmStampaImmediataView_BYOD Trasferimento non avvenuto "+nomefilestampa+" ###########################"),
GlsGeneral.WriteLog("NOT OK - Creazione file : "+nomefilestampa),
onCompletedCallback(!1));


}else{var


ftpClient=require("ch.iconmedia.androidftp"),
path=App.getAndroidAppData(),
sourceFileList=[],
destDirectoryList=[],
destFileList=[],

file=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+nomefilestampa).nativePath;

sourceFileList.push(file),
destFileList.push(nomefilestampa),
destDirectoryList.push("/");


var ServerIPAddress=App.network.GetRealIPServerAddress();
GlsGeneral.WriteLog("------->>>>>> Stampa immediata su ServerIPAddress : "+ServerIPAddress);

var result=ftpClient.UploadFileListAsync(ServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,3e3,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync");

var fToRemove=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+nomefilestampa);

try{
fToRemove.exists()&&
fToRemove.deleteFile();


}catch(excp){

}

App.UI.notification.showMessage(win,"Server Ftp non raggiungibile.",function(){
onCompletedCallback(!1);

});


},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync");
},function(e){

if("1"==e.status&&(

dt=new Date,

!App.missing(e.filename)&&"function"==typeof e.filename.split)){var
parts=e.filename.split("/"),
fName=parts[parts.length-1];
Ti.API.info("------->>>>>>  CANCELLAZIONE DI "+fName),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+fName);
}


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),


"function"==typeof onCompletedCallback&&(

Ti.API.info("###########################    frmStampaImmediataView_BYOD Trasferimento OK "+nomefilestampa+" ###########################"),
GlsGeneral.WriteLog("OK - Creazione file : "+nomefilestampa),

NumBarcodeToPrint+=1,
lblCont.text=GlsUtil.RiempiZeroSx(NumBarcodeToPrint,4),
onCompletedCallback(!0));


});

}

}


function onLoad(){

_isWaiting=!1;

var idt=App.settingsManager.getValue("iTerminale");
lblCodiceTerminale.text=App.padLeft("000",idt),

lblCont.text=GlsUtil.RiempiZeroSx(NumBarcodeToPrint,4),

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

dataIn.setDataInNo(),


battery&&

battery.refresh();


}catch(exception){

}

}var intervalID=-1;;;

}
















































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmStampaImmediataView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmStampaImmediataView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};