









var App=require("/lib/setup").App;


exports.getCenterView=function(){




































































































































































































































































































































function createRowServizi(servizio,dataprev,noteservizio){var

foreColor="black",

row_backgroundColor="white",

viewRow=Ti.UI.createView({
left:0,
width:568,
backgroundColor:row_backgroundColor,
layout:"horizontal",
height:28,
touchEnabled:!1}),


labelServizio_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:14},

color:"black",
text:servizio,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:135,
height:28,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelServizio_row);

var lblSpace=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace);

var labelDataPrev_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:14},

color:"black",
text:dataprev,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:85,
height:28,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelDataPrev_row);

var lblSpace2=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace2);

var labelNoteServizio_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:14},

color:"black",
text:noteservizio,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:300,
height:28,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelNoteServizio_row);

var lblSpace3=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});



return viewRow.add(lblSpace3),viewRow;
}










function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

null==sub_view?(








!App.missing(dolphinBarcodeReader)&&(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),



ObjSocket.CloseSocket(),

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
})):(viewDati.remove(sub_view),sub_view=null,buttonView.getButton(1).visible=!0,barcode2D&&(buttonView.getButton(2).visible=!0),buttonView.getButton(3).visible=!0),



m_buttonClicked=!1);
}


















function OneCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

viewDati.remove(sub_view),

null==sub_view&&(
sub_view=VIEW_GIACENZA,
viewDati.add(sub_view),
buttonView.getButton(1).visible=!1,
buttonView.getButton(2).visible=!1,
buttonView.getButton(3).visible=!1),


m_buttonClicked=!1);
}



function TwoCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

viewDati.remove(sub_view),

null==sub_view&&(
sub_view=VIEW_2DINFO,
viewDati.add(sub_view),
buttonView.getButton(1).visible=!1,
buttonView.getButton(2).visible=!1,
buttonView.getButton(3).visible=!1),


m_buttonClicked=!1);
}



function ThreeCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

null==sub_view&&(
sub_view=VIEW_STORICO,
viewDati.add(sub_view),
buttonView.getButton(1).visible=!1,
buttonView.getButton(2).visible=!1,
buttonView.getButton(3).visible=!1),


m_buttonClicked=!1);
}











































































































