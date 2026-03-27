









var App=require("/lib/setup").App;

exports.getCenterView=function(){

























































































































































































function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

App.UI.notification.showMessage(win,"Registrazione scondizionato annullata.",function(){













return Ti.API.info("*********************************** frmfotoscond hideCamera *****"),App.settingsManager.setValue("FrmFotoScondizionatiOK",!1),App.settingsManager.setValue("FrmListTipoDanniOK",!1),App.settingsManager.setValue("FrmPesoScondizionatiOK",!1),App.settingsManager.setValue("FrmFotoScondizionatiOK",!1),void App.UI.navController.goBack(3,App.UI.navController.ANIMATION_MODE_FADE);
}));

}

function entCallback(){


if((Ti.API.info("****frmPesoscond premuto ent *****"),!_isWaiting)&&!


m_buttonClicked){







if(Ti.API.info("****frmPesoscond accettato ent *****"),m_buttonClicked=!0,""==txtPeso.value.trim())



return App.UI.notification.showMessage(win,"Prego specificare il peso.",function(){}),void(m_buttonClicked=!1);


if(!App.isNumeric(txtPeso.value))




return App.UI.notification.showMessage(win,"Peso non accettabile.",function(){}),void(m_buttonClicked=!1);


var vl=txtPeso.value.replace(".",",");

if(1<txtPeso.value.split(",").length-1)




return App.UI.notification.showMessage(win,"Peso non accettabile.",function(){}),void(m_buttonClicked=!1);


var tmpVal=parseFloat(txtPeso.value,10);return(
0>=tmpVal?(
App.UI.notification.showMessage(win,"Peso non accettabile.",function(){

}),void(
m_buttonClicked=!1)):void(



App.settingsManager.setValue("FrmIstruzioniOK",!1),


pageWindow=App.createBaseControllerWindow(),

pageWindow.add(getFrmIstruzioniView(!0)),

pageWindow.open(),

m_buttonClicked=!1))}

}



function after_closeIstruzioni(){return(

is_fromEntClick?(
Ti.API.info("****frmPesoscond after_closeIstruzioni  is_fromEntClick= true*****"),

!1===App.settingsManager.getValue("FrmIstruzioniOK")?void
Ti.API.info("****frmPesoscond after_closeIstruzioni  FrmIstruzioniOK= false*****"):(



Ti.API.info("****frmPesoscond after_closeIstruzioni  FrmIstruzioniOK= true*****"),

Ti.API.info("*********************************** frmfotoscond hideCamera *****"),


App.settingsManager.setValue("SelectPesoScond",txtPeso.value),
App.settingsManager.setValue("FrmPesoScondizionatiOK",!0),
App.settingsManager.setValue("FrmFotoScondizionatiOK",!0),
App.settingsManager.setValue("RilevamentoPesoAutomatico",!1),void
App.UI.navController.goBack(3,App.UI.navController.ANIMATION_MODE_FADE))):(




Ti.API.info("****frmPesoscond after_closeIstruzioni  is_fromEntClick= false*****"),

!0===App.settingsManager.getValue("FrmIstruzioniOK")?(
Ti.API.info("****frmPesoscond after_closeIstruzioni  FrmIstruzioniOK= true*****"),


Ti.API.info("*********************************** frmfotoscond hideCamera *****"),


App.settingsManager.setValue("FrmPesoScondizionatiOK",!0),
App.settingsManager.setValue("FrmFotoScondizionatiOK",!0),
App.settingsManager.setValue("RilevamentoPesoAutomatico",!0),void
App.UI.navController.goBack(3,App.UI.navController.ANIMATION_MODE_FADE)):(



Ti.API.info("****frmPesoscond after_closeIstruzioni  FrmIstruzioniOK= false*****"),void
App.settingsManager.setValue("RilevamentoPesoAutomatico",!1))));





}



