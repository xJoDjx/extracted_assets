var









App=require("/lib/setup").App,
GoodParcel=require("/gls_moduli/GoodParcel").createGoodParcel(),
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){




















































































































































function LetturaAssAutista_Tag0_secondStep(onCompletedCallback){



var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),sRecord=fDati.DbTextRecord(lRecord),fDati.DbTextClose(),""==sRecord.trim())








return void App.UI.notification.showMessage(win,"Nessun autista letto dalla tabella",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});


sStartLinea="***";
var res=GlsGeneral.LeggiAutista(sRecord);

sDescrizioneAutista=res.sDescrizione,
sCodiceAutista=res.sCodice,

labelAutistaDescrizione.text=sDescrizioneAutista,
App.settingsManager.setValue("sAssAutistaEdtCodiceTag","1"),
SetForm(),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);



}

function addSpedToCheckOnEsc(codice_autista,barcode){

codice_autista=parseInt(codice_autista,10),(

9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&

glsCheckAssignment.addSpedToCheck(codice_autista.toString(),barcode);



}

function getBaseCodeFromMulticolloBarcode(barcode){

var base=GlsUtil.Left(barcode,11).toLowerCase();

return base;
}



function checkShop(sCodice,sCodiceAutista,response,onCompletedCallback){var






shipmentID=getBaseCodeFromMulticolloBarcode(sCodice),
barcode=sCodice,
n_of_packages=1,
weight=glsCheckAssignment.getPeso(response),
length=glsCheckAssignment.getLung(response),
depth=glsCheckAssignment.getProf(response),
height=glsCheckAssignment.getAlt(response),
p_v=glsCheckAssignment.getPv(response),
ca=glsCheckAssignment.isContrassegno(response),
plus=glsCheckAssignment.isPlus(response),
sprinterArray=[],
insuranceArray=[],

sprinter=glsCheckAssignment.getSprinterToNotify(response);

if(0<sprinter.length)
for(var counter=0,ln=sprinter.length;counter<ln;counter++)
sprinterArray.push({sprinterCode:sprinter[counter]});



var insur=glsCheckAssignment.getAssicurazioniAsArray(response);

if(0<insur.length)
for(var counter=0,ln=insur.length;counter<ln;counter++)
insuranceArray.push({insuranceCode:insur[counter]});



GlsCheckShop.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,function(resultShop){

var sTipoLettura=App.settingsManager.getValue("sTipoLettura");
GlsGeneral.WriteLog("Controllo CHECK LIMITI SHOP AVVENUTO per barcode "+sCodice+" e autista "+sCodiceAutista.toString()+" con risposta "+resultShop.code),
labelSocket.text="";

var Now=App.getDateTimeObject();



if(sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,"231"==resultShop.code){return(


""==App.settingsManager.getValue("sPunto")?void




























































fuoriTuttiMessageManager.showShopBlockingSedeMessage(win,"stop",resultShop.description,"9002",function(){
















return GlsGeneral.WriteLog("Controllo CHECK LIMITI - Code 231 - Assegnazione autista 9002"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9002"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));
}):void fuoriTuttiMessageManager.showShopBlockingPuntoMessage(win,"stop",resultShop.description,"9102","9202","9302",function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9102"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9202"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9302"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))}));





return;
}

if("232"==resultShop.code)







































return void fuoriTuttiMessageManager.showOkNoMessage(win,"alert",resultShop.description,function(){GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)},function(){GlsGeneral.AppendiRecord("A"+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)});





GlsGeneral.WriteLog("Controllo CHECK LIMITI SHOP - codice "+resultShop.code);

var Now=App.getDateTimeObject();

















return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));


},function(message){

var sTipoLettura=App.settingsManager.getValue("sTipoLettura");
GlsGeneral.WriteLog("Controllo CHECK LIMITI SHOP FALLITO per barcode "+sCodice+" e autista "+sCodiceAutista.toString()),

labelSocket.text="Comunicazione con server per\r\nCHECK SHOP NON ATTIVA";

var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,


GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!0),
!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


});


}



