var









App=require("/lib/setup").App,
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();


exports.getCenterView=function(){
























































































function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
}));
}


function prevCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

GoPrev(),

m_buttonClicked=!1);
}

function nextCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

GoNext(),

m_buttonClicked=!1);

}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmRevisioneDatiMagView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmRevisioneDatiMag.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmRevisioneDatiMag.esc");var sem=null;if(!0===App.byod_release){label2.top+=30;var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var lblCodice=Ti.UI.createLabel(frmSettings.getLabelCodiceSettings());viewDati.add(lblCodice);var label6=Ti.UI.createLabel(frmSettings.getLabel6Settings());label6.text=App.localeManager.i18n.getString("frmRevisioneDatiMag.autista"),viewDati.add(label6);var lblCodAut=Ti.UI.createLabel(frmSettings.getlblCodAutSettings());viewDati.add(lblCodAut);var label8=Ti.UI.createLabel(frmSettings.getLabel8Settings());label8.text=App.localeManager.i18n.getString("frmRevisioneDatiMag.linea"),viewDati.add(label8);var lblStartLin=Ti.UI.createLabel(frmSettings.getlblStartLinSettings());viewDati.add(lblStartLin);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmRevisioneDatiMag.tipo"),viewDati.add(label3);var lblTipo=Ti.UI.createLabel(frmSettings.getLblTipoSettings());lblTipo.text="",viewDati.add(lblTipo);var label4=Ti.UI.createLabel(frmSettings.getLabel4Settings());viewDati.add(label4);var lblRecord=Ti.UI.createLabel(frmSettings.getLabelRecordSettings());lblRecord.text="0/0",viewDati.add(lblRecord);var label5=Ti.UI.createLabel(frmSettings.getLabel5Settings());viewDati.add(label5);var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1,EscActWin=null;

label4.addEventListener("click",prevCallback),
label5.addEventListener("click",nextCallback);

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,null,prevCallback,null,nextCallback);

win.add(buttonView);var


_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),



App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmRevisioneDatiMagView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{




function GoNext(){

if(iCurrentRecord<iRecords){
var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),++
iCurrentRecord,
ShowRecord(fDati.DbTextRecord(iCurrentRecord)),
fDati.DbTextClose(),

lblRecord.text=iCurrentRecord+"/"+iRecords;
}

}

function GoPrev(){

if(1<iCurrentRecord){
var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),--
iCurrentRecord,
ShowRecord(fDati.DbTextRecord(iCurrentRecord)),
fDati.DbTextClose(),

lblRecord.text=iCurrentRecord+"/"+iRecords;
}

}

function ShowRecord(sRecord){

var DatiMagObj=GlsGeneral.LeggiDati(sRecord);

lblCodice.text=DatiMagObj.sCodice,
lblTipo.text=DatiMagObj.sTipo,
lblCodAut.text=DatiMagObj.sCodAut,
lblStartLin.text=DatiMagObj.sStartLin;
}


function onLoad(){

iCurrentRecord=1;

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),

iRecords=fDati.DbTextRecordCount(),
lblRecord.text=iCurrentRecord+"/"+iRecords,

ShowRecord(fDati.DbTextFirst()),

fDati.DbTextClose(),

_isWaiting=!1,

intervalID=setInterval(function(){
refresh();
},6e4);


}

function onCloseCleanup(){

clearInterval(intervalID);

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

}var iCurrentRecord,iRecords,intervalID=-1;;;;

}









































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmRevisioneDatiMagView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmRevisioneDatiMagView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};