function VisualizzaInfo(modo){

modo===

App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_MANUAL?(
basebuttonView.setButtonVisibileStatus(4,!1),
lblConferma.visible=!1,
btnImpossibileRicondizionare.visible=!1,
lblTitle.text="",
lblMessage1.text="Prego attendere..",
lblMessage2.text="",
lblMessage1.backgroundColor="transparent",
lblMessage2.backgroundColor="transparent"):modo===


App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_AUTO?(
basebuttonView.setButtonVisibileStatus(4,!1),
lblConferma.visible=!1,
btnImpossibileRicondizionare.visible=!1,
lblTitle.text="",
lblMessage1.text="ATTENZIONE",
lblMessage2.text="il collo deve essere RILEVATO ORA con lo strumento di rilevazione automatica",
lblMessage1.backgroundColor="transparent",
lblMessage2.backgroundColor="transparent"):modo===


App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.CONSEGNARE?(
basebuttonView.setButtonVisibileStatus(4,!0),
lblConferma.visible=!0,
btnImpossibileRicondizionare.visible=!0,
lblTitle.text="Istruzioni da seguire:",
lblMessage1.text="CONSEGNARE",
lblMessage2.text="Ricondizionare e affidare il collo all'autista per la consegna",
lblMessage1.backgroundColor="green",
lblMessage2.backgroundColor="green"):modo===


App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.NON_CONSEGNARE?(
basebuttonView.setButtonVisibileStatus(4,!0),
lblConferma.visible=!0,
btnImpossibileRicondizionare.visible=!1,
lblTitle.text="Istruzioni da seguire:",
lblMessage1.text="NON CONSEGNARE",
lblMessage2.text="Posizionare il collo nell'area scondizionati e attendere lo svincolo dalla sede mittente",
lblMessage1.backgroundColor="orange",
lblMessage2.backgroundColor="orange"):modo===



App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.NON_CONSEGNARE_E_SPUNTARE?(
basebuttonView.setButtonVisibileStatus(4,!0),
lblConferma.visible=!0,
btnImpossibileRicondizionare.visible=!1,
lblTitle.text="Istruzioni da seguire:",
lblMessage1.text="NON CONSEGNARE  E SPUNTARE",
lblMessage2.text="Posizionare il collo nell'area scondizionati, spuntare e attendere lo svincolo dalla sede mittente",
lblMessage1.backgroundColor="red",
lblMessage2.backgroundColor="red"):void 0;




}

function rilevazione_non_avvenuta(){

if(""!=errore)

















return App.settingsManager.setValue("FrmIstruzioniOK",!0),void App.UI.notification.showMessage(win,errore+" Prego procedere con l'elaborazione a video nel TinyTerm.",function(){return null!=pageWindow&&(pageWindow.close(),pageWindow=null),void after_closeIstruzioni()});




}

























































































































































































































































































































































function callPacketMasterReq(modo,timeout){

setTimeout(function(){

var barcodeScondizionato=App.settingsManager.getValue("BarcodeScondizionato");

if(0===modo)




glsPacketMaster.checkProgressStatus(modo,barcodeScondizionato,function(result){


!1==result.status?(
errore="Comunicazione con il server non attiva. Risposta 'ERRORE'",

rilevazione_non_avvenuta()):(


GlsGeneral.WriteLog("-> callPacketMasterReq MODO 1"),
callPacketMasterReq(1,2e3));


},function(result){


errore="Comunicazione con il server non attiva.",

rilevazione_non_avvenuta();

});else









if(15<=nTentativi){



if(!1!=modoManuale)











































return GlsGeneral.WriteLog("-> callPacketMasterReq - modoManuale == true - nTentativi "+nTentativi),void rilevazione_non_avvenuta();if(""==App.settingsManager.getValue("SelectPesoScond").trim())if(""==errore)modo=3,glsPacketMaster.checkProgressStatus(modo,barcodeScondizionato,function(result){return GlsGeneral.WriteLog("-> callPacketMasterReq - onSuccessCallback MODO 3 [OK] - nTentativi "+nTentativi),void App.UI.notification.showMessage(win,"Peso non rilevato. Prego riprovare con l'inserimento del peso.",function(){null!=pageWindow&&(pageWindow.close(),pageWindow=null)})},function(result){return GlsGeneral.WriteLog("-> callPacketMasterReq - onFailureCallback MODO 3 [ERRORE] - nTentativi "+nTentativi),errore="Comunicazione con il server non attiva.",void rilevazione_non_avvenuta()});else return GlsGeneral.WriteLog("-> callPacketMasterReq - MODO 3 [ERRORE] - nTentativi "+nTentativi),void rilevazione_non_avvenuta();


}else

glsPacketMaster.checkProgressStatus(modo,barcodeScondizionato,function(result){



if(!1==result.status)





return GlsGeneral.WriteLog("-> callPacketMasterReq - onSuccessCallback MODO 1 [ERRORE] - nTentativi "+nTentativi),errore="Comunicazione con il server non attiva. Risposta 'ERRORE'",void rilevazione_non_avvenuta();


GlsGeneral.WriteLog("-> callPacketMasterReq - onSuccessCallback MODO 1 [OK] - nTentativi "+nTentativi);


var InfoPeso=glsPacketMaster.ReadInfoPeso(result);
if(!1==modoManuale&&(
App.settingsManager.setValue("SelectPesoScond",InfoPeso.Peso.trim()),

""==App.settingsManager.getValue("SelectPesoScond")))



return++nTentativi,void callPacketMasterReq(1,2e3);




switch(InfoPeso.Istruzione.toUpperCase()){
case"C":
errore="",
comportamento=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.CONSEGNARE;
break;
case"N":
errore="",
comportamento=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.NON_CONSEGNARE;
break;
case"NS":
errore="",
comportamento=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.NON_CONSEGNARE_E_SPUNTARE;
break;
default:
App.settingsManager.setValue("SelectPesoScond",""),
errore="Informazione per scondizionato non disponibile.";}











return nTentativi=15,callPacketMasterReq(3,500),void VisualizzaInfo(comportamento);

},function(result){






return GlsGeneral.WriteLog("-> callPacketMasterReq - onFailureCallback MODO 1 - nTentativi "+nTentativi),errore="Comunicazione con il server non attiva.",void rilevazione_non_avvenuta();
});





},timeout);

}









































































































