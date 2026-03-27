var









App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){






















































































function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


1<edtCodice.value.trim().length){

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),

m_buttonClicked=!0;

var code=GlsGeneral.FormatCodice(edtCodice.value);

7<=code.length&&9>=code.length?

App.isNumeric(code)?











LetturaSigillo(code,function(e){

!0===e&&(

!App.missing(dolphinBarcodeReader)&&(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),



!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)),



m_buttonClicked=!1,
edtCodice.value="";
}):(objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),App.UI.notification.showMessage(win,"CODICE SIGILLO NON VALIDO!! PREMERE CHIUDI PER CONTINUARE.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),edtCodice.value="",void(m_buttonClicked=!1)})):(




objGestioneNotificheLED.notifyERROR(),
objGestioneNotificheLED.setScanningAllowed(!1),
App.UI.notification.showMessage(win,"CODICE SIGILLO NON VALIDO!! PREMERE CHIUDI PER CONTINUARE.",function(){



return objGestioneNotificheLED.setScanningAllowed(!0),edtCodice.value="",void(m_buttonClicked=!1);
}));



}

}

function LetturaSigillo(sCodice,onCompletedCallback){

if(""===sCodice.trim())

return void onCompletedCallback(!1);var


sSede=App.settingsManager.getValue("sSede"),
iTerminale=App.settingsManager.getValue("iTerminale"),
currentTime=new Date,
_hours=currentTime.getHours(),
_minutes=currentTime.getMinutes(),
_month=currentTime.getMonth()+1,
_day=currentTime.getDate(),
_year=currentTime.getFullYear(),
_seconds=currentTime.getSeconds();


_seconds=10>_seconds?"0"+_seconds:

""+_seconds,



_minutes=10>_minutes?"0"+_minutes:

""+_minutes,



_hours=10>_hours?"0"+_hours:

""+_hours,


10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day);var


nowString=_year+"-"+_month+"-"+_day+" "+_hours+":"+_minutes,

FileArrivoLinea=sSede.toUpperCase()+"_"+App.padLeft("000",iTerminale)+"_"+sCodice+"_"+(_year+_month+_day)+"_"+(_hours+_minutes+_seconds),

fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();



if(fDati.DbTextCreate(App.glsGlobal.DATAPATH+FileArrivoLinea),fDati.DbTextClose(),!0===App.settingsManager.getValue("sFlagAccessoConSim")){


var objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4);
!0===objGlsFtp.FTPCopyFile(App.glsGlobal.FTP_SERVER,App.glsGlobal.FTP_UTENTE_ARRIVO_LINEA,App.glsGlobal.FTP_PASSWORD_ARRIVO_LINEA,App.glsGlobal.DATAPATH+FileArrivoLinea,FileArrivoLinea)?(
Ti.API.info("###########################    frmLetturaSigillo Trasferimento OK "+FileArrivoLinea+" ###########################"),
onCompletedCallback(!0)):(

Ti.API.info("###########################    frmLetturaSigillo Trasferimento non avvenuto "+FileArrivoLinea+" ###########################"),
onCompletedCallback(!1));


}else{var

ftpClient=require("ch.iconmedia.androidftp"),
path=App.getAndroidAppData(),
sourceFileList=[],
destDirectoryList=[],
destFileList=[],
file=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+FileArrivoLinea).nativePath;

sourceFileList.push(file),
destFileList.push(FileArrivoLinea),
destDirectoryList.push("");

var result=ftpClient.UploadFileListAsync(App.glsGlobal.FTP_SERVER,App.glsGlobal.FTP_UTENTE_ARRIVO_LINEA,App.glsGlobal.FTP_PASSWORD_ARRIVO_LINEA,21,1e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync");

var fToRemove=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+FileArrivoLinea);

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
Ti.API.info("###########################    frmLetturaSigillo   onCompletedCallback after file upload   ###########################"),
onCompletedCallback(!0));


});

}

}

function barcodeReadSuccessCallback(e){




if(Titanium.API.info("#################################   in frmLetturaSigillo e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),GlsGeneral.WriteLog("OK - LetturaSigillo, lettura barcode "+e.barcodeData),!!b_barcodeReadEnabled){



b_barcodeReadEnabled=!1;

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),

edtCodice.value=GlsGeneral.FormatCodice(e.barcodeData);
var code=edtCodice.value;

7<=code.length&&9>=code.length?

App.isNumeric(code)?











LetturaSigillo(code,function(e){

!0===e&&(

!App.missing(dolphinBarcodeReader)&&(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)),

edtCodice.value="",
b_barcodeReadEnabled=!0;
}):(objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),App.UI.notification.showMessage(win,"CODICE SIGILLO NON VALIDO!! PREMERE CHIUDI PER CONTINUARE.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),edtCodice.value="",void(b_barcodeReadEnabled=!0)})):(




objGestioneNotificheLED.notifyERROR(),
objGestioneNotificheLED.setScanningAllowed(!1),
App.UI.notification.showMessage(win,"CODICE SIGILLO NON VALIDO!! PREMERE CHIUDI PER CONTINUARE.",function(){



return objGestioneNotificheLED.setScanningAllowed(!0),edtCodice.value="",void(b_barcodeReadEnabled=!0);
}))}



}

function barcodeReadFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaSigillo e barcodeReadFailureCallback  per barcode     #################################");
}

function barcodeinitFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaSigillo  barcodeinitFailureCallback   #################################");
}




















function escCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

!App.missing(dolphinBarcodeReader)&&(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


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

}var GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),objGestioneNotificheLED=null,dolphinBarcodeReader=null,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaSigilloView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaSigillo.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaSigillo.esc"),viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaSigillo.label3"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("numbersonly",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(entCallback);;;;dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1,EscActWin=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaSigilloView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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












































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaSigilloView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaSigilloView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};