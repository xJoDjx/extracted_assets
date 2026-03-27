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

function LetturaAssAutista(sCodice,onCompletedCallback){

var tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

if("0"==tag){



"Checked"===App.settingsManager.getValue("sFlagAssAutista")&&(
edtCodice.value=sCodice.trim()),


edtCodice.value=GlsUtil.Mid(edtCodice.value+"    ",1,4);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),lRecord=fDati.DbTextFind(edtCodice.value,1),fDati.DbTextClose(),0>=lRecord)








return void App.UI.notification.showMessage(win,"Codice autista "+edtCodice.value+" non trovato.",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});var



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









return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Barcode non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});



























if(objGestioneNotificheLED.notifySUCCESS(),"9005"==sCodiceAutista||"9105"==sCodiceAutista||"9205"==sCodiceAutista||"9305"==sCodiceAutista||"9705"==sCodiceAutista){


if(18!=sCodice.length)









return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Segnacollo Gls non valido",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});



var fScondLettiDelGiorno=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fScondLettiDelGiorno.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLASCONDLETTIDELGIORNO);
var ret_fdati=fScondLettiDelGiorno.DbTextFind(sCodice,21);


if(fScondLettiDelGiorno.DbTextCloseOnly(),0<ret_fdati)










return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});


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




App.missing(dolphinBarcodeReader)||(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


Ti.App.Properties.setString("goto_listadanni","goto_listadanni"),
App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);

}else{var


sTipoLettura=App.settingsManager.getValue("sTipoLettura"),
fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),ret_fdati=fDati.DbTextFind(sTipoLettura+sCodice,1),fDati.DbTextClose(),0<ret_fdati)










return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});


if(!0===ControlloSocket&&(9e3>codiceAutAss||9001==codiceAutAss||9101==codiceAutAss||9201==codiceAutAss||9301==codiceAutAss||9400<=codiceAutAss&&9499>=codiceAutAss))



ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){


GestioneXMLSmart.IsMancanzaDocumentoRod(ObjSocket,sCodice,function(e){

"ERRORE"===e||"NOTCONNECTED"===e?
Errore="ERRORE":(

Errore="",

!0===e?
MancanzaDocumentoRod=!0:
!1==e&&(
MancanzaDocumentoRod=!1)),











labelSocket.text=""==Errore.trim()?"":"Comunicazione socket con server NON ATTIVA";


var Now=App.getDateTimeObject();return(
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,

!1===MancanzaDocumentoRod?void(

GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),

addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),

lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!0),

!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


"function"==typeof onCompletedCallback&&
onCompletedCallback(!0)):(



GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9071"+sStartLinea+sDataOra,sCodiceAutista),

addSpedToSemaforo(sTipoLettura+sCodice+"9071"+sStartLinea+sDataOra,sCodiceAutista),void

App.UI.notification.showMessage(win,"Impossibile assegnare la spedizione "+sCodice+" all'autista "+sCodiceAutista+" causa mancanza documenti ROD. La spedizione verr\xE0 assegnata all'autista 9071.",function(){













return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));
})));



});

},function(){


});else

if(!0===ControlloSocket&&9074==codiceAutAss)


ObjSocket.TestSocketSmart(App.settingsManager.getValue("sMyServerIPAddress"),App.settingsManager.getValue("sMySocketPort"),function(){


GestioneXMLSmart.GetDataPreGdo(ObjSocket,sCodice,function(e){

if("?"==e)

































Errore="ERRORE";else if(Errore="",""!=e){var moment=require("libraries/moment/moment"),d=moment(e,"DD/MM/YY");if(null==d||!d.isValid())return void App.UI.notification.showMessage(win,"Impossibile assegnare a 9074 - Nessuna informazione riguardante la data di prenotazione",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});var now=moment();if(d.isBefore(now)||d.isSame(now))return void App.UI.notification.showMessage(win,"Impossibile assegnare a 9074 - La data di prenotazione \xE8 stata raggiunta",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)})}








labelSocket.text=""==Errore.trim()?"":"Comunicazione socket con server NON ATTIVA";


var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,


GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),

addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!0),
!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


});

},function(){


});else