function checkFlexDelivery(sCodice,sCodiceAutista,response,onCompletedCallback){






glsCheckFlexDelivery.checkProgressStatus(sCodiceAutista.toString(),sCodice,function(result){

var sTipoLettura=App.settingsManager.getValue("sTipoLettura");



if(GlsGeneral.WriteLog("Controllo Flex Delivery AVVENUTO per barcode "+sCodice+" e autista "+sCodiceAutista.toString()+" con risposta Progress "+JSON.stringify(result)),labelSocket.text="",""==result.TipoRisposta){

if(glsCheckAssignment.isShop(response))
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta vuota - Chiamata CheckShop"),

checkShop(sCodice,sCodiceAutista,response,onCompletedCallback);else
{
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta vuota");
var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,


GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!0),
!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


}

return;
}


if("DPM1"==result.TipoRisposta.toUpperCase()){


var Now=App.getDateTimeObject();






















































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPM1 - Sede"),fuoriTuttiMessageManager.showDataPrenotazioneSedeMessage(win,"stop",result.Risposta,"9074",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPM1 - Sede - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPM1 - Punto"),fuoriTuttiMessageManager.showDataPrenotazionePuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPM1 - Punto - Assegnazione a codice 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPM1 - Punto - Assegnazione a codice 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPM1 - Punto - Assegnazione a codice 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}


if("DPC2"==result.TipoRisposta.toUpperCase())
































return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC2"),void fuoriTuttiMessageManager.showSvincolatoConsegnareOggiMessage(win,"alert",result.Risposta,sCodiceAutista.toString(),function(){if(glsCheckAssignment.isShop(response))GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC2 - Chiamata CheckShop"),checkShop(sCodice,sCodiceAutista,response,onCompletedCallback);else{GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC2 - Sede - Assegnazione autista "+sCodiceAutista);var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}});



if("DPC3"==result.TipoRisposta.toUpperCase()){

GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3");


var Now=App.getDateTimeObject();






















































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3 - Sede"),fuoriTuttiMessageManager.showDataPrenotazioneSedeMessage(win,"stop",result.Risposta,"9009",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3 - Sede - Assegnazione autista 9009"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9009"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3 - Punto"),fuoriTuttiMessageManager.showDataPrenotazionePuntoMessage(win,"stop",result.Risposta,"9109","9209","9309",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3 - Punto - Assegnazione autista 9109"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9109"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3 - Punto - Assegnazione autista 9209"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9209"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta DPC3 - Punto - Assegnazione autista 9309"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9309"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("PFD1"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1");


var Now=App.getDateTimeObject();








































































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Sede"),fuoriTuttiMessageManager.showPuntoRitiroFDSedeMessage(win,"stop",result.Risposta,"9001",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Sede - Assegnazione autista 9001"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9001"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Punto"),fuoriTuttiMessageManager.showPuntoRitiroFDSedeMessage(win,"stop",result.Risposta,"9101","9201","9301","9501",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Punto - Assegnazione autista 9101"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9101"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Punto - Assegnazione autista 9201"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9201"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Punto - Assegnazione autista 9301"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9301"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PFD1 - Punto - Assegnazione autista 9501"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9501"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("PSH1"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH1");

var Now=App.getDateTimeObject();

















































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showOkNoMessage(win,"alert",result.Risposta,function(){glsCheckAssignment.isShop(response)?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH1 - Chiamata CheckShop"),checkShop(sCodice,sCodiceAutista,response,onCompletedCallback)):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH1 - Assegnazione autista "+sCodiceAutista),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH1 - Non assegnazione solo lettura"),GlsGeneral.AppendiRecord("A"+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)});
}

if("PSH2"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH2");

var Now=App.getDateTimeObject();






























return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showOkMultilineMessage(win,"alert",result.Risposta,function(){glsCheckAssignment.isShop(response)?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH2 - Assegnazione autista - Chiamata CheckShop"),checkShop(sCodice,sCodiceAutista,response,onCompletedCallback)):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta PSH2 - Assegnazione autista "+sCodiceAutista),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0))});
}



if("RIF1"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1");


var Now=App.getDateTimeObject();






















































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1 - Sede"),fuoriTuttiMessageManager.showRifiutatoSedeMessage(win,"stop",result.Risposta,"9074",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1 - Punto - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1 - Punto"),fuoriTuttiMessageManager.showRifiutatoPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1 - Punto - Assegnazione autista 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1 - Punto - Assegnazione autista 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF1 - Punto - Assegnazione autista 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("RIF2"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2");


var Now=App.getDateTimeObject();























































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2 - Sede"),fuoriTuttiMessageManager.showRifiutatoSedeMessage(win,"stop",result.Risposta,"9074",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2 - Sede - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2 - Punto"),fuoriTuttiMessageManager.showRifiutatoPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2 - Punto - Assegnazione autista 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2 - Punto - Assegnazione autista 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta RIF2 - Punto - Assegnazione autista 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("NIN1"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NIN1");

var Now=App.getDateTimeObject();











































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showOkNoMessage(win,"alert",result.Risposta,function(){GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NIN1 - Assegnazione autista "+sCodiceAutista),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)},function(){GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NIN1 - Non assegno solo lettura"),GlsGeneral.AppendiRecord("A"+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)});
}

if("NIN2"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NIN2");

var Now=App.getDateTimeObject();





























return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showOkMultilineMessage(win,"alert",result.Risposta,function(){glsCheckAssignment.isShop(response)?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NIN2 - Assegnazione autista - Chiamata CheckShop"),checkShop(sCodice,sCodiceAutista,response,onCompletedCallback)):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NIN2 - Assegnaziona autista "+sCodiceAutista),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0))});
}

if("NSP1"==result.TipoRisposta.toUpperCase()){


GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSP1");

var Now=App.getDateTimeObject();

















return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));
}

if("NSD1"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1");



var Now=App.getDateTimeObject();






















































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1 - Sede"),fuoriTuttiMessageManager.showNessunoSvincoloDopoSedeMessage(win,"stop",result.Risposta,"9074","OK, FATTO",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1 - Sede - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1 - Punto"),fuoriTuttiMessageManager.showNessunoSvincoloDopoPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1 - Punto - Assegnazione autista 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1 - Punto - Assegnazione autista 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD1 - Punto - Assegnazione autista 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("NSD2"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2");


var Now=App.getDateTimeObject();






















































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2 - Sede"),fuoriTuttiMessageManager.showNessunoSvincoloDopoSedeMessage(win,"stop",result.Risposta,"9074","OK, CAPITO",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2 - Sede - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2 - Punto"),fuoriTuttiMessageManager.showNessunoSvincoloDopoPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2 - Punto - Assegnazione autista 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2 - Punto - Assegnazione autista 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD2 - Punto - Assegnazione autista 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("NSD3"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3");


var Now=App.getDateTimeObject();






















































































return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void(""==App.settingsManager.getValue("sPunto")?(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3 - Sede"),fuoriTuttiMessageManager.showNessunoSvincoloDopoSedeMessage(win,"stop",result.Risposta,"9074","OK, CAPITO",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3 - Sede - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})):(GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3 - Punto"),fuoriTuttiMessageManager.showNessunoSvincoloDopoPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3 - Punto - Assegnazione autista 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3 - Punto - Assegnazione autista 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD3 - Punto - Assegnazione autista 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})));
}

if("NSD4"==result.TipoRisposta.toUpperCase()){
GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD4");


var Now=App.getDateTimeObject();


if(sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,"9000"<sCodiceAutista)

""==App.settingsManager.getValue("sPunto")?


























































fuoriTuttiMessageManager.showNessunoSvincoloDopoSedeMessage(win,"stop",result.Risposta,"9074","OK, FATTO",function(){
















return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD4 - Sede - Assegnazione autista 9074"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));
}):fuoriTuttiMessageManager.showNessunoSvincoloDopoPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD4 - Punto - Assegnazione autista 9174"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD4 - Punto - Assegnazione autista 9274"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.WriteLog("Controllo Flex Delivery - TipoRisposta NSD4 - Punto - Assegnazione autista 9374"),GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});else






return void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));


}

},function(result){


var sTipoLettura=App.settingsManager.getValue("sTipoLettura");
GlsGeneral.WriteLog("Controllo FlexDelivery FALLITO per barcode "+sCodice+" e autista "+sCodiceAutista.toString()),

labelSocket.text="Comunicazione socket con server NON ATTIVA";

var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,


GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!0),
!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);



});

}

function LetturaAssAutistaCheckAssignment(sCodice,onCompletedCallback){

var tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

if("0"==tag){



"Checked"===App.settingsManager.getValue("sFlagAssAutista")&&(
edtCodice.value=sCodice.trim()),


edtCodice.value=GlsUtil.Mid(edtCodice.value+"    ",1,4);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),lRecord=fDati.DbTextFind(edtCodice.value,1),fDati.DbTextClose(),0>=lRecord)








