var









App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){










































































































































function entCallback(){

if(!_isWaiting&&!


m_buttonClicked){


m_buttonClicked=!0,
b_barcodeReadEnabled=!1,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0);

var InfoLinea=modGabbie.getInfoLinea();


if(modGabbie.IsGabbia(edtCodice.value)){

try{
soundManager.play_decode();
}catch(exception){

}
!0===LetturaGabbie(edtCodice.value)&&
ChkAlertGabbieLette(App.settingsManager.getValue("ProcessoLetturaGabbie")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.SiglaProvenienza:InfoLinea.SiglaDestinazione,InfoLinea.ProcessoLetturaGabbie);


}else
App.UI.notification.showMessage(win,"Il codice letto non corrisponde ad una gabbia.",function(){

});


m_buttonClicked=!1,
b_barcodeReadEnabled=!0,
edtCodice.value=""}
}

function ChkAlertGabbieLette(DestinazioneLinea,ProcessoLetturaGabbie){



if(GabbieLette=modGabbie.CountGabbieLette(DestinazioneLinea,ProcessoLetturaGabbie),App.settingsManager.getValue("ProcessoLetturaGabbie")===App.glsGlobal.TagProcessoLetturaGabbie.PARTENZA){


var iAttivaLineeDirettexGabbie=App.settingsManager.getValue("iAttivaLineeDirettexGabbie");

1==iAttivaLineeDirettexGabbie&&

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);


}



setTimeout(function(){
processTimer();
},200);

}

function processTimer(){

StatoAutoma===

App.glsGlobal.AutomaGabbieState.WAIT_SHOW_INFO_START_LINEA?(

StatoAutoma=App.glsGlobal.AutomaGabbieState.LEGGI_GABBIA,

setTimeout(function(){
processTimer();
},100)):StatoAutoma===

App.glsGlobal.AutomaGabbieState.SHOW_INFO_START_LINEA?(

StartPanel.backgroundColor=modGabbie.ArrayColorPanelLinee(modGabbie.GetColoreLineaxSede(App.settingsManager.getValue("LineaLavoro"))),
StartPanel.visible=!0,
LetturaPanel.visible=!1,
StopPanel.visible=!1,

StatoAutoma=App.glsGlobal.AutomaGabbieState.WAIT_SHOW_INFO_START_LINEA,

setTimeout(function(){
processTimer();
},1e3)):StatoAutoma===


App.glsGlobal.AutomaGabbieState.WAIT_SHOW_INFO_STOP_LINEA?(
StatoAutoma=App.glsGlobal.AutomaGabbieState.SHOW_INFO_START_LINEA,
setTimeout(function(){
processTimer();
},1e3)):StatoAutoma===


App.glsGlobal.AutomaGabbieState.SHOW_INFO_STOP_LINEA?(

StopPanel.backgroundColor=modGabbie.ArrayColorPanelLinee(modGabbie.GetColoreLineaxSede(App.settingsManager.getValue("PrecedenteLineaLavoro"))),
StopPanel.visible=!0,
LetturaPanel.visible=!1,
StartPanel.visible=!1,

StatoAutoma=App.glsGlobal.AutomaGabbieState.WAIT_SHOW_INFO_STOP_LINEA,
setTimeout(function(){
processTimer();
},1e3)):StatoAutoma===

App.glsGlobal.AutomaGabbieState.LEGGI_GABBIA?(


LetturaPanel.backgroundColor=App.settingsManager.getValue("TipoLineaLavoro")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?"#C3D69B":



modGabbie.ArrayColorPanelLinee(modGabbie.GetColoreLineaxSede(App.settingsManager.getValue("LineaLavoro"))),


LetturaPanel.visible=!0,
StartPanel.visible=!1,
StopPanel.visible=!1,

b_barcodeReadEnabled=!0):void 0,




ShowInfoInPanel();
}

function LetturaGabbie(sCodice){

var result=!1;

if(""===sCodice.trim())
return!1;var


tmpstr="",
sTipoLettura="N",
TipoLineaLavoro=App.settingsManager.getValue("TipoLineaLavoro");


modGabbie.RemoveOldGabbie(12);


var fGabbieLetteDelGiorno=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(
fGabbieLetteDelGiorno.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIELETTEDELGIORNO),

tmpstr=fGabbieLetteDelGiorno.DbTextFirst();


""!=tmpstr.trim();){

if((sTipoLettura+sCodice).trim().toUpperCase()==GlsUtil.Mid(tmpstr,1,19).trim().toUpperCase()&&GlsUtil.Mid(tmpstr,108,1).toUpperCase()==(TipoLineaLavoro==App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?"A":"P"))






return App.UI.notification.showMessage(win,"Codice gabbia "+sCodice+" gi\xE0 letto.",function(){}),fGabbieLetteDelGiorno.DbTextClose(),!1;


tmpstr=fGabbieLetteDelGiorno.DbTextNext();
}
fGabbieLetteDelGiorno.DbTextClose();