{


labelSocket.text="",


!1===Ti.App.Properties.getBool("checkAssignmentConnectivity");





var Now=App.getDateTimeObject();
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,


GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),

addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!0),
!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


}


}

}

}

function addSpedToCheckOnEsc(codice_autista,barcode){

codice_autista=parseInt(codice_autista,10),(

9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&

glsCheckAssignment.addSpedToCheck(codice_autista.toString(),barcode);



}

function addSpedToSemaforo(sDataFile,sCodiceAutistaSelezionato){

var c_aut=parseInt(sCodiceAutistaSelezionato,10);(


9e3>c_aut||9001==c_aut||9101==c_aut||9201==c_aut||9301==c_aut||9018==c_aut||9118==c_aut||9218==c_aut||9318==c_aut||9400<=c_aut&&9499>=c_aut)&&

glsCheckAssignment.appendiRecordSemaforoFile(sDataFile,sCodiceAutistaSelezionato.toString().trim());


}

function getBaseCodeFromMulticolloBarcode(barcode){

var base=GlsUtil.Left(barcode,11).toLowerCase();

return base;
}

function LetturaAssAutistaCheckAssignment(sCodice,onCompletedCallback,tipo,codiceAssegnato,tipoRisposta){var


m_tipo=App.missing(tipo)?"N":tipo,
m_codiceAssegnato=App.missing(codiceAssegnato)?"":codiceAssegnato,
m_tipoRisposta=App.missing(tipoRisposta)?"":tipoRisposta,

tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

if("0"==tag){



"Checked"===App.settingsManager.getValue("sFlagAssAutista")&&(
edtCodice.value=sCodice.trim()),


edtCodice.value=GlsUtil.Mid(edtCodice.value+"    ",1,4);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),lRecord=fDati.DbTextFind(edtCodice.value,1),fDati.DbTextClose(),0>=lRecord)








return void App.UI.notification.showMessage(win,"Codice autista "+edtCodice.value+" non trovato.",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});var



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









return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Barcode non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});






if(objGestioneNotificheLED.notifySUCCESS(),"9005"==sCodiceAutista||"9105"==sCodiceAutista||"9205"==sCodiceAutista||"9305"==sCodiceAutista||"9705"==sCodiceAutista){


var fScondLettiDelGiorno=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fScondLettiDelGiorno.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLASCONDLETTIDELGIORNO);
var ret_fdati=fScondLettiDelGiorno.DbTextFind(sCodice,21);


if(fScondLettiDelGiorno.DbTextCloseOnly(),0<ret_fdati)









return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});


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




App.missing(dolphinBarcodeReader)||(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


Ti.App.Properties.setString("goto_listadanni","goto_listadanni"),
App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE);

}else{var


sTipoLettura=App.settingsManager.getValue("sTipoLettura"),
fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),ret_fdati=fDati.DbTextFind(sTipoLettura+sCodice,1),fDati.DbTextClose(),"N"==m_tipo&&0<ret_fdati)










return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});






if("WW"==sSede.toUpperCase().trim()){

GlsGeneral.WriteLog("Sede WW - Assegnare a autista senza eseguire controlli");

var Now=App.getDateTimeObject();


















return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));

}



if("9999"==sCodiceAutista){

var Now=App.getDateTimeObject();




















return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));
}













































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