function VisualizzaInfoDettagli(barcode,sCodice){

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
actWin.openAsModal(function(){

setTimeout(function(){

GestioneXML.GetInfoBarcode(barcode,function(e){


















if(null!=sub_view&&(viewDati.remove(sub_view),sub_view=null),m_buttonClicked=!1,b_barcodeReadEnabled=!0,actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),lblInfoSpedizione.text=GestioneXML.FormatBarcode(barcode),"ERRORE"===e||"NOTCONNECTED"===e)

Titanium.API.info("NOT OK - Comunicazione socket con server GLS non attiva. GetInfoBarcode:"+barcode),

App.UI.notification.showMessage(win,"Comunicazione socket con server GLS non attiva.",function(){

});else

{
Titanium.API.info("OK - Comunicazione socket con server GLS attiva. GetInfoBarcode:"+barcode);
var InfoSped=e;

lblConsegna_Prevista.text=GestioneXML.XFormatData(InfoSped.DataPrevistaConsegna,1),

0<InfoSped.Storico.length?(
lblConsegna_Ultima.text=GestioneXML.XFormatData(InfoSped.Storico[InfoSped.Storico.length-1].Data,1),
lblConsegna_Codice.text=GlsUtil.RiempiZeroSx(parseInt(InfoSped.Storico[InfoSped.Storico.length-1].Codice,10),2),
lblConsegna_Descrizione.text=InfoSped.Storico[InfoSped.Storico.length-1].Descrizione.trim()):(

lblConsegna_Ultima.text="",
lblConsegna_Codice.text="",
lblConsegna_Descrizione.text=""),


""===lblConsegna_Codice.text&&(
lblConsegna_Codice.text="00"),


lblColli_colli.text=InfoSped.Colli,
lblColli_letti.text=InfoSped.ColliLetti,


lblColli_letti.backgroundColor=parseInt(InfoSped.Colli,10)===parseInt(InfoSped.ColliLetti,10)?"green":

"red",


lblColli_codiceAutista.text=InfoSped.CodiceAutista,
lblColli_nomeAutista.text=InfoSped.NomeAutista,

""==InfoSped.ImpAss.trim()||"0.0"==InfoSped.ImpAss.trim()?(
lblAssegno_Importo.text="",
lblAssegno_ModalitaIncasso.text=""):(

lblAssegno_Importo.text="\u20AC "+App.formatFloat(InfoSped.ImpAss,2),
lblAssegno_ModalitaIncasso.text=InfoSped.ModInc),



lblPesiMisure_Peso.text=""==InfoSped.PesoCollo.trim()||"0.0"==InfoSped.PesoCollo.trim()?"":

"kg "+App.formatFloat(InfoSped.PesoCollo,1),



lblPesiMisure_Volume.text=""==InfoSped.VolumeCollo.trim()||"0.0"==InfoSped.VolumeCollo.trim()?"":

App.formatFloat(InfoSped.VolumeCollo,1),



rows=[],

serviziTableView.setData(rows);

for(var


row,counter=0,ln=InfoSped.ListaServizi.length;counter<ln;counter++)row=Titanium.UI.createTableViewRow({
height:28,
width:Ti.UI.SIZE,
backgroundColor:"#FFD900",
backgroundSelectedColor:"#FFD900",
focusable:!0}),


row.add(createRowServizi(InfoSped.ListaServizi[counter].Servizio.toLowerCase(),GestioneXML.XFormatData(InfoSped.ListaServizi[counter].DataPre,1),InfoSped.ListaServizi[counter].Note.toLowerCase())),

rows.push(row);


serviziTableView.setData(rows),



buttonView.getButton(1).visible=!0,
viewGiacenza.VisualizzaInfoGiacenza(barcode,InfoSped),



sCodice.length>=glsGlobal.LENGTH_BARCODE_2D?(
barcode2D=!0,
buttonView.getButton(2).visible=!0,
view2DInfo.VisualizzaInfo2DBarcode(barcode,sCodice)):(

barcode2D=!1,
buttonView.getButton(2).visible=!1),


buttonView.getButton(3).visible=!0,
viewStorico.VisualizzaInfoStorico(barcode,InfoSped);

}
});

},3e3);
});

}

function barcodeReadSuccessCallback(e){






if(m_buttonClicked=!0,Titanium.API.info("#################################   in frmRichiestaInfo_Dettagli e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),GlsGeneral.WriteLog("OK - RichiestaInfo_Dettagli, lettura barcode "+e.barcodeData),!!b_barcodeReadEnabled){



try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}




if(sCodice=e.barcodeData,1<sCodice.length){

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),

b_barcodeReadEnabled=!1;

var barcode=GlsGeneral.CheckCodice(sCodice);

if(""===barcode)











return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Barcode non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),m_buttonClicked=!1,b_barcodeReadEnabled=!0,void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});

objGestioneNotificheLED.notifySUCCESS(),

VisualizzaInfoDettagli(barcode,sCodice);
}}

}

function barcodeReadFailureCallback(e){
Titanium.API.info("#################################   in frmRichiestaInfo_Dettagli e barcodeReadFailureCallback  per barcode     #################################");
}