var InfoLinea=modGabbie.getInfoLinea();



return modGabbie.AppendiRecordGabbie(sCodice,InfoLinea.SiglaProvenienza,InfoLinea.SiglaDestinazione,App.settingsManager.getValue("TipoLineaLavoro")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?"A":"P",!1),dataIn.setDataInYes(),!0;
}






















































function ShowInfoInPanel(){

var InfoLinea=modGabbie.getInfoLinea();

!0===StartPanel.visible?(


lblTipoDest_StartPanel.text=modGabbie.GetDescTipoInfraStruttura(InfoLinea.TipoInfraStruttura),


lblSiglaDest_StartPanel.text=App.settingsManager.getValue("LineaLavoro"),


lblDescDest_StartPanel.text=App.settingsManager.getValue("DescLineaLavoro")):

!0===StopPanel.visible?(


lblPartenzaArrivo_StopPanel.text=App.settingsManager.getValue("PrecedenteTipoLineaLavoro")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?"ARRIVO":"PARTENZA",


lblDescDest_StopPanel.text=App.settingsManager.getValue("PrecedenteDescLineaLavoro"),


lblGabbie_StopPanel.text=modGabbie.CountGabbieLette(App.settingsManager.getValue("PrecedenteLineaLavoro"),App.settingsManager.getValue("PrecedenteTipoLineaLavoro"))+" GABBIE"):




App.settingsManager.getValue("TipoLineaLavoro")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?(
lblInfoDestinazione_LetturaPanel.text="",
lblMessage_LetturaPanel.text="LEGGI LE GABBIE IN ARRIVO",
lblGabbie_LetturaPanel.text="SCARICATE "+modGabbie.CountGabbieLette(App.settingsManager.getValue("LineaLavoro"),App.settingsManager.getValue("TipoLineaLavoro"))+" GABBIE"):(

lblInfoDestinazione_LetturaPanel.text=App.settingsManager.getValue("LineaLavoro")+" - "+App.settingsManager.getValue("DescLineaLavoro"),
lblMessage_LetturaPanel.text="LEGGI LE GABBIE IN PARTENZA",
lblGabbie_LetturaPanel.text="CARICATE "+modGabbie.CountGabbieLette(App.settingsManager.getValue("LineaLavoro"),App.settingsManager.getValue("TipoLineaLavoro"))+" GABBIE");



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
Titanium.API.info("#################################   in frmGestioneGabbieSediView_BYOD e barcodeReadSuccess per barcode "+value+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}



if(edtCodice.value=GlsGeneral.FormatCodice(value),1<edtCodice.value.length){

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1);

var InfoLinea=modGabbie.getInfoLinea();


modGabbie.IsGabbia(edtCodice.value)?

!0===LetturaGabbie(edtCodice.value)&&
ChkAlertGabbieLette(App.settingsManager.getValue("ProcessoLetturaGabbie")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.SiglaProvenienza:InfoLinea.SiglaDestinazione,InfoLinea.ProcessoLetturaGabbie):




App.UI.notification.showMessage(win,"Il codice letto non corrisponde ad una gabbia.",function(){

}),


"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"close",
message:"",
count:1}),




b_barcodeReadEnabled=!0,
m_buttonClicked=!1,
edtCodice.value="";
}

},function(){
Titanium.API.info("#################################   in frmGestioneGabbieSediView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmGestioneGabbieSediView_BYOD e barcodeFailureCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
});



}catch(exception){

m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

}}


}