return GlsGeneral.WriteLog("Inizio controlli in assegnazione per barcode "+sCodice+" e autista "+codiceAutAss.toString()),labelSocket.text="",codice_autista=parseInt(sCodiceAutista,10),void glsCheckAssignment.checkProgressStatus(codiceAutAss.toString(),sCodice,function(result){if(GlsGeneral.WriteLog("Controllo in assegnazione AVVENUTO per barcode "+sCodice+" e autista "+codiceAutAss.toString()+" con risposta Progress "+JSON.stringify(result)),9e3<codice_autista&&9009!=codice_autista&&9109!=codice_autista&&9209!=codice_autista&&9309!=codice_autista&&9074!=codice_autista&&9174!=codice_autista&&9274!=codice_autista&&9374!=codice_autista&&9001!=codice_autista&&9101!=codice_autista&&9201!=codice_autista&&9301!=codice_autista){if(Ti.API.info("#######  NUOVO CONTROLLO PROGRESS FIFO"),glsCheckAssignment.hasNewProgressResponse(result)){Ti.API.info("#######  NUOVO CONTROLLO PROGRESS FIFO - RICEVUTA RISPOSTA");var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes;var codiceAutistaDaAssegnare=glsCheckAssignment.getAutistaDaAssegnare(result);return""==codiceAutistaDaAssegnare&&(Ti.API.info("########### Ricevuto VUOTO da progress autista a cui assegnare "),codiceAutistaDaAssegnare=sCodiceAutista),GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+codiceAutistaDaAssegnare+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+codiceAutistaDaAssegnare+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showGenericMessage(win,"alert",result.Risposta,"",function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}Ti.API.info("#######  NUOVO CONTROLLO PROGRESS FIFO - NO CONTROLLO")}if(9009==codice_autista||9109==codice_autista||9209==codice_autista||9309==codice_autista){if(Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Prenotazione/Concordata"),glsCheckAssignment.hasNewProgressResponse(result)){Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Prenotazione/Concordata - RICEVUTA RISPOSTA");var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes;var codiceAutistaDaAssegnare=glsCheckAssignment.getAutistaDaAssegnare(result);return""==codiceAutistaDaAssegnare&&(Ti.API.info("########### Ricevuto VUOTO da progress autista a cui assegnare "),codiceAutistaDaAssegnare=sCodiceAutista),GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+codiceAutistaDaAssegnare+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+codiceAutistaDaAssegnare+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showGenericMessage(win,"alert",result.Risposta,"",function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Prenotazione/Concordata - NO CONTROLLO")}if(9074==codice_autista||9174==codice_autista||9274==codice_autista||9374==codice_autista){if(Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Consegna prenotata"),glsCheckAssignment.hasNewProgressResponse(result)){Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Consegna prenotata - RICEVUTA RISPOSTA");var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes;var codiceAutistaDaAssegnare=glsCheckAssignment.getAutistaDaAssegnare(result);""==codiceAutistaDaAssegnare&&(Ti.API.info("########### Ricevuto VUOTO da progress autista a cui assegnare "),codiceAutistaDaAssegnare=sCodiceAutista),GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+codiceAutistaDaAssegnare+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+codiceAutistaDaAssegnare+sStartLinea+sDataOra,sCodiceAutista);var icon_type="alert",parts=result.Risposta.split("|");1<parts.length&&("NON UTILIZZABILE"==parts[1].toUpperCase()||"IMPOSSIBILE ASSEGNARE"==parts[1].toUpperCase())&&(icon_type="stop");var cod_aut=codiceAutistaDaAssegnare;return 1<parts.length&&"CONSEGNARE OGGI"==parts[1].toUpperCase()&&(cod_aut=""),void fuoriTuttiMessageManager.showGenericMessage(win,icon_type,result.Risposta,cod_aut,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Consegna prenotata - NO CONTROLLO")}if(1<=codice_autista&&8999>=codice_autista&&(Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Preassegnazione - inizio verifica"),glsCheckAssignment.hasNewProgressResponse(result)&&(Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Preassegnazione - risposta progress presente"),glsCheckAssignment.isPreassegnato(result))))return Ti.API.info("#######  NUOVO CONTROLLO PROGRESS Preassegnato"),void fuoriTuttiMessageManager.showPreassegnazioneNoChoiceMessage(win,"alert",result.Risposta,"",function(){LetturaAssAutistaCheckAssignment(sCodice,onCompletedCallback,"P",sCodiceAutista,"")});if("9005"!=sCodiceAutista&&"9105"!=sCodiceAutista&&"9205"!=sCodiceAutista&&"9305"!=sCodiceAutista&&"9705"!=sCodiceAutista&&"9004"!=sCodiceAutista&&"9104"!=sCodiceAutista&&"9204"!=sCodiceAutista&&"9304"!=sCodiceAutista&&"9704"!=sCodiceAutista&&(glsCheckAssignment.isEccedenza(result)||glsCheckAssignment.isEccedenzaExtended(result))){if(""!=App.settingsManager.getValue("sPunto")){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showEccedenzePuntoMessage(win,function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9104"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9104"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9204"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9204"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9304"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9304"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9004"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9004"+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showEccedenzeMessage(win,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});return}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isRodMissing(result)){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9071"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9071"+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showRodMancanteMessage(win,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}if(9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista){var sprinter=[];if(sprinter=glsCheckAssignment.getSprinterToNotify(result),0<sprinter.length&&-1<sprinter.indexOf("30")&&!glsCheckAssignment.isGDOOk(result)){if(""!=App.settingsManager.getValue("sPunto")){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showGDOPuntoMessage(win,result.DataPreGdo,function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showGDOSedeMessage(win,result.DataPreGdo,function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isScondizionato(result)){if(""!=App.settingsManager.getValue("sPunto")){var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,fuoriTuttiMessageManager.showScondizionatoPuntoMessage(win,function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9102"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9102"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9202"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9202"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9302"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9302"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}else{var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,fuoriTuttiMessageManager.showScondizionatoSedeMessage(win,function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isAlreadyAssignedToDriver(result)?fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9002"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9002"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}return}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isMulticollo(result)){var base=getBaseCodeFromMulticolloBarcode(sCodice);Titanium.API.info("####### LETTO  MULTICOLLO "+sCodice+" BASE "+base+" Letti "+result.ColliLetti+" Totali "+result.ColliTotali);var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),glsCheckAssignment.isMulticolloCompleted(result)?(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" COMPLETA"),glsCheckAssignment.isMulticolloStatusCompleted(sCodiceAutista,base)?(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" COMPLETA con messaggio gi\xE0 mostrato"),glsCheckAssignment.addMulticollo(sCodiceAutista,sCodice,base,!0,result),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isAlreadyAssignedToDriver(result)?fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))):(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" COMPLETA con messaggio NON mostrato"),fuoriTuttiMessageManager.showMulticolloCompletaMessage(win,function(){return glsCheckAssignment.isAlreadyAssignedToDriver(result)?void fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},result.ColliTotali),glsCheckAssignment.updateMulticolloStatus(sCodiceAutista,base,!0),glsCheckAssignment.addMulticollo(sCodiceAutista,sCodice,base,!0,result),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),void(!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()))):(Ti.API.info("##### MULTICOLLO "+sCodice+" BASE "+base+" NON COMPLETA"),fuoriTuttiMessageManager.showMulticolloNonCompletaMessage(win,function(){return glsCheckAssignment.isAlreadyAssignedToDriver(result)?void fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},result.ColliLetti,result.ColliTotali),glsCheckAssignment.addMulticollo(sCodiceAutista,sCodice,base,!1,result),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),void(!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()))}if(9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista){var sprinter=[];sprinter=glsCheckAssignment.getSprinterToNotify(result);var Now=App.getDateTimeObject();if(sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,0<sprinter.length&&(-1<sprinter.indexOf("2")||-1<sprinter.indexOf("3")||-1<sprinter.indexOf("5")||-1<sprinter.indexOf("8"))){GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista);var message="",due=!1;-1<sprinter.indexOf("2")&&(message+="Ora fissa"),-1<sprinter.indexOf("3")&&(""==message?message+="Anticipata":(due=!0,message+=", Anticipata")),-1<sprinter.indexOf("5")&&(""==message?message+="Consegna al piano":(due=!0,message+=", Consegna al piano")),-1<sprinter.indexOf("8")&&(""==message?message+="Controllo contenuto":(due=!0,message+=", Controllo contenuto"));var msg=due?"Servizi":"Servizio";return void fuoriTuttiMessageManager.showSprinterMessage(win,msg,message,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void(glsCheckAssignment.isAlreadyAssignedToDriver(result)?fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!0)}):"function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}}if((9e3>codice_autista||9001==codice_autista||9101==codice_autista||9201==codice_autista||9301==codice_autista||9018==codice_autista||9118==codice_autista||9218==codice_autista||9318==codice_autista||9400<=codice_autista&&9499>=codice_autista)&&glsCheckAssignment.isAlreadyAssignedToDriver(result)){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showAssegnatoAltroAutistaMessage(win,result.CodiceAutistaSped,function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}if(1<=codice_autista&&8999>=codice_autista)if(Ti.API.info("#######  NUOVO CONTROLLO PROGRESS eCom"),glsCheckAssignment.hasNewProgressResponse(result)){if(glsCheckAssignment.isEcom(result)){if(""!=App.settingsManager.getValue("sPunto")){var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,void fuoriTuttiMessageManager.showEcomPuntoMessage(win,"stop",result.Risposta,"9174","9274","9374",function(cod_uno){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9174"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(cod_due){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9274"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))},function(cod_tre){return GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9374"+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}var Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+"9074"+sStartLinea+sDataOra,sCodiceAutista),void fuoriTuttiMessageManager.showEcomSedeMessage(win,"stop",result.Risposta,"9074",function(){return lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});return}Ti.API.info("#######  NUOVO CONTROLLO PROGRESS eCom - NO ECOM")}else Ti.API.info("#######  NUOVO CONTROLLO PROGRESS eCom - NO CONTROLLO");labelSocket.text="";var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)},function(result){GlsGeneral.WriteLog("Controllo in assegnazione FALLITO per barcode "+sCodice+" e autista "+codiceAutAss.toString()),labelSocket.text="Comunicazione socket con server NON ATTIVA";var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),addSpedToSemaforo(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)},m_tipo,m_codiceAssegnato,m_tipoRisposta);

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

function barcodeReadFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaAssegnazioneAutisti e barcodeReadFailureCallback  per barcode     #################################");

}

function barcodeinitFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaAssegnazioneAutisti  barcodeinitFailureCallback   #################################");
}







function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


b_barcodeReadEnabled){



var code=edtCodice.value.toUpperCase().trim();

0<code.length&&(

m_buttonClicked=!0,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

b_barcodeReadEnabled=!1,

16<=code.length&&(
soundManager.play_decode(),
ControlloSocket=GoodParcel.IsBadSped(code),
Titanium.API.info("#################################   ControlloSocket "+ControlloSocket+"    #################################")),


LetturaAssAutistaCheckAssignment(edtCodice.value.toUpperCase().trim(),function(e){
b_barcodeReadEnabled=!0,
m_buttonClicked=!1,
edtCodice.value="";

}))}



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

if("1"==edtCodice_tag)

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),
SetForm(),