function barcodeinitFailureCallback(e){
Titanium.API.info("#################################   in frmRichiestaInfo_Dettagli  barcodeinitFailureCallback   #################################");
}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,ObjSocket=require("/gls_moduli/GlsSocketCallback").createTiSocket(),barcode2D=!1,objGestioneNotificheLED=null,dolphinBarcodeReader=null,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmRichiestaInfo_DettagliView_Settings").createSettingsManager(),lblInfoSpedizione=Ti.UI.createLabel(frmSettings.getlblInfoSpedizioneSettings());viewDati.add(lblInfoSpedizione);var lblTitle1=Ti.UI.createLabel(frmSettings.getlblTitle1Settings());lblTitle1.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.lblTitle1"),viewDati.add(lblTitle1);var label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label1"),viewDati.add(label1);var label17=Ti.UI.createLabel(frmSettings.getLabel17Settings());label17.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label17"),viewDati.add(label17);var label18=Ti.UI.createLabel(frmSettings.getLabel18Settings());label18.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label18"),viewDati.add(label18);var label19=Ti.UI.createLabel(frmSettings.getLabel19Settings());label19.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label19"),viewDati.add(label19);var lblConsegna_Prevista=Ti.UI.createLabel(frmSettings.getLabelConsegna_previstaSettings());viewDati.add(lblConsegna_Prevista);var lblConsegna_Ultima=Ti.UI.createLabel(frmSettings.getlabelConsegna_ultimaSettings());viewDati.add(lblConsegna_Ultima);var lblConsegna_Codice=Ti.UI.createLabel(frmSettings.getlabelConsegna_codiceSettings());viewDati.add(lblConsegna_Codice);var lblConsegna_Descrizione=Ti.UI.createLabel(frmSettings.getlabelConsegna_descrizioneSettings());viewDati.add(lblConsegna_Descrizione);var lblTitle2=Ti.UI.createLabel(frmSettings.getlblTitle2Settings());lblTitle2.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.lblTitle2"),viewDati.add(lblTitle2);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label3"),viewDati.add(label3);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label2"),viewDati.add(label2);var label4=Ti.UI.createLabel(frmSettings.getLabel4Settings());label4.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label4"),viewDati.add(label4);var label23=Ti.UI.createLabel(frmSettings.getLabel23Settings());label23.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label23"),viewDati.add(label23);var lblColli_colli=Ti.UI.createLabel(frmSettings.getlblColli_colliSettings());viewDati.add(lblColli_colli);var lblColli_letti=Ti.UI.createLabel(frmSettings.getlblColli_lettiSettings());viewDati.add(lblColli_letti);var lblColli_codiceAutista=Ti.UI.createLabel(frmSettings.getlblColli_CodiceAutistaSettings());viewDati.add(lblColli_codiceAutista);var lblColli_nomeAutista=Ti.UI.createLabel(frmSettings.getlblColli_NomeAutistaSettings());viewDati.add(lblColli_nomeAutista);var lblTitle3=Ti.UI.createLabel(frmSettings.getlblTitle3Settings());lblTitle3.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.lblTitle3"),viewDati.add(lblTitle3);var lblTitle4=Ti.UI.createLabel(frmSettings.getlblTitle4Settings());lblTitle4.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.lblTitle4"),viewDati.add(lblTitle4);var label12=Ti.UI.createLabel(frmSettings.getlabel12Settings());label12.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label12"),viewDati.add(label12);var label27=Ti.UI.createLabel(frmSettings.getlabel27Settings());label27.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label27"),viewDati.add(label27);var lblAssegno_Importo=Ti.UI.createLabel(frmSettings.getlblAssegno_ImportoSettings());viewDati.add(lblAssegno_Importo);var lblAssegno_ModalitaIncasso=Ti.UI.createLabel(frmSettings.getlblAssegno_ModalitaIncassoSettings());viewDati.add(lblAssegno_ModalitaIncasso);var lblTitle5=Ti.UI.createLabel(frmSettings.getlblTitle5Settings());lblTitle5.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.lblTitle5"),viewDati.add(lblTitle5);var label16=Ti.UI.createLabel(frmSettings.getlabel16Settings());label16.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label16"),viewDati.add(label16);var label15=Ti.UI.createLabel(frmSettings.getlabel15Settings());label15.text=App.localeManager.i18n.getString("frmRichiestaInfo_Dettagli.label15"),viewDati.add(label15);var lblPesiMisure_Peso=Ti.UI.createLabel(frmSettings.getlblPesiMisure_PesoSettings());viewDati.add(lblPesiMisure_Peso);var lblPesiMisure_Volume=Ti.UI.createLabel(frmSettings.getlblPesiMisure_VolumeSettings());viewDati.add(lblPesiMisure_Volume);var scrollView=Ti.UI.createScrollView({showHorizontalScrollIndicator:!0,backgroundColor:"white",scrollingEnabled:!0,left:0,right:0,top:240,height:70,scrollType:"horizontal",layout:"vertical",contentHeight:Ti.UI.SIZE,contentWidth:Ti.UI.SIZE}),row_header_fontsize=15,row_header_height=22,labelServizio_width=135,labelDataPrev_width=85,labelNoteServizio_width=300,viewHeader=Ti.UI.createView({left:0,width:5+labelServizio_width+11+5+labelDataPrev_width+11+5+labelNoteServizio_width+11,backgroundColor:"gray",layout:"horizontal",height:row_header_height}),labelServizio=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Servizio",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelServizio_width,height:row_header_height});viewHeader.add(labelServizio);var lblSpace=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace);var labelDataprev=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Data prev.",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelDataPrev_width,height:row_header_height});viewHeader.add(labelDataprev);var lblSpace2=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace2);var labelNoteServizio=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Note Servizio",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelNoteServizio_width,height:row_header_height});viewHeader.add(labelNoteServizio);var lblSpace3=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace3),scrollView.add(viewHeader),scrollView.add(Ti.UI.createView({height:1,backgroundColor:"black",left:0,right:0}));var serviziTableView=Titanium.UI.createTableView({backgroundColor:"white",left:0,right:0,top:0,bottom:0});scrollView.add(serviziTableView),viewDati.add(scrollView);var infoView=Ti.UI.createView({left:0,right:0,top:240,height:70,backgroundColor:"transparent",bubbleParent:!0}),labelLeft=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:60,fontWeight:"bold"},color:"gray",backgroundColor:"transparent",left:5,text:"<"}),labelRight=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:60,fontWeight:"bold"},color:"gray",backgroundColor:"transparent",right:5,text:">"});infoView.add(labelLeft),infoView.add(labelRight),viewDati.add(infoView);var animationOpacity=Ti.UI.createAnimation({opacity:0,duration:2e3}),onAnimationOpacity=function(){viewDati.remove(infoView),infoView=null};animationOpacity.addEventListener("complete",onAnimationOpacity),infoView.animate(animationOpacity);var rows=[],row_height=28,row_fontsize=14;;var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1,EscActWin=null,viewGiacenza=require("ui/handheld/android/component/frmRichiestaInfo_GiacenzaView").createGiacenzaView(),view2DInfo=require("ui/handheld/android/component/frmRichiestaInfo_2DInfoView").create2DInfoView(),viewStorico=require("ui/handheld/android/component/frmRichiestaInfo_StoricoView").createInfoStoricoView(),VIEW_GIACENZA=viewGiacenza.getCenterView(),VIEW_2DINFO=view2DInfo.getCenterView(),VIEW_STORICO=viewStorico.getCenterView(),sub_view=null;;;;



dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),

dolphinBarcodeReader.registerCallbacks({
barcodereadsuccess:barcodeReadSuccessCallback,
barcodereadfailure:barcodeReadFailureCallback,
initfailure:barcodeinitFailureCallback});


var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,OneCallback,TwoCallback,ThreeCallback);
win.add(buttonView),

buttonView.getButton(1).visible=!1,
buttonView.getButton(2).visible=!1,
buttonView.getButton(3).visible=!1;var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmRichiestaInfo_Dettagli_View page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

b_barcodeReadEnabled=!0;

}


function onCloseCleanup(){

}var intervalID=-1;;;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmRichiestaInfo_DettagliView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmRichiestaInfo_DettagliView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};