return void App.UI.notification.showMessage(win,"Codice autista "+edtCodice.value+" non trovato.",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});




glsDisguidiMulticollo.clearBarcodeMulticolloAlreadyRead(),
GlsGeneral.WriteLog("Cancellata cache multicollo per disguidi");var

codAut=edtCodice.value.trim(),
intAut=parseInt(codAut,10);




!0==App.settingsManager.getValue("sFlagAccessoConSim")&&(9e3>intAut||9001==intAut||9101==intAut||9201==intAut||9301==intAut||9400<=intAut&&9499>=intAut)?

ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){


LetturaAssAutista_Tag0_secondStep(onCompletedCallback);

},function(){


App.UI.notification.showDialog(win,"Attenzione: comunicazione con il server per verifica mancanza documenti ROD non attiva!\r\nProcedere ugualmente con assegnazione autista?",function(){

labelSocket.text="Comunicazione con server per verifica mancanza documenti Rod NON ATTIVA",

LetturaAssAutista_Tag0_secondStep(onCompletedCallback);

},function(){


"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);


});

}):

9074==intAut&&!0==App.settingsManager.getValue("sFlagAccessoConSim")?

ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){


LetturaAssAutista_Tag0_secondStep(onCompletedCallback);

},function(){

App.UI.notification.showDialog(win,"Attenzione: comunicazione con il server per verifica data prenotazione GDO non attiva!\r\nProcedere ugualmente con assegnazione autista?",function(){

labelSocket.text="Comunicazione con server per verifica data prenotazione GDO NON ATTIVA",

LetturaAssAutista_Tag0_secondStep(onCompletedCallback);

},function(){


"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);


});

}):

9005==intAut||9105==intAut||9205==intAut||9305==intAut||9705==intAut?

ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){


LetturaAssAutista_Tag0_secondStep(onCompletedCallback);

},function(){



App.UI.notification.showDialog(win,"Attenzione: comunicazione con il server per gestione scondizionati non attiva!\r\nProcedere ugualmente con l'attivit\xE0?",function(){

labelSocket.text="Comunicazione con server gestione scondizionati NON ATTIVA",

LetturaAssAutista_Tag0_secondStep(onCompletedCallback);

},function(){


"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);


});

}):(


labelSocket.text="",

LetturaAssAutista_Tag0_secondStep(onCompletedCallback));




}else{



var codiceAutAss=parseInt(sCodiceAutista.trim(),10);



if(sCodice=GlsGeneral.CheckCodice(sCodice),""===sCodice)







return void App.UI.notification.showMessage(win,"Barcode non valido.",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});




if("9005"==sCodiceAutista||"9105"==sCodiceAutista||"9205"==sCodiceAutista||"9305"==sCodiceAutista||"9705"==sCodiceAutista){


var fScondLettiDelGiorno=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fScondLettiDelGiorno.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLASCONDLETTIDELGIORNO);
var ret_fdati=fScondLettiDelGiorno.DbTextFind(sCodice,21);


if(fScondLettiDelGiorno.DbTextCloseOnly(),0<ret_fdati)







return void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});


var fTipoDanni=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fTipoDanni.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLATIPODANNI);
var numRecords=fTipoDanni.DbTextRecordCount();


if(fTipoDanni.DbTextCloseOnly(),0>=numRecords)







return void App.UI.notification.showMessage(win,"Tabella tipologia danno non presente. Per poter effettuare l'operazione, procedere prima con la ricezione delle tabelle.",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});




App.settingsManager.setValue("ImpossibileRicondizionare",!1),
App.settingsManager.setValue("RilevamentoPesoAutomatico",!1),
App.settingsManager.setValue("SelectTipoDanno",""),
App.settingsManager.setValue("SelectPesoScond",""),

App.settingsManager.setValue("BarcodeScondizionato",sCodice),


App.settingsManager.setValue("FrmListTipoDanniOK",!1);var

pageWindow=App.createBaseControllerWindow(),

pageController=App.createController("ui/handheld/android/controller/frmListaTipoDanniScreenWindow",pageWindow,{
params:{
modeType:"utilita"}});



Ti.App.Properties.setString("goto_listadanni","goto_listadanni"),
App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);

}else{


sTipoLettura=App.settingsManager.getValue("sTipoLettura");
var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),ret_fdati=fDati.DbTextFind(sTipoLettura+sCodice,1),fDati.DbTextClose(),0<ret_fdati)








return void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});






if("9999"==sCodiceAutista){

var Now=App.getDateTimeObject();

















return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));
}



if("9006"==sCodiceAutista||"9106"==sCodiceAutista||"9206"==sCodiceAutista||"9306"==sCodiceAutista){var


lt=glsDisguidiMulticollo.getBarcodeMulticolloAlreadyRead(),

alreadyRead=glsDisguidiMulticollo.isBarcodeMulticolloAlreadyRead(sCodice);


if(GlsGeneral.WriteLog("Controllo lettura multicollo disguidi per codice "+sCodice+" - risultato "+alreadyRead),!0==alreadyRead){

GlsGeneral.WriteLog("Controllo lettura multicollo disguidi per codice "+sCodice+" - una multicollo gi\xE0 letta - nessuna foto richiesta - proseguo");



var Now=App.getDateTimeObject();

















return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));

}














































































































































return void fuoriTuttiMessageManager.showDisguidoFotoObbligatoriaMessage(win,function(){function onCloseFoto1(){if(Ti.App.Properties.hasProperty("foto_ESC"))return Ti.App.Properties.removeProperty("foto_ESC"),pageWindow.removeEventListener("close",onCloseFoto1),pageWindow=null,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));var rsDis=glsDisguidiMulticollo.addBarcodeToAlreadyRead(sCodice);GlsGeneral.WriteLog("Controllo lettura multicollo disguidi per codice "+sCodice+" - prima multicollo  letta - foto richiesta - aggiungo a cache");var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTO_DISGUIDO_1,App.glsGlobal.DATAPATH+sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto1")+"_foto10.jpg"),objlibFileSystem.DeleteFile(App.glsGlobal.FILE_FOTO_DISGUIDO_1),pageWindow.removeEventListener("close",onCloseFoto1),pageWindow=null,fuoriTuttiMessageManager.showDisguidoFotoFacoltativaMessage(win,function(){function onCloseFoto2(){return Ti.App.Properties.hasProperty("foto_ESC")?(Ti.App.Properties.removeProperty("foto_ESC"),pageWindow2.removeEventListener("close",onCloseFoto2),pageWindow2=null,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))):void(objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTO_DISGUIDO_2,App.glsGlobal.DATAPATH+sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto2")+"_foto20.jpg"),objlibFileSystem.DeleteFile(App.glsGlobal.FILE_FOTO_DISGUIDO_2),pageWindow2.removeEventListener("close",onCloseFoto2),pageWindow2=null,"function"==typeof onCompletedCallback&&onCompletedCallback(!0))}var pageWindow2=App.createBaseControllerWindow(),pageController2=App.createController("ui/handheld/android/controller/frmFotoDisguidoScreenWindow",pageWindow2,1);return pageWindow2.addEventListener("close",onCloseFoto2),void App.UI.navController.open(pageWindow2,pageController2,App.UI.navController.ANIMATION_MODE_FADE)},function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!0)})}App.settingsManager.setValue("FrmFotoDisguidoOK",!1);var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmFotoDisguidoScreenWindow",pageWindow,0);return pageWindow.addEventListener("close",onCloseFoto1),void App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE)});




}















































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