function escCallback(){
if(!_isWaiting&&!


m_buttonClicked){



var ProcessoLetturaGabbie=App.settingsManager.getValue("ProcessoLetturaGabbie");

ProcessoLetturaGabbie===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE):



!0===LetturaPanel.visible&&
App.UI.navController.goBack(2,App.UI.navController.ANIMATION_MODE_FADE),



m_buttonClicked=!0}

}var m_buttonClicked=!1,b_barcodeReadEnabled=!0,StatoAutoma="",GabbieLette=0,GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),modGabbie=require("/gls_moduli/modGabbie").createModGabbieManager(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var LetturaPanel=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();LetturaPanel.backgroundColor="#C2D69B",viewDati.add(LetturaPanel);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();LetturaPanel.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();LetturaPanel.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmGestioneGabbieSediView_Settings_BYOD").createSettingsManager(),label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmGestioneGabbieSedi.label2");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}LetturaPanel.add(label2);var lblMessage_LetturaPanel=Ti.UI.createLabel(frmSettings.getlblMessage_LetturaPanelSettings());LetturaPanel.add(lblMessage_LetturaPanel);var lblInfoDestinazione_LetturaPanel=Ti.UI.createLabel(frmSettings.getlblInfoDestinazione_LetturaPanelSettings());lblInfoDestinazione_LetturaPanel.text="",LetturaPanel.add(lblInfoDestinazione_LetturaPanel);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),LetturaPanel.add(edtCodice),LetturaPanel.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(function(){entCallback()});var lblGabbie_LetturaPanel=Ti.UI.createLabel(frmSettings.getlblGabbie_LetturaPanelSettings());lblGabbie_LetturaPanel.text="SCARICATE 0 GABBIE",LetturaPanel.add(lblGabbie_LetturaPanel);var btnPrg2=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnPrg2.title=App.localeManager.i18n.getString("frmGestioneGabbieSedi.btnNoBarcode"),LetturaPanel.add(btnPrg2),btnPrg2.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,App.UI.notification.showDialog(win,"Confermi la mancanza del barcode della gabbia?",function(){var InfoLinea=modGabbie.getInfoLinea();soundManager.play_600_1000(),App.settingsManager.setValue("sTipoLettura","N"),modGabbie.AppendiRecordGabbie("",InfoLinea.SiglaProvenienza,InfoLinea.SiglaDestinazione,App.settingsManager.getValue("TipoLineaLavoro")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?"A":"P",!0),dataIn.setDataInYes(),ChkAlertGabbieLette(App.settingsManager.getValue("LineaLavoro"),App.settingsManager.getValue("TipoLineaLavoro")),edtCodice.value=""},function(){}),m_buttonClicked=!1)});var StartPanel=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();StartPanel.visible=!1,StartPanel.backgroundColor="#8DF08C",viewDati.add(StartPanel);var lblTipoDest_StartPanel=Ti.UI.createLabel(frmSettings.getlblTipoDest_StartPanelSettings());lblTipoDest_StartPanel.text="",StartPanel.add(lblTipoDest_StartPanel);var lblSiglaDest_StartPanel=Ti.UI.createLabel(frmSettings.getlblSiglaDest_StartPanelSettings());lblSiglaDest_StartPanel.text="",StartPanel.add(lblSiglaDest_StartPanel);var lblDescDest_StartPanel=Ti.UI.createLabel(frmSettings.getlblDescDest_StartPanelSettings());lblDescDest_StartPanel.text="",StartPanel.add(lblDescDest_StartPanel);var StopPanel=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();StopPanel.visible=!1,StopPanel.backgroundColor="#4381B6",viewDati.add(StopPanel);var lblFine_StopPanel=Ti.UI.createLabel(frmSettings.getlblFine_StopPanelSettings());lblFine_StopPanel.text="FINE",StopPanel.add(lblFine_StopPanel);var lblPartenzaArrivo_StopPanel=Ti.UI.createLabel(frmSettings.getlblPartenzaArrivo_StopPanelSettings());lblPartenzaArrivo_StopPanel.text="PARTENZA",StopPanel.add(lblPartenzaArrivo_StopPanel);var lblDescDest_StopPanel=Ti.UI.createLabel(frmSettings.getlblDescDest_StopPanelSettings());lblDescDest_StopPanel.text="",StopPanel.add(lblDescDest_StopPanel);var lblGabbie_StopPanel=Ti.UI.createLabel(frmSettings.getlblGabbie_StopPanelSettings());lblGabbie_StopPanel.text="",StopPanel.add(lblGabbie_StopPanel);var lblDescGabbie_StopPanel=Ti.UI.createLabel(frmSettings.getlblDescGabbie_StopPanelSettings());lblDescGabbie_StopPanel.text="GABBIE",StopPanel.add(lblDescGabbie_StopPanel);var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();;

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,
escCallback,null,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmGestioneGabbieSediView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

StatoAutoma=App.settingsManager.getValue("StatoAutomaSedi"),

StatoAutoma===App.glsGlobal.AutomaGabbieState.LEGGI_GABBIA&&(
edtCodice.value=""),


_isWaiting=!1,

intervalID=setInterval(function(){
refresh();
},6e4),

processTimer();





}

function onCloseCleanup(){

clearInterval(intervalID),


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

















































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmGestioneGabbieSediView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmGestioneGabbieSediView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonTwoCallback()},win;

};									