m_buttonClicked=!1;else

{




if("WW"==sSede.toUpperCase().trim())





























return GlsGeneral.WriteLog("Sede WW - Uscita senza controlli"),App.missing(dolphinBarcodeReader)||(dolphinBarcodeReader.releaseBarcode(),dolphinBarcodeReader=null),clearInterval(intervalID),ObjSocket.removeCallbacks(),ObjSocket.CloseSocketSmart(),glsCheckAssignment.clearAll(),glsCheckAssignment.removeAllListaAnomalie(),glsCheckAssignment.removeAllSemaforoFiles(),Ti.App.Properties.removeProperty("StopAssTransmission"),void App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);




GlsGeneral.WriteLog("Verifica presenza letture non controllate");var

n_record=glsCheckAssignment.contaRecordLettureFile(),

driver_with_semaforo_data=glsCheckAssignment.getAllSemaforoFilesDriver();

if(0<n_record&&0<driver_with_semaforo_data.length)
































return GlsGeneral.WriteLog("Trovate letture non controllate per autisti "+driver_with_semaforo_data.join(",")),void fuoriTuttiMessageManager.showGenericMessage(win,"alert","Attenzione!\r\nPresenti letture per autista ["+driver_with_semaforo_data.join(",")+"]\r\n\r\nTerminare l'assegnazione o trasmettere i dati.","",function(){return App.missing(dolphinBarcodeReader)||(dolphinBarcodeReader.releaseBarcode(),dolphinBarcodeReader=null),clearInterval(intervalID),ObjSocket.removeCallbacks(),ObjSocket.CloseSocketSmart(),glsCheckAssignment.clearAll(),glsCheckAssignment.removeAllListaAnomalie(),glsCheckAssignment.removeAllSemaforoFiles(),Ti.App.Properties.removeProperty("StopAssTransmission"),void App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});