return GlsGeneral.WriteLog("Inizio controlli in assegnazione per barcode "+sCodice+" e autista "+codiceAutAss.toString()),labelSocket.text="",codice_autista=parseInt(sCodiceAutista,10),void glsCheckAssignment.checkProgressStatus(codiceAutAss.toString(),sCodice,function(result){if(GlsGeneral.WriteLog("Controllo in assegnazione AVVENUTO per barcode "+sCodice+" e autista "+codiceAutAss.toString()+" con risposta Progress "+JSON.stringify(result)),("9004"==sCodiceAutista||"9104"==sCodiceAutista||"9204"==sCodiceAutista||"9304"==sCodiceAutista)&&glsCheckAssignment.isEccedenzaFoto(result)){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showEccedenzeMancataRegistrazioneMessage(win,function(){function onCloseFoto(){return Ti.App.Properties.hasProperty("foto_ESC")?(Ti.App.Properties.removeProperty("foto_ESC"),pageWindow.removeEventListener("close",onCloseFoto),pageWindow=null,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))):void(objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTO_MANCATA_REG,App.glsGlobal.DATAPATH+sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto1")+"_foto00.jpg"),objlibFileSystem.DeleteFile(App.glsGlobal.FILE_FOTO_MANCATA_REG),pageWindow.removeEventListener("close",onCloseFoto),pageWindow=null,"function"==typeof onCompletedCallback&&onCompletedCallback(!0))}lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),App.settingsManager.setValue("FrmFotoMancataRegistrazioneOK",!1);var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmFotoMancataRegistrazioneScreenWindow",pageWindow,{params:{modeType:"utilita"}});return pageWindow.addEventListener("close",onCloseFoto),void App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE)})}if("9005"!=sCodiceAutista&&"9105"!=sCodiceAutista&&"9205"!=sCodiceAutista&&"9305"!=sCodiceAutista&&"9705"!=sCodiceAutista&&"9004"!=sCodiceAutista&&"9104"!=sCodiceAutista&&"9204"!=sCodiceAutista&&"9304"!=sCodiceAutista&&"9704"!=sCodiceAutista&&glsCheckAssignment.isEccedenza(result)){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9004"+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showEccedenzeMessage(win,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}if(1<=codice_autista&&9999>=codice_autista&&glsCheckAssignment.isReclamoTop(result)){var message=glsCheckAssignment.getMessaggioReclamoTop(result),Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showReclamoTopMessage(win,message,function(){return!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isRodMissing(result)){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9071"+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showRodMancanteMessage(win,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}if(9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista){var sprinter=[];if(sprinter=glsCheckAssignment.getSprinterToNotify(result),0<sprinter.length&&-1<sprinter.indexOf("30")&&!glsCheckAssignment.isGDOOk(result)){if(""!=App.settingsManager.getValue("sPunto")){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showGDOPuntoMessage(win,result.DataPreGdo,function(){return!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showGDOSedeMessage(win,result.DataPreGdo,function(){return!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isScondizionato(result)){if(""!=App.settingsManager.getValue("sPunto")){var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,fuoriTuttiMessageManager.showScondizionatoPuntoMessage(win,function(){return!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9102"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9202"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9302"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}else{var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,fuoriTuttiMessageManager.showScondizionatoSedeMessage(win,function(){glsCheckAssignment.isAlreadyAssignedToDriver(result)?(!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0)})):(!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecord(sTipoLettura+sCodice+"9002"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}return}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isMulticollo(result)){var base=getBaseCodeFromMulticolloBarcode(sCodice);Titanium.API.info("####### LETTO  MULTICOLLO "+sCodice+" BASE "+base+" Letti "+result.ColliLetti+" Totali "+result.ColliTotali);var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),glsCheckAssignment.isMulticolloCompleted(result)?(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" COMPLETA"),glsCheckAssignment.isMulticolloStatusCompleted(sCodiceAutista,base)?(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" COMPLETA con messaggio gi\xE0 mostrato"),glsCheckAssignment.addMulticollo(sCodiceAutista,sCodice,base,!0,result),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isAlreadyAssignedToDriver(result)?fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))):(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" COMPLETA con messaggio NON mostrato"),fuoriTuttiMessageManager.showMulticolloCompletaMessage(win,function(){return glsCheckAssignment.isAlreadyAssignedToDriver(result)?void fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},result.ColliTotali),glsCheckAssignment.updateMulticolloStatus(sCodiceAutista,base,!0),glsCheckAssignment.addMulticollo(sCodiceAutista,sCodice,base,!0,result),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),void(!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()))):(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" NON COMPLETA"),fuoriTuttiMessageManager.showMulticolloNonCompletaMessage(win,function(){return glsCheckAssignment.isAlreadyAssignedToDriver(result)?void fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},result.ColliLetti,result.ColliTotali),glsCheckAssignment.addMulticollo(sCodiceAutista,sCodice,base,!1,result),!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),void(!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()))}if(9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista){var sprinter=[];sprinter=glsCheckAssignment.getSprinterToNotify(result);var Now=App.getDateTimeObject();if(sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,0<sprinter.length&&(-1<sprinter.indexOf("2")||-1<sprinter.indexOf("3")||-1<sprinter.indexOf("5")||-1<sprinter.indexOf("8"))){!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista);var message="",due=!1;-1<sprinter.indexOf("2")&&(message+="Ora fissa"),-1<sprinter.indexOf("3")&&(""===message?message+="Anticipata":(due=!0,message+=", Anticipata")),-1<sprinter.indexOf("5")&&(""===message?message+="Consegna al piano":(due=!0,message+=", Consegna al piano")),-1<sprinter.indexOf("8")&&(""===message?message+="Controllo contenuto":(due=!0,message+=", Controllo contenuto"));var msg=due?"Servizi":"Servizio";return void fuoriTuttiMessageManager.showSprinterMessage(win,msg,message,function(){return!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isAlreadyAssignedToDriver(result)?fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isAlreadyAssignedToDriver(result)){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){return!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}labelSocket.text="";var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,!1==glsCheckAssignment.isFlexDelivery(result)&&!1==glsCheckAssignment.isShop(result)&&(GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords")),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),glsCheckAssignment.isFlexDelivery(result)?checkFlexDelivery(sCodice,sCodiceAutista,result,onCompletedCallback):glsCheckAssignment.isShop(result)?checkShop(sCodice,sCodiceAutista,result,onCompletedCallback):"function"==typeof onCompletedCallback&&onCompletedCallback(!0)},function(result){GlsGeneral.WriteLog("Controllo in assegnazione FALLITO per barcode "+sCodice+" e autista "+codiceAutAss.toString()),labelSocket.text="Comunicazione socket con server NON ATTIVA";var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),addSpedToCheckOnEsc(codiceAutAss.toString(),sCodice),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)});

}

}

}

function barcodeReadSuccessCallback(e){

if(b_barcodeReadEnabled){


b_barcodeReadEnabled=!1,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

Titanium.API.info("#################################   in frmLeetturaAssegnazioneAutisti e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),
GlsGeneral.WriteLog("OK - LetturaAssegnazioneAutisti, lettura barcode "+e.barcodeData),

ControlloSocket=GoodParcel.IsBadSped(e.barcodeData),
Titanium.API.info("#################################   ControlloSocket "+ControlloSocket+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
}


edtCodice.value=GlsGeneral.FormatCodice(e.barcodeData);
var code=edtCodice.value;

LetturaAssAutistaCheckAssignment(code,function(e){
b_barcodeReadEnabled=!0,
edtCodice.value="";

}),

edtCodice.value=""}
}

function buttonThreeCallback(){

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

numb=App.settingsManager.getValue("lNumRecords"),
barcodeModule="ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD";

require("ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD").showBarcodeReader(numb,
function(value,responseCallback){

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

Titanium.API.info("#################################   in frmLetturaAssegnazioneAutistaView_BYOD e barcodeReadSuccessCallback  per barcode "+value+"    #################################"),
GlsGeneral.WriteLog("OK - LetturaAssegnazioneAutistiRientri, lettura barcode "+value),

ControlloSocket=GoodParcel.IsBadSped(value),
Titanium.API.info("#################################   ControlloSocket "+ControlloSocket+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
}


edtCodice.value=GlsGeneral.FormatCodice(value);var
code=edtCodice.value,

tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

"0"==tag?





LetturaAssAutistaCheckAssignment(code,function(e){

"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"close",
message:"",
count:1}),



b_barcodeReadEnabled=!0,
m_buttonClicked=!1,
edtCodice.value="";

}):







LetturaAssAutistaCheckAssignment(code,function(e){

"function"==typeof responseCallback&&
responseCallback({
status:!0,
action:"open",
message:"INQUADRARE IL CODICE A BARRE PER LA LETTURA",
count:App.settingsManager.getValue("lNumRecords")}),



b_barcodeReadEnabled=!0,
m_buttonClicked=!1,
edtCodice.value="";

});




},function(){
Titanium.API.info("#################################   in frmLetturaAssegnazioneAutistaView_BYOD e barcodeCancelCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
},function(){
Titanium.API.info("#################################   in frmLetturaAssegnazioneAutistaView_BYOD e barcodeFailureCallback #################################"),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
});


}catch(exception){

m_buttonClicked=!1,
b_barcodeReadEnabled=!0;

}}

}








function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


b_barcodeReadEnabled){



var code=edtCodice.value;

0<code.length&&(

m_buttonClicked=!0,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

b_barcodeReadEnabled=!1,

16<=code.length&&(
soundManager.play_decode(),
ControlloSocket=GoodParcel.IsBadSped(code),
Titanium.API.info("#################################   ControlloSocket "+ControlloSocket+"    #################################")),


LetturaAssAutistaCheckAssignment(code,function(e){
b_barcodeReadEnabled=!0,
m_buttonClicked=!1,
edtCodice.value="";

}))}



}






function checkSpedOnProgress(){
var spedToCheck=glsCheckAssignment.getAllSpedToCheck();
if(spedToCheck_counter>=spedToCheck.length){

GlsGeneral.WriteLog("Controllo finale assegnazioni - TERMINATO LOOP CHIAMATE per verifica finale"),

Ti.API.info("##### checkSpedOnProgress - TERMINATO LOOP CHIAMATE per verifica finale");




for(var

drv,message_by_driver=[],drivers=[],counter=0,ln=checkResult.length;counter<ln;counter++)drv=checkResult[counter].codice_autista,
-1===drivers.indexOf(drv,0)&&
drivers.push(drv);


for(var k=0,
lnd=drivers.length;k<lnd;k++){



for(var drv=drivers[k],drv_info=[],h=0,
lnh=checkResult.length;h<lnh;h++)
checkResult[h].codice_autista===drv&&
drv_info.push(checkResult[h]);



message_by_driver.push({
codice_autista:drv,
data:drv_info});

}

var multicollo=glsCheckAssignment.getAllMulticollo();

GlsGeneral.WriteLog("Controllo finale assegnazioni - multicollo lette "+JSON.stringify(multicollo)),


glsCheckAssignment.clearAllMulticolloCompletedAndAssigned(),

multicollo=glsCheckAssignment.getAllMulticollo(),

GlsGeneral.WriteLog("Controllo finale assegnazioni - multicollo lette dopo rimozione complete e assegnate "+JSON.stringify(multicollo));


for(var

drv,countm=0,lcm=multicollo.length;countm<lcm;countm++)drv=multicollo[countm].codice_autista,
-1===drivers.indexOf(drv,0)&&
drivers.push(drv);



if(0<drivers.length){

GlsGeneral.WriteLog("Controllo finale assegnazioni - VERIFICA FINALE - PRESENTI MESSAGGI DA MOSTRARE"),

GlsGeneral.WriteLog("Controllo finale assegnazioni - VERIFICA FINALE - message_by_driver "+JSON.stringify(message_by_driver)),

Ti.API.info("##### checkSpedOnProgress - VERIFICA FINALE - PRESENTI MESSAGGI DA MOSTRARE"),

Ti.API.info("##### checkSpedOnProgress - VERIFICA FINALE - message_by_driver "+JSON.stringify(message_by_driver));

var messageViewManager=require("ui/handheld/common/component/messageListFullScreen");

messageViews=messageViewManager.createBasePanels(viewDati.backgroundColor),

messageViews.messageView.add(messageViewManager.createTitleAttention());






for(var k=0,
lnd=drivers.length;k<lnd;k++){var
drv=drivers[k],
drvInfo=[],
multicollo_complete_shown=[];

messageViews.messageView.add(messageViewManager.createSubtitle("AUTISTA "+sDescrizioneAutista)),

GlsGeneral.WriteLog("Controllo finale assegnazioni - VERIFICA FINALE - MESSAGGI PER AUTISTA "+drv),
Ti.API.info("##### checkSpedOnProgress- VERIFICA FINALE - MESSAGGI PER AUTISTA "+drv);


for(var ck=0,
lk=message_by_driver.length;ck<lk;ck++)
if(message_by_driver[ck].codice_autista==drv){
drvInfo=message_by_driver[ck].data;
break;
}


for(var

msg,hk=0,lhk=drvInfo.length;hk<lhk;hk++)msg=drvInfo[hk].barcode+"\r\n"+drvInfo[hk].anomalia,

messageViews.messageView.add(messageViewManager.createMessageRow(msg)),

messageViews.messageView.add(messageViewManager.createLineSeparator());


drvInfo=[];

for(var ck=0,
lk=multicollo.length;ck<lk;ck++)
if(multicollo[ck].codice_autista==drv){
drvInfo=multicollo[ck].data;
break;
}


for(var




msg,hk=0,lhk=drvInfo.length;hk<lhk;hk++)
if(msg="",-1==multicollo_complete_shown.indexOf(drvInfo[hk].base)){
multicollo_complete_shown.push(drvInfo[hk].base);var

colli_a=glsCheckAssignment.getMulticollo(drvInfo[hk].codice_autista,drvInfo[hk].base),
numb=colli_a.length,
sp=App.missing(drvInfo[hk].fullinfo.NumSpedizione)||""==drvInfo[hk].fullinfo.NumSpedizione?drvInfo[hk].base:drvInfo[hk].fullinfo.NumSpedizione;



msg=App.missing(drvInfo[hk].fullinfo.Destinatario)||""==drvInfo[hk].fullinfo.Destinatario?sp+"\r\n"+drvInfo[hk].fullinfo.ColliLetti+" colli su "+drvInfo[hk].fullinfo.ColliTotali+" letti in entrata\r\n"+numb+" colli su "+drvInfo[hk].fullinfo.ColliTotali+" assegnati":



sp+"\r\n"+drvInfo[hk].fullinfo.Destinatario+"\r\n"+drvInfo[hk].fullinfo.ColliLetti+" colli su "+drvInfo[hk].fullinfo.ColliTotali+" letti in entrata\r\n"+numb+" colli su "+drvInfo[hk].fullinfo.ColliTotali+" assegnati",


messageViews.messageView.add(messageViewManager.createMessageRow(msg)),

messageViews.messageView.add(messageViewManager.createLineSeparator());
}



}var



baseView=messageViewManager.createBaseButtonView(),

yesButton=messageViewManager.createYesButton(),
noButton=messageViewManager.createNoButton();

messageViews.messageView.add(messageViewManager.createMessageAttention("RILEGGI LE SPEDIZIONI")),


noButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1,

clearInterval(intervalID),



ObjSocket.removeCallbacks(),
ObjSocket.CloseSocketSmart(),


glsCheckAssignment.clearAll(),


Ti.App.Properties.removeProperty("StopAssTransmission"),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
}),

yesButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1,



buttonView.setButtonVisibileStatus(2,!0),

buttonView.getButton(2).color="red",
buttonView.getButton(2).title="LISTA";
}),

baseView.add(yesButton),
baseView.add(noButton),

messageViews.messageView.add(baseView),

actWin.hide(),
actWin.closeAsModal(),
actWin=null,

viewDati.add(messageViews.baseView),
viewMessageVisibile=!0;

}else

GlsGeneral.WriteLog("Controllo finale assegnazioni - VERIFICA FINALE - NON PRESENTI MESSAGGI DA MOSTRARE"),



Ti.API.info("##### checkSpedOnProgress - VERIFICA FINALE - NESSUN MESSAGGIO DA MOSTRARE"),

actWin.hide(),
actWin.closeAsModal(),
actWin=null,

clearInterval(intervalID),



ObjSocket.removeCallbacks(),
ObjSocket.CloseSocketSmart(),



glsCheckAssignment.clearAll(),


Ti.App.Properties.removeProperty("StopAssTransmission"),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);



return;
}var