function getFrmIstruzioniView(fromEntClick){

nTentativi=0,

is_fromEntClick=fromEntClick;var
baseView=Ti.UI.createView({
backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,
layout:"vertical"}),


baseViewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();

baseView.add(baseViewDati),

lblConferma=Ti.UI.createLabel(frmSettings.getLabel3Settings()),
lblConferma.text=App.localeManager.i18n.getString("frmPesoScondizionato.ent"),
lblConferma.visible=!0,
baseViewDati.add(lblConferma);

var ver_view=require("ui/handheld/common/component/appVersion").getAppVersionView();
















































































































return baseViewDati.add(ver_view),dataIn_view=require("ui/handheld/common/component/dataIn").getDataInView(),baseViewDati.add(dataIn_view),lblTitle=Ti.UI.createLabel(frmSettings.getlblMessageSettings()),lblTitle.text="",baseViewDati.add(lblTitle),lblMessage1=Ti.UI.createLabel(frmSettings.getlblMessageSettings()),lblMessage1.text=App.localeManager.i18n.getString("frmPesoScondizionato.lblMessage"),baseViewDati.add(lblMessage1),lblMessage2=Ti.UI.createLabel(frmSettings.getlblMessage2Settings()),lblMessage2.text=App.localeManager.i18n.getString("frmPesoScondizionato.lblMessage2"),baseViewDati.add(lblMessage2),btnImpossibileRicondizionare=Ti.UI.createButton(frmSettings.getbtnLetturaSettings()),btnImpossibileRicondizionare.title=App.localeManager.i18n.getString("frmPesoScondizionato.lblImpossibileRicondizionare"),btnImpossibileRicondizionare.bottom-=40,btnImpossibileRicondizionare.height+=30,baseViewDati.add(btnImpossibileRicondizionare),btnImpossibileRicondizionare.addEventListener("click",function(e){Ti.API.info("**** frmPesoscond premuto ImpossibileRicondizionare*****"),m_buttonClicked||(Ti.API.info("**** frmPesoscond accettato ImpossibileRicondizionarei*****"),m_buttonClicked=!0,App.settingsManager.setValue("ImpossibileRicondizionare",!0),App.settingsManager.setValue("FrmIstruzioniOK",!0),null!=pageWindow&&(pageWindow.close(),pageWindow=null),after_closeIstruzioni(),m_buttonClicked=!1)}),basebuttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView({visible:!1},{visible:!0},{visible:!1},{visible:!1},{visible:!1},null,function(){Ti.API.info("**** frmPesoscond premuto ent pulsantiera frmIstruzioni*****"),m_buttonClicked||(Ti.API.info("**** frmPesoscond accettato ent pulsantiera frmIstruzioni*****"),m_buttonClicked=!0,comportamento!=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_AUTO&&comportamento!=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_MANUAL&&(App.settingsManager.setValue("FrmIstruzioniOK",!0),null!=pageWindow&&(pageWindow.close(),pageWindow=null),after_closeIstruzioni()),m_buttonClicked=!1)},null,null,null),baseView.add(basebuttonView),fromEntClick?(btnImpossibileRicondizionare.visible=!1,comportamento=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_MANUAL):(btnImpossibileRicondizionare.visible=!1,comportamento=App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_AUTO),modoManuale=comportamento==App.glsGlobal.TagModoVisualizzaIstruzioniScondizionati.WAIT_SOCKET_RESPONSE_MANUAL,VisualizzaInfo(comportamento),GlsGeneral.WriteLog("-> callPacketMasterReq MODO 0"),callPacketMasterReq(0,500),baseView;
}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),fTipoDanni=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),ObjSocket=require("/gls_moduli/GlsSocketCallback").createTiSocket(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),glsPacketMaster=require("/gls_moduli/GlsPacketMaster").createPacketMaster(),modoManuale="",pageWindow=null,dataIn_view=null,m_buttonClicked=!1,actWin=null,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmPesoScondizionatoView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmPesoScondizionato.label1"),viewDati.add(label1);var lblLunghezza=Ti.UI.createLabel(frmSettings.getlblLunghezzaSettings());lblLunghezza.text=App.localeManager.i18n.getString("frmPesoScondizionato.lblLunghezza"),viewDati.add(lblLunghezza);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmPesoScondizionato.esc");var sem=null;if(!0===App.byod_release){label2.top+=30;var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmPesoScondizionato.ent"),label3.visible=!0,viewDati.add(label3);var txtPeso=Ti.UI.createTextField(frmSettings.getTxtPesoSettings());txtPeso.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("numbersonly",!0,null,!0,!0),txtPeso.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(txtPeso),keyboard.show())}),viewDati.add(txtPeso);var lblInfo=Ti.UI.createLabel(frmSettings.getlblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmPesoScondizionato.lblRilevatore"),viewDati.add(lblInfo);var btnLettura=Ti.UI.createButton(frmSettings.getbtnLetturaSettings());btnLettura.title=App.localeManager.i18n.getString("frmPesoScondizionato.btnRilevatoreAutomatico"),viewDati.add(btnLettura),btnLettura.addEventListener("click",function(){_isWaiting||m_buttonClicked||(actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){glsPacketMaster.checkConnectivity(function(){GlsGeneral.WriteLog("Attivazione PacketMaster - connessione ATTIVA"),App.settingsManager.setValue("FrmIstruzioniOK",!1),pageWindow=App.createBaseControllerWindow(),pageWindow.add(getFrmIstruzioniView(!1)),pageWindow.open(),actWin.hide(),actWin.closeAsModal(),actWin=null,m_buttonClicked=!1},function(){GlsGeneral.WriteLog("Attivazione PacketMaster - connessione NON ATTIVA"),Ti.App.Properties.setBool("FrmIstruzioniOK",!1),glsPacketMaster.showNoConnessionePackMasterMessage(win,function(){return GlsGeneral.WriteLog("Attivazione PacketMaster - utente NON avvia chiamata PacketMaster con connessione NON ATTIVA"),actWin.hide(),actWin.closeAsModal(),actWin=null,void(m_buttonClicked=!1)})})},1e3)}))}),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),txtPeso.blur()});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),comportamento="";;var lblConferma,lblTitle,lblMessage1,lblMessage2,btnImpossibileRicondizionare,basebuttonView,socket_timer_enabled=!0,socket_timer_working=!1,errore="",XmlMessage="",ResultSocket="",TagValue="",nTentativi=0,is_fromEntClick=!1,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmPesoScondizionatoView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

intervalID=setInterval(function(){
refresh();
},6e4),

battery&&(

battery.startMonitoring(),

battery.refresh()),



_isWaiting=!1;

}

function onCloseCleanup(){

battery&&

battery.stopMonitoring(),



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


!0==App.settingsManager.getValue("bDataOn")?(
dataIn.setDataInYes(),
dataIn_view&&
dataIn_view.setDataInYes()):(


dataIn.setDataInNo(),
dataIn_view&&
dataIn_view.setDataInNo()),



battery&&

battery.refresh();


}catch(exception){

}

}var intervalID=-1,socket_timer_ID=-1;;;

}






































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmPesoScondizionatoView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmPesoScondizionatoView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};