GlsGeneral.WriteLog("Non trovate letture non controllate"),


App.missing(dolphinBarcodeReader)||(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


clearInterval(intervalID),



ObjSocket.removeCallbacks(),
ObjSocket.CloseSocketSmart(),


glsCheckAssignment.clearAll(),

glsCheckAssignment.removeAllListaAnomalie(),
glsCheckAssignment.removeAllSemaforoFiles(),


Ti.App.Properties.removeProperty("StopAssTransmission"),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);



}}


}













function createViewAnomalie(){

var anomalie=glsCheckAssignment.getListaAnomalie(sCodiceAutista);


GlsGeneral.WriteLog("Lista anomalie semaforo "+JSON.stringify(anomalie));

var messageViewManager=require("ui/handheld/common/component/messageListFullScreen");

messageViews=messageViewManager.createBasePanels(viewDati.backgroundColor),

messageViews.messageView.add(messageViewManager.createTitleAttention()),

messageViews.messageView.add(messageViewManager.createSubtitle("AUTISTA "+labelAutistaDescrizione.text.trim())),






messageViews.messageView.add(messageViewManager.createListHeader());
for(var
an,counter=0,ln=anomalie.length;counter<ln;counter++)an=anomalie[counter],
messageViews.messageView.add(messageViewManager.createListRow(an.sedeMittente,an.nSped,an.PC,an.anomalia));var






baseView=messageViewManager.createBaseButtonView(),


yesButton=messageViewManager.createYesButton(),
noButton=messageViewManager.createNoButton(),

attentionMessage=messageViewManager.createMessageAttention("RILEGGI LE SPEDIZIONI");

3>anomalie.length&&(

1==anomalie.length?
attentionMessage.top=100:

attentionMessage.top=60),




messageViews.messageView.add(attentionMessage),

noButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1,

App.missing(dolphinBarcodeReader)||(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


clearInterval(intervalID),



ObjSocket.removeCallbacks(),
ObjSocket.CloseSocketSmart(),


glsCheckAssignment.clearAll(),

glsCheckAssignment.removeAllListaAnomalie(),


Ti.App.Properties.removeProperty("StopAssTransmission"),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1;
}),

yesButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1,




buttonView.setButtonVisibileStatus(2,!0),

buttonView.getButton(2).color="red",
buttonView.getButton(2).title="LISTA",

m_buttonClicked=!1;
}),

baseView.add(yesButton),
baseView.add(noButton),

messageViews.messageView.add(baseView),

viewDati.add(messageViews.baseView),
viewMessageVisibile=!0;

}


function afterLettureFileSentToProgress(n_record,remote_filename){


glsCheckAssignment.removeSemaforoFile(sCodiceAutista),


GlsGeneral.WriteLog("##### CALLING socket semaforo IN afterLettureFileSentToProgress success callback "),

glsCheckAssignment.checkSemaforoProgressStatus(sCodiceAutista,remote_filename,n_record,function(response){return(


GlsGeneral.WriteLog("##### AFTER CALLING socket semaforo IN afterLettureFileSentToProgress success callback - response  "+JSON.stringify(response)),

"S"==response.Errore?(

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),void



fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nErrore di caricamento, ripetere l'operazione.\r\nSe il problema persiste effettua trasmissione manuale dei dati e vai alla stampa border\xF2","",function(){

m_buttonClicked=!1;

})):void(





glsCheckAssignment.removeListaAnomalie(sCodiceAutista),



glsCheckAssignment.sendLettureTXFileToProgress(function(result){return(

GlsGeneral.WriteLog("OK - Letture trasmesse"),
actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),




lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),

GlsGeneral.DataIcon(!1),

!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),





"rosso"==response.Colore.toLowerCase()?void

fuoriTuttiMessageManager.showTrafficLightMessage(win,"red",response.Messaggio,function(){






return glsCheckAssignment.saveListaAnomalie(sCodiceAutista,response.Risposta),void createViewAnomalie();
}):



"giallo"==response.Colore.toLowerCase()?void

fuoriTuttiMessageManager.showTrafficLightMessage(win,"yellow",response.Messaggio,function(){
m_buttonClicked=!1;

}):



"verde"==response.Colore.toLowerCase()?void

fuoriTuttiMessageManager.showTrafficLightMessage(win,"green",response.Messaggio,function(){
m_buttonClicked=!1;

}):void





fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nControlli non completati, vai alla stampa border\xF2","",function(){

m_buttonClicked=!1;

}));





},function(result){return(

GlsGeneral.WriteLog("KO - Letture non trasmesse"),
actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),



"rosso"==response.Colore.toLowerCase()?void

fuoriTuttiMessageManager.showTrafficLightMessage(win,"red",response.Messaggio,function(){






return glsCheckAssignment.saveListaAnomalie(sCodiceAutista,response.Risposta),void createViewAnomalie();
}):



"giallo"==response.Colore.toLowerCase()?void

fuoriTuttiMessageManager.showTrafficLightMessage(win,"yellow",response.Messaggio,function(){
m_buttonClicked=!1;

}):



"verde"==response.Colore.toLowerCase()?void

fuoriTuttiMessageManager.showTrafficLightMessage(win,"green",response.Messaggio,function(){
m_buttonClicked=!1;

}):void





fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nControlli non completati, vai alla stampa border\xF2","",function(){

m_buttonClicked=!1;

}));






})));



},function(){














return actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nErrore di comunicazione, ripetere l'operazione.\r\nSe il problema persiste effettua trasmissione manuale dei dati e vai alla stampa border\xF2","",function(){m_buttonClicked=!1});

});

}





































































