codice_autista_int=spedToCheck[spedToCheck_counter].codice_autista,
barcode=spedToCheck[spedToCheck_counter].barcode;

codice_autista=parseInt(codice_autista_int,10),
sCodiceAutista=codice_autista_int.toString(),


GlsGeneral.WriteLog("Inizio controlli in assegnazione per barcode "+barcode+" e autista "+codice_autista.toString()),

glsCheckAssignment.checkProgressStatus(codice_autista.toString(),barcode,function(result){


GlsGeneral.WriteLog("Controllo in assegnazione AVVENUTO per barcode "+barcode+" e autista "+codice_autista.toString()+" con risposta Progress "+JSON.stringify(result)),

Ti.API.info("##### checkSpedOnProgress - Ricevuta risposta da Progress "+JSON.stringify(result));

var item={
codice_autista:codice_autista,
barcode:barcode,
anomalia:"",
dati:""};


if("9005"!=sCodiceAutista&&"9105"!=sCodiceAutista&&"9205"!=sCodiceAutista&&"9305"!=sCodiceAutista&&"9705"!=sCodiceAutista&&"9004"!=sCodiceAutista&&"9104"!=sCodiceAutista&&"9204"!=sCodiceAutista&&"9304"!=sCodiceAutista&&"9704"!=sCodiceAutista&&

glsCheckAssignment.isEccedenza(result))











return Ti.API.info("##### checkSpedOnProgress- Sped "+barcode+" per AUTISTA "+sCodiceAutista+" ECCEDENZA"),item.anomalia="Eccedenza - Lasciare in magazzino",item.dati=result,checkResult.push(item),spedToCheck_counter++,void checkSpedOnProgress();




if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&

glsCheckAssignment.isRodMissing(result))











return Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" ROD MANCANTE"),item.anomalia="ROD mancante - Lasciare in magazzino",item.dati=result,checkResult.push(item),spedToCheck_counter++,void checkSpedOnProgress();




