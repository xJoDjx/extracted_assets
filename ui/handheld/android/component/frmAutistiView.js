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

function nineCallback(){

if(!_isWaiting&&!


m_buttonClicked){


m_buttonClicked=!0;var

pageWindow=App.createBaseControllerWindow(),
pageController=null;

pageController=App.createController("ui/handheld/android/controller/frmLineeScreenWindow",pageWindow,{
params:{
modeType:"Linee"}}),



App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),
m_buttonClicked=!1}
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
}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmAutistiSettings=require("uiConfigs/android/handheld/frmAutistiView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmAutistiSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmAutisti.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmAutistiSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmAutisti.esc"),viewDati.add(label2);var label3=Ti.UI.createLabel(frmAutistiSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmAutisti.linee"),viewDati.add(label3);var label4=Ti.UI.createLabel(frmAutistiSettings.getLabel4Settings());viewDati.add(label4);var lblCodice=Ti.UI.createLabel(frmAutistiSettings.getLabelCodiceSettings());lblCodice.text=App.localeManager.i18n.getString("frmAutisti.codice"),viewDati.add(lblCodice);var lblDescrizione=Ti.UI.createLabel(frmAutistiSettings.getLabelDescrizioneSettings());lblDescrizione.text=App.localeManager.i18n.getString("frmAutisti.descrizione"),viewDati.add(lblDescrizione);var lblRecord=Ti.UI.createLabel(frmAutistiSettings.getLabelRecordSettings());lblRecord.text="1/1",viewDati.add(lblRecord);var label5=Ti.UI.createLabel(frmAutistiSettings.getLabel5Settings());viewDati.add(label5);var escSettings={},entSettings=frmAutistiSettings.getEntSettings(),buttonOneSettings=frmAutistiSettings.getButtonOneSettings(),buttonThreeSettings=frmAutistiSettings.getButtonThreeSettings(),buttonTwoSettings=frmAutistiSettings.getButtonTwoSettings(),EscActWin=null;

label4.addEventListener("click",prevCallback),
label5.addEventListener("click",nextCallback);
var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,null,prevCallback,nineCallback,nextCallback);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0,
m_buttonClicked=!1;


App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmAutistiView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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
var fAutisti=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fAutisti.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),++
iCurrentRecord,
ShowRecord(fAutisti.DbTextRecord(iCurrentRecord)),
fAutisti.DbTextClose(),

lblRecord.text=iCurrentRecord+"/"+iRecords;
}

}

function GoPrev(){

if(1<iCurrentRecord){
var fAutisti=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fAutisti.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),--
iCurrentRecord,
ShowRecord(fAutisti.DbTextRecord(iCurrentRecord)),
fAutisti.DbTextClose(),

lblRecord.text=iCurrentRecord+"/"+iRecords;
}

}

function ShowRecord(sRecord){
var DatiMagObj=GlsGeneral.LeggiAutista(sRecord);
lblCodice.text=DatiMagObj.sCodice,
lblDescrizione.text=DatiMagObj.sDescrizione;
}


function onLoad(){

iCurrentRecord=1;

var fAutisti=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

fAutisti.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),
iRecords=fAutisti.DbTextRecordCount(),
fAutisti.DbTextClose(),

lblRecord.text=iCurrentRecord+"/"+iRecords,

fAutisti.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),
ShowRecord(fAutisti.DbTextFirst()),
fAutisti.DbTextClose(),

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














































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmAutistiView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),refresh(),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmAutistiView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};