function ToggleAutistaCodice(bAutista){




if(edtCodice.value="",bAutista)
btnFinish.visible=!1,
label3.text="Codice Autista",
labelAutistaDescrizione.text="",
labelAutista.visible=!1,
edtCodice.maxLength=4,
edtCodice.width=76.5,


keyboard=new keybMgr("numbersonly",!0,null,!0,!0),
keyboard.setEnterCallback(entCallback),


edtCodice.enabled="Checked"!==App.settingsManager.getValue("sFlagAssAutista"),




edtCodice.blur(),

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0");else
{


btnFinish.visible="WW"!=sSede.toUpperCase().trim(),



label3.text="Codice Collo",
labelAutista.visible=!0,
edtCodice.maxLength=18,
edtCodice.width=343.5,
edtCodice.enabled=!0;

var anomalie=glsCheckAssignment.getListaAnomalie(sCodiceAutista);
0<anomalie.length&&(


buttonView.setButtonVisibileStatus(2,!0),

buttonView.getButton(2).color="red",
buttonView.getButton(2).title="LISTA"),



keyboard=new keybMgr("alphanumber",!0,null,!0,!0),
keyboard.setEnterCallback(entCallback),

edtCodice.blur(),

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","1");
}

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

null==messageViews?







createViewAnomalie():(viewDati.add(messageViews.baseView),viewMessageVisibile=!0,messageViews.messageView.scrollTo(0,0)),



m_buttonClicked=!1);

}App.network.resetSocketIp(),Ti.App.Properties.setBool("StopAssTransmission",!0),Ti.App.Properties.removeProperty("goto_listadanni");var ControlloSocket,glsCheckAssignment=require("/gls_moduli/GlsCheckAssignment").createGlsCheckAssignment(),fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages(),GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),GestioneXMLSmart=require("/gls_moduli/SMART_BRIDGE_GestioneXML").createGestioneXMLSmart(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),ObjSocket=require("/gls_moduli/SMART_BRIDGE_GlsSocketCallback").createTiSocket(),dolphinBarcodeReader=null,intervalID=-1,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaAssegnazioneAutistaView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.esc"),viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.label3"),viewDati.add(label3);var labelAutista=Ti.UI.createLabel(frmSettings.getLabelAutistaSettings());labelAutista.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutista.labelAutista"),viewDati.add(labelAutista);var labelAutistaDescrizione=Ti.UI.createLabel(frmSettings.getLabelAutistaDescrizioneSettings());labelAutistaDescrizione.text="",viewDati.add(labelAutistaDescrizione);var labelSocket=Ti.UI.createLabel(frmSettings.getLabelSocketSettings());labelSocket.text="",viewDati.add(labelSocket);var btnFinish=Ti.UI.createButton(frmSettings.getButtonFinishedSettings());btnFinish.title="OK FINITO",viewDati.add(btnFinish);var sSede=App.settingsManager.getValue("sSede");"WW"==sSede.toUpperCase().trim()&&(btnFinish.visible=!1);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("numbersonly",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()});var actWin=null;;;;;var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),spedToCheck_counter=0,checkResult=[],messageViews=null,viewMessageVisibile=!1,sDescrizioneAutista="",sCodiceAutista="",codice_autista="",sStartLinea="",sRecord="",lRecord=-1,sDataOra="",Errore="",DataPreGdo="",MancanzaDocumentoRod=!1;;btnFinish.addEventListener("click",function(){if(!m_buttonClicked)return m_buttonClicked=!0,!1==glsCheckAssignment.hasSemaforoFileForAutista(sCodiceAutista)?(fuoriTuttiMessageManager.showGenericMessage(win,"alert","Attenzione!\r\nNon sono presenti letture per autista ["+sCodiceAutista.toString().trim()+"]\r\n\r\nTerminare l'assegnazione.","",function(){m_buttonClicked=!1}),void(m_buttonClicked=!1)):void(actWin=App.UI.notification.showActivityIndicatorLongMessage(win,"Attendere prego\r\n\r\nStiamo elaborando la lista consegne\r\nIl processo potrebbe richiedere qualche istante"),actWin.openAsModal(function(){setTimeout(function(){m_buttonClicked=!1;var n_record=glsCheckAssignment.contaRecordLettureFile();0==n_record?afterLettureFileSentToProgress(n_record,""):glsCheckAssignment.sendLettureSemaforoFileToProgress(function(remote_filename){GlsGeneral.WriteLog("##### SUCCESSO IN sendLettureSemaforoFileToProgress per autista "+sCodiceAutista+" e file inviato "+remote_filename),afterLettureFileSentToProgress(n_record,remote_filename),m_buttonClicked=!1},function(msg){return GlsGeneral.WriteLog("##### ERRORE IN sendLettureSemaforoFileToProgress per autista "+sCodiceAutista+" con messaggio "+msg),actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nEffettua trasmissione manuale dei dati e vai alla stampa border\xF2","",function(){return App.missing(dolphinBarcodeReader)||(dolphinBarcodeReader.releaseBarcode(),dolphinBarcodeReader=null),clearInterval(intervalID),ObjSocket.removeCallbacks(),ObjSocket.CloseSocketSmart(),glsCheckAssignment.clearAll(),glsCheckAssignment.removeAllListaAnomalie(),Ti.App.Properties.removeProperty("StopAssTransmission"),void App.UI.navController.goBack(2,App.UI.navController.ANIMATION_MODE_FADE)})})},1e3)}))});

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,buttonTwoCallback,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0,
m_buttonClicked=!1;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaAssegnazioneAutistaView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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


































































