if(9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista){

var sprinter=[];


if(sprinter=glsCheckAssignment.getSprinterToNotify(result),0<sprinter.length&&-1<sprinter.indexOf("30")&&
!glsCheckAssignment.isGDOOk(result))











return Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" GDO"),item.anomalia="GDO - consegna prenotata il "+result.DataPreGdo,item.dati=result,checkResult.push(item),spedToCheck_counter++,void checkSpedOnProgress();




}


if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&

glsCheckAssignment.isScondizionato(result))











return Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" SCONDIZIONATO"),item.anomalia="Scondizionato",item.dati=result,checkResult.push(item),spedToCheck_counter++,void checkSpedOnProgress();




if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&

glsCheckAssignment.isMulticollo(result)){


var base=getBaseCodeFromMulticolloBarcode(barcode);
































return glsCheckAssignment.isMulticolloCompleted(result)?(Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" MULTICOLLO COMPLETA"),glsCheckAssignment.isMulticolloStatusCompleted(sCodiceAutista,base)?glsCheckAssignment.addMulticollo(sCodiceAutista,barcode,base,!0,result):(glsCheckAssignment.updateMulticolloStatus(sCodiceAutista,base,!0),glsCheckAssignment.addMulticollo(sCodiceAutista,barcode,base,!0,result))):(Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" MULTICOLLO NON COMPLETA"),glsCheckAssignment.addMulticollo(sCodiceAutista,barcode,base,!1,result)),spedToCheck_counter++,void checkSpedOnProgress();

















}




if(9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista){

var sprinter=[];


if(sprinter=glsCheckAssignment.getSprinterToNotify(result),0<sprinter.length&&(-1<sprinter.indexOf("2")||-1<sprinter.indexOf("3")||-1<sprinter.indexOf("5")||-1<sprinter.indexOf("8"))){var

message="",
due=!1;
-1<sprinter.indexOf("2")&&(
message+="Ora fissa"),

-1<sprinter.indexOf("3")&&(
""==message?
message+="Anticipata":(

due=!0,
message+=", Anticipata")),


-1<sprinter.indexOf("5")&&(
""==message?
message+="Consegna al piano":(

due=!0,
message+=", Consegna al piano")),


-1<sprinter.indexOf("8")&&(
""==message?
message+="Controllo contenuto":(

due=!0,
message+=", Controllo contenuto"));



var msg=due?"Presenti sprinter":"Presente sprinter";










return Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" SPRINTER DA SEGNALARE"),item.anomalia=msg+message,item.dati=result,checkResult.push(item),spedToCheck_counter++,void checkSpedOnProgress();
}
}return(


9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&

glsCheckAssignment.isAlreadyAssignedToDriver(result)?(

Ti.API.info("##### checkSpedOnProgress - Sped "+barcode+" per AUTISTA "+sCodiceAutista+" ASSEGNATO ALTRO AUTISTA"),

item.anomalia="Collo gi\xE0 assegnato a codice "+result.CodiceAutistaSped,
item.dati=result,
checkResult.push(item),

spedToCheck_counter++,void
checkSpedOnProgress()):(





spedToCheck_counter++,void
checkSpedOnProgress());


},function(result){



GlsGeneral.WriteLog("Controllo in assegnazione FALLITO per barcode "+barcode+" e autista "+codice_autista.toString()),

Ti.API.info("##### checkSpedOnProgress - Sped - Errore nella risposta Progress - barcode "+barcode+" per AUTISTA "+sCodiceAutista);

var item={
codice_autista:codice_autista,
barcode:barcode,
anomalia:"Comunicazione Socket non ATTIVA",
dati:""};





return spedToCheck_counter++,void checkSpedOnProgress();
});

}

function escCallback(){

if(!_isWaiting&&!


m_buttonClicked&&(


m_buttonClicked=!0,!

viewMessageVisibile)){



null!=messageViews&&(

messageViews.baseView=null,
messageViews.messageView=null,
messageViews=null,
buttonView.setButtonVisibileStatus(2,!1));




var edtCodice_tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

"1"==edtCodice_tag?(

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),
SetForm(),

m_buttonClicked=!1):(







GlsGeneral.WriteLog("Verifica connessione per avvio controllo finale assegnazioni"),



actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
actWin.openAsModal(function(){

setTimeout(function(){

m_buttonClicked=!1,

glsCheckAssignment.checkConnectivity(function(){

GlsGeneral.WriteLog("Controllo finale assegnazioni - connessione ATTIVA"),




spedToCheck_counter=0;



var multi_incomplete=glsCheckAssignment.getAllMulticolloNotCompleted();



glsCheckAssignment.clearAllMulticolloNotCompleted(),

Ti.API.info("@@@@@  MULTICOLLO INCOMPLETE DA CONTROLLARE "+JSON.stringify(multi_incomplete)),

GlsGeneral.WriteLog("Controllo finale assegnazioni - MULTICOLLO INCOMPLETE DA CONTROLLARE "+JSON.stringify(multi_incomplete));


for(var counter=0,ln=multi_incomplete.length;counter<ln;counter++){var

multi=multi_incomplete[counter],

barcode=multi.barcode,
autista=multi.codice_autista;

addSpedToCheckOnEsc(autista.toString(),barcode);

}

var spedToCheck=glsCheckAssignment.getAllSpedToCheck();

Ti.API.info("@@@@@  SPED TO CHECK "+JSON.stringify(spedToCheck)),

checkSpedOnProgress();

},function(){



GlsGeneral.WriteLog("Controllo finale assegnazioni - connessione NON ATTIVA"),

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),


clearInterval(intervalID),



ObjSocket.removeCallbacks(),
ObjSocket.CloseSocketSmart(),


fuoriTuttiMessageManager.showNoConnessioneUscitaMessage(win,function(){


glsCheckAssignment.clearAll(),


Ti.App.Properties.removeProperty("StopAssTransmission"),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);

});

});

},1e3);

}))}




}