return win.onAnimationCompleted=function(){if(dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback}),m_buttonClicked=!1,b_barcodeReadEnabled=!0,edtCodice.value="",dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaAssegnazioneAutistaView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay),Ti.App.Properties.hasProperty("goto_listadanni"))if(Ti.App.Properties.removeProperty("goto_listadanni"),Ti.API.info("@@@@@@@@@@@@@@@@@   ----->>>>>>>>  animation completed DOPO LISTA DANNI <<<<<<<------- "),!1==App.settingsManager.getValue("FrmListTipoDanniOK"));else{soundManager.play_600_1000();var m_sCodice=App.settingsManager.getValue("BarcodeScondizionato");WriteScondizionatiOdierni(m_sCodice),GlsGeneral.AppendiRecordScondAssegnazioneAutista(App.settingsManager.getValue("SelectTipoDanno"),m_sCodice,sCodiceAutista,App.settingsManager.getValue("SelectPesoScond"),App.settingsManager.getValue("RilevamentoPesoAutomatico")?"A":"M",App.settingsManager.getValue("ImpossibileRicondizionare")?"S":" ",App.settingsManager.getValue("ImpossibileRicondizionare")?"IMPOSSIBILE DA RICONDIZIONARE":" ",sCodiceAutista),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTOSCOND1,App.glsGlobal.DATAPATH+m_sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto1")+"_foto1.jpg"),objlibFileSystem.CopyFile(App.glsGlobal.FILE_FOTOSCOND2,App.glsGlobal.DATAPATH+m_sCodice.trim().toUpperCase()+"_"+App.settingsManager.getValue("sDataOraFoto2")+"_foto2.jpg")}},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaAssegnazioneAutistaView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};