function ToggleAutistaCodice(bAutista){


edtCodice.value="",

bAutista?(
label3.text="Codice Autista",
labelAutistaDescrizione.text="",
labelAutista.visible=!1,
edtCodice.maxLength=4,
edtCodice.width=76.5,


keyboard=new keybMgr("numbersonly",!0,null,!0,!0),
keyboard.setEnterCallback(entCallback),


edtCodice.enabled="Checked"!==App.settingsManager.getValue("sFlagAssAutista"),




edtCodice.blur(),

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0")):(

label3.text="Codice Collo",
labelAutista.visible=!0,
edtCodice.maxLength=18,
edtCodice.width=343.5,
edtCodice.enabled=!0,


keyboard=new keybMgr("alphanumber",!0,null,!0,!0),
keyboard.setEnterCallback(entCallback),

edtCodice.blur(),

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","1"));


}

function SetForm(){

var edtCodice_tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

"0"==edtCodice_tag?

ToggleAutistaCodice(!0):

"1"==edtCodice_tag&&
ToggleAutistaCodice(!1);

}

function buttonTwoCallback(){

viewMessageVisibile||


_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

null!=messageViews&&(
viewDati.add(messageViews.baseView),
viewMessageVisibile=!0,

messageViews.messageView.scrollTo(0,0)),



m_buttonClicked=!1);

}App.network.resetSocketIp(),Ti.App.Properties.setBool("StopAssTransmission",!0),Ti.App.Properties.removeProperty("goto_listadanni");var ControlloSocket,glsDisguidiMulticollo=require("/gls_moduli/GlsDisguidiMulticollo").createGlsDisguidiMulticollo(),glsCheckAssignment=require("/gls_moduli/GlsCheckAssignment").createGlsCheckAssignment(),fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages(),glsCheckFlexDelivery=require("/gls_moduli/GlsCheckFlexDelivery").createGlsCheckFlexDelivery(),GlsCheckShop=require("/gls_moduli/GlsCheckShop").createGlsCheckShop(),GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),GestioneXMLSmart=require("/gls_moduli/SMART_BRIDGE_GestioneXML").createGestioneXMLSmart(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),ObjSocket=require("/gls_moduli/SMART_BRIDGE_GlsSocketCallback").createTiSocket(),intervalID=-1,b_barcodeReadEnabled=!1,sTipoLettura="";GlsGeneral.WriteLog(" Lettura Assegnazione Autista - Flex Delivery ");var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaAssegnazioneAutistaView_Settings_BYOD").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.esc");var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();ritiriIn.left+=dataIn.width,label2.top+=25,sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.label3"),viewDati.add(label3);var labelAutista=Ti.UI.createLabel(frmSettings.getLabelAutistaSettings());labelAutista.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.labelAutista"),viewDati.add(labelAutista);var labelAutistaDescrizione=Ti.UI.createLabel(frmSettings.getLabelAutistaDescrizioneSettings());labelAutistaDescrizione.text="",viewDati.add(labelAutistaDescrizione);var emptySocketMessage="";!1==Ti.App.Properties.getBool("checkShopConnectivity",!1)&&(emptySocketMessage="Comunicazione con server per\r\nCHECK SHOP NON ATTIVA");var labelSocket=Ti.UI.createLabel(frmSettings.getLabelSocketSettings());labelSocket.text=emptySocketMessage,viewDati.add(labelSocket);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("numbersonly",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()});var actWin=null;;;;var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),spedToCheck_counter=0,checkResult=[],messageViews=null,viewMessageVisibile=!1;;var sDescrizioneAutista="",sCodiceAutista="",codice_autista="",sStartLinea="",sRecord="",lRecord=-1,sDataOra="",Errore="",DataPreGdo="",MancanzaDocumentoRod=!1,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,
buttonThreeSettings,escCallback,entCallback,null,buttonTwoCallback,buttonThreeCallback);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0,
m_buttonClicked=!1;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaAssegnazioneAutistaView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{
function refreshInfo(){

if(Ti.App.Properties.hasProperty("exit"))

return void Ti.API.info("##### No refresh - exit occuring");


try{

battery&&

battery.refresh(),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(excp){

}

}

function onLoad(){

intervalID=setInterval(function(){
refreshInfo(),
refresh();
},6e4),

battery&&(

battery.startMonitoring(),

battery.refresh()),



b_barcodeReadEnabled=!0,
SetForm(),

_isWaiting=!1;

}

function onCloseCleanup(){

battery&&

battery.stopMonitoring(),




ObjSocket.removeCallbacks(),
ObjSocket.CloseSocketSmart(),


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

}

function WriteScondizionatiOdierni(lstrMessage){var

lstrMyDate="",
lstrMyTime="",
lstrLogMessage="",


dt=App.getDateTimeObject();

lstrLogMessage=dt.day+"/"+dt.month+"/"+dt.year+" "+dt.hours+":"+dt.minutes+":"+dt.seconds+" "+lstrMessage;

var fLogWrite=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fLogWrite.DbTextOpenOrCreate(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLASCONDLETTIDELGIORNO),
fLogWrite.DbTextAppend(lstrLogMessage),
fLogWrite.DbTextClose();
};;

}
































































































return win.onAnimationCompleted=function(){if(m_buttonClicked=!1,b_barcodeReadEnabled=!0,edtCodice.value="",dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaAssegnazioneAutistaView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay),Ti.App.Properties.hasProperty("goto_listadanni"))if(Ti.App.Properties.removeProperty("goto_listadanni"),Ti.API.info("@@@@@@@@@@@@@@@@@   ----->>>>>>>>  animation completed DOPO LISTA DANNI <<<<<<<------- "),!1==App.settingsManager.getValue("FrmListTipoDanniOK"));else{soundManager.play_600_1000();var m_sCodice=App.settingsManager.getValue("BarcodeScondizionato");WriteScondizionatiOdierni(m_sCodice),GlsGeneral.AppendiRecordScond(App.settingsManager.getValue("SelectTipoDanno"),m_sCodice,sCodiceAutista,App.settingsManager.getValue("SelectPesoScond"),App.settingsManager.getValue("RilevamentoPesoAutomatico")?"A":"M",App.settingsManager.getValue("ImpossibileRicondizionare")?"S":" ",App.settingsManager.getValue("ImpossibileRicondizionare")?"IMPOSSIBILE DA RICONDIZIONARE":" ",sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTOSCOND1,App.glsGlobal.DATAPATH+m_sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto1")+"_foto1.jpg"),objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTOSCOND2,App.glsGlobal.DATAPATH+m_sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto2")+"_foto2.jpg")}},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaAssegnazioneAutistaView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win.onVolume=function(){buttonThreeCallback()},win;

};