var













App=require("/lib/setup").App,
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){










































































































































function createViewAnomalie(){

var anomalie=glsCheckGiacenze.getListaAnomalie("0000");


GlsGeneral.WriteLog("Lista anomalie giacenze "+JSON.stringify(anomalie));

var messageViewManager=require("ui/handheld/common/component/messageListFullScreen");

messageViews=messageViewManager.createBasePanels(viewDati.backgroundColor),

messageViews.messageView.add(messageViewManager.createTitleAttention());



for(var counter=0,ln=anomalie.length;counter<ln;counter++){var
an=anomalie[counter],

msg=an.sede+an.numerospedizione+"\r\n"+an.destinatario+"\r\n"+an.tipoerrore;

messageViews.messageView.add(messageViewManager.createMessageRow(msg)),

messageViews.messageView.add(messageViewManager.createLineSeparator());

}var





baseView=messageViewManager.createBaseButtonView(),

yesButton=messageViewManager.createYesButton(),
noButton=messageViewManager.createNoButton(),

attentionMessage=messageViewManager.createMessageAttention("RILEGGI LE SPEDIZIONI");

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


glsCheckGiacenze.clearAll(),

glsCheckGiacenze.removeAllListaAnomalie(),



Ti.App.Properties.removeProperty("StopAssTransmission"),


Ti.App.Properties.hasProperty("scanner_type")&&
Ti.App.Properties.removeProperty("scanner_type"),


Ti.App.Properties.hasProperty("stopGetConnectionStats")&&
Ti.App.Properties.removeProperty("stopGetConnectionStats"),


stopBluetooth(),

setTimeout(function(){
Titanium.API.info("#################################   turning Bluetooth OFF   #################################");

var intentMgr=require("/gls_moduli/intentManager").createIntentManager();
intentMgr.setBTOff(),

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3),

m_buttonClicked=!1;

}),

yesButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1,




buttonView.setButtonVisibileStatus(1,!0),

buttonView.getButton(1).color="red",
buttonView.getButton(1).title="LISTA",

m_buttonClicked=!1;
}),

baseView.add(yesButton),
baseView.add(noButton),

messageViews.messageView.add(baseView),

viewDati.add(messageViews.baseView),
viewMessageVisibile=!0;

}

function afterLettureFileSentToProgress(n_record,remote_filename){


glsCheckGiacenze.removeGiacenzeFile("0000"),


GlsGeneral.WriteLog("##### CALLING socket giacenze IN afterLettureFileSentToProgress success callback "),

glsCheckGiacenze.checkGiacenzeProgressStatus("0000","F","","",remote_filename,n_record,function(response){return(


GlsGeneral.WriteLog("##### AFTER CALLING socket giacenze IN afterLettureFileSentToProgress success callback - response  "+JSON.stringify(response)),

"S"==response.Errore?(

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),void



fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nErrore di caricamento, ripetere l'operazione.\r\nSe il problema persiste effettua trasmissione manuale dei dati.","",function(){

m_buttonClicked=!1;

})):void(





glsCheckGiacenze.removeListaAnomalie("0000"),



glsCheckGiacenze.sendLettureTXFileToProgress(function(result){return(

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






0<response.Risposta.length?void(


glsCheckGiacenze.saveListaAnomalie("0000",response.Risposta),


createViewAnomalie()):void






fuoriTuttiMessageManager.showGenericMessage(win,"info","Controlli completati con successo, non sono presenti anomalie.","",function(){

m_buttonClicked=!1;

}));




},function(result){













return GlsGeneral.WriteLog("KO - Letture non trasmesse"),actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nControlli non completati.","",function(){m_buttonClicked=!1});


})));



},function(){














return actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nErrore di comunicazione, ripetere l'operazione.\r\nSe il problema persiste effettua trasmissione manuale dei dati.","",function(){m_buttonClicked=!1});

});

}




















































































































function entCallback(){

if(!_isWaiting&&!


m_buttonClicked){


if(!0===printPanel_visible)


































return void(0==radioGroup.selectedValue||1==radioGroup.selectedValue||2==radioGroup.selectedValue?(0==radioGroup.selectedValue&&(modalita_stampa="SI",message="SEMPRE"),1==radioGroup.selectedValue&&(modalita_stampa="NO",message="MAI"),2==radioGroup.selectedValue&&(modalita_stampa="CO",message="solo per consegna ad altro indirizzo"),lbl_modalitastampa.text="Modalit\xE0 di stampa: "+message,App.UI.notification.showMessage(win,"Selezionata modalit\xE0 di stampa: "+message,function(){return viewDati.remove(printPanel),printPanel_visible=!1,void(m_buttonClicked=!1)})):App.UI.notification.showMessage(win,"Selezionare modalit\xE0 di stampa per proseguire.",function(){m_buttonClicked=!1}));


if(0<edtCodice.value.trim().length){

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader);

var code=GlsGeneral.FormatCodice(edtCodice.value);

1<code.length&&(

m_buttonClicked=!0,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

LetturaGiacenze(code,function(e){

!0===e&&
soundManager.play_600_1000(),


m_buttonClicked=!1,

edtCodice.value="";



}));



}}

}




































































function reconnectRequest(deviceName){

buttonView.getButton(2).color="red",
buttonView.getButton(2).title="NO RING SCAN",
b_paired=!1,

App.UI.notification.showCustomDialog(win,"Ring scanner disconnesso\r\n\r\n"+activeDevice+"\r\n\r\nVerifica che sia acceso e premi RICOLLEGA per riattivare il collegamento.",function(){


""!=btListenEventName&&
bt.removeEventListener("bluetooth:data:"+deviceName,onBtDataReceived),


btListenEventName="",
btPairedDevice="",

setTimeout(function(){


bt.stopService(),

setTimeout(function(){

bt.init(),

setTimeout(function(){



var deviceAddress=Ti.App.Properties.getString("scanner_paired","none");

deviceAddress=deviceAddress.toUpperCase(),
bt_quickPairByAddress_recall=!0,
bt.quickPairByAddress(deviceAddress),



setTimeout(function(){

0==missingMessageShown&&""===btPairedDevice&&(

missingMessageShown++,

App.UI.notification.showMessage(win,"Ring scanner non collegato, verificare che sia acceso e funzionante.",function(){






return bt.abortPairing(deviceName),bt.cancelFindDevices(),void(0<missingMessageShown&&missingMessageShown--);
}));



},1e4);

},500);

},500);

},1e3);

},function(){


},"CHIUDI","RICOLLEGA",!0,!0);

}

function onBtPairedDisconnected(e){

!1==b_paired||



""!=btPairedDevice&&null!=e.deviceName&&null!=e.deviceName&&""!=e.deviceName.trim()&&
e.deviceName.startsWith("RS507")&&(

Ti.App.Properties.removeProperty("stopGetConnectionStats"),

btPairedDevice===e.deviceName&&

reconnectRequest(e.deviceName));





}







function onBtConnectionRequest(e){return(

!1===discoveryCompleted?void

Ti.API.info("#### Refusing connection request: discovery not completed"):



""==btPairedDevice?void(





null!=e.deviceName&&null!=e.deviceName&&""!=e.deviceName.trim()&&

e.deviceName.startsWith("RS507")&&(

Ti.App.Properties.setString("stopGetConnectionStats","stop"),

GlsGeneral.WriteLog("OK - BT Connection Request da "+e.deviceName),



activeDevice=e.deviceName,

btPairedDeviceAddress=e.deviceAddress,

!1==bt_quickPairByAddress_recall&&
bt.quickPair(e.deviceName),

setTimeout(function(){

0==missingMessageShown&&""===btPairedDevice&&(

missingMessageShown++,

App.UI.notification.showMessage(win,"Ring scanner non collegato, verificare che sia acceso e funzionante.",function(){







return bt.abortPairing(e.deviceName),bt.cancelFindDevices(),bt_quickPairByAddress_recall=!1,void(0<missingMessageShown&&missingMessageShown--);
}));



},2e4),

GlsGeneral.WriteLog("OK - BT Dopo quickpair per "+e.deviceName),

Ti.API.info("############ AFTER BT QUICKPAIR for device "+e.deviceName))):void Ti.API.info("#### Refusing connection request: ring scanner already paired is "+btPairedDevice));




}






function onBtDiscovery(e){





if(Ti.API.info("############ IN onBtDiscovery "),GlsGeneral.WriteLog("OK - Bluetooth discovery completato"),"ct60"==Ti.Platform.model.toLowerCase()){

Ti.App.Properties.setString("stopGetConnectionStats","stop"),








Ti.API.info(JSON.stringify(e.devices));var

data=e.devices,
name=[],
address=[];
Object.keys(data).forEach(function(key){
Ti.API.info("Key : "+key+", Value : "+data[key]),

-1<key.indexOf("RS507")&&(
name.push(key),
address.push(data[key]));

});

var result=bt.removeAllPairedDevices();

discoveryCompleted=!0,
newDiscoveryEnabled=!0,

barcodePanel.remove(webViewDetail);

var sectionDispositivi=Ti.UI.createTableViewSection({headerTitle:"Ring scanner trovati"});



if(Ti.API.info("#### name is "+JSON.stringify(name)),0==name.length)

tableDevices=Ti.UI.createTableView({
top:70,
height:"120dp",
backgroundColor:"white",
borderRadius:1,
data:[sectionDispositivi]}),


App.UI.notification.showMessage(win,"Nessun ring scanner trovato.\r\nVerificare che sia acceso e ripetere la ricerca.",function(){

});else

{

for(var counter=0;counter<name.length;counter++)
sectionDispositivi.add(Ti.UI.createTableViewRow({
title:name[counter],
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
backgroundColor:"white"}));



tableDevices=Ti.UI.createTableView({
top:70,
height:"120dp",
backgroundColor:"white",
borderRadius:1,
data:[sectionDispositivi]}),


barcodePanel.add(tableDevices),

tableDevices.addEventListener("click",function(e){

ct60_bond_requested||(


ct60_bond_requested=!0,

e.row.backgroundColor="#1C8BC4",

activeDevice="",
btPairedDevice="",
bt.bondDevice(e.row.title),

active&&
active.show(),


missingMessageShown=0,

setTimeout(function(){

0==missingMessageShown&&""===btPairedDevice&&(

missingMessageShown++,

App.UI.notification.showMessage(win,"Ring scanner non collegato, verificare che sia acceso e funzionante.",function(){







return bt.abortPairing(e.deviceName),bt.cancelFindDevices(),bt_quickPairByAddress_recall=!1,void(0<missingMessageShown&&missingMessageShown--);
}));



},9e4));

});
}






return void(active&&active.hide());
}




activeDevice="";

var btaddress=bt.getBluetoothMacAddress();

btaddress=btaddress.replace(/:/g,""),

btaddress=btaddress.toUpperCase();

var result=bt.removeAllPairedDevices();


Ti.App.Properties.hasProperty("scanner_paired")&&
Ti.App.Properties.removeProperty("scanner_paired");var


pairingBarcodeMgr=require("/libraries/pairingBarcodeManager/pairingBarcodeManager"),
barcode=pairingBarcodeMgr.getPairingBarcode("`3B"+btaddress,9,100);

webViewDetail.html=barcode,

setTimeout(function(){
discoveryCompleted=!0;
},2e3),

setTimeout(function(){

Ti.API.info("###### newDiscoveryEnabled set to true"),

newDiscoveryEnabled=!0;
},3e4),

active&&
active.hide();


}



function onBtDataReceived(e){

var strMacAddress=App.settingsManager.getValue("strMacAddress");

if(e.data.toString()==="X"+strMacAddress+"X")













return webViewDetail.release(),viewDati.remove(barcodePanel),barcodePanel=null,ringScannerEnabled=!0,Ti.App.Properties.setString("scanner_paired",btPairedDeviceAddress),void Ti.App.Properties.setString("scanner_paired_name",btPairedDevice);




if(Titanium.API.info("#################################   in frmLetturaGiacenze e onBtDataReceived  per barcode "+e.data.toString()+" con ringScannerEnabled "+ringScannerEnabled+"    #################################"),!ringScannerEnabled)

return void bt.sendY();


GlsGeneral.WriteLog("OK - LetturaGiacenze, lettura barcode "+e.data.toString()),

edtCodice.value=GlsGeneral.FormatCodice(e.data.toString());
var code=edtCodice.value;

1<code.length&&(

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(null),

b_barcodeReadEnabled=!1,
m_buttonClicked=!0,
App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

LetturaGiacenze(code,function(e){

!0===e&&
soundManager.play_600_1000(),


edtCodice.value="",



b_barcodeReadEnabled=!0,
m_buttonClicked=!1;

}));


}


















function doPair(e){

btPairedDevice=e.device,

GlsGeneral.WriteLog("OK - Bluetooth accoppiato ring scanner "+e.device),

Titanium.API.info("#################################   in frmLetturaAssegnazioneLinea e onBtPaired  per device "+e.device+"    #################################"),

Ti.App.Properties.setString("scanner_type","ringscanner"),

listenForData(e.device),

buttonView.setButtonVisibileStatus(2,!0),

buttonView.getButton(2).color="#BEBEBE",
buttonView.getButton(2).title="RING",
b_paired=!0;


var result=bt.sendBell();

if(!1===result)

reconnectRequest(e.device);else



if(barcodePanel){




var strMacAddress=App.settingsManager.getValue("strMacAddress");
Ti.API.info("##### strMacAddress for confirmation barcode is "+strMacAddress);var
pairingBarcodeMgr=require("/libraries/pairingBarcodeManager/pairingBarcodeManager"),
barcode=pairingBarcodeMgr.getPairingBarcode("X"+strMacAddress+"X",9,100);

"ct60"==Ti.Platform.model.toLowerCase()&&(

barcodePanel.remove(tableDevices),
barcodePanel.add(webViewDetail)),


webViewDetail.html=barcode,


labelPairingdescription.text="Leggi questo barcode con il tuo ring scanner per iniziare a usarlo";

}



}

function onBtPaired(e){

barcodePanel?(

Ti.App.Properties.removeProperty("stopGetConnectionStats"),

App.UI.notification.showMessage(win,"Ring scanner connesso con successo.\r\nLeggi il barcode sullo schermo per procedere.",function(){





return doPair(e),void(missingMessageShown=0);
})):



App.UI.notification.showMessage(win,"Ring scanner ricollegato con successo.\r\nPuoi riprendere le letture.",function(){





return doPair(e),void(missingMessageShown=0);
});



}

function onBtErrorHandler(e){
Ti.API.error("########## Error in bluetooth module: "+e.message),


bt.removeEventListener("bluetooth:error",onBtErrorHandler),
setTimeout(function(){
bt.addEventListener("bluetooth:error",onBtErrorHandler);
},3e3);
}

function onBtMessage(e){

Ti.API.error("############  Bluetooth module message: "+e.message);
}

function stopBluetooth(){

activeDevice="",

discoveryCompleted=!1,

null!=bt&&(

Titanium.API.info("#################################   in stopBluetooth - removing event listeners   #################################"),


bt.removeEventListener("bluetooth:connrequest",onBtConnectionRequest),

bt.removeEventListener("bluetooth:discovery",onBtDiscovery),

bt.removeEventListener("bluetooth:paired",onBtPaired),

bt.removeEventListener("bluetooth:message",onBtMessage),

bt.removeEventListener("bluetooth:error",onBtErrorHandler),

bt.removeEventListener("bluetooth:disconnnotify",onBtPairedDisconnected),

""!=btListenEventName&&(
bt.removeEventListener(btListenEventName,onBtDataReceived),
btListenEventName=""),


Titanium.API.info("#################################   in stopBluetooth - canceling find devices   #################################"),


bt.cancelFindDevices(),
bt_quickPairByAddress_recall=!1,
Titanium.API.info("#################################   in stopBluetooth - stopping services   #################################"),


bt.stopService(),


bt=null);

}














































































































































































function getBaseCodeFromMulticolloBarcode(barcode){

var base=GlsUtil.Left(barcode,11).toLowerCase();

return base;
}



function LetturaGiacenze(sCodice,onCompletedCallback){var

sStartLinea="",
sDataOra="";





if(sCodice=GlsGeneral.CheckCodice(sCodice),""===sCodice)






























return void(Ti.App.Properties.hasProperty("scanner_type")&&"ringscanner"===Ti.App.Properties.getString("scanner_type","")?(ringScannerEnabled=!1,null!=bt&&bt.sendY(),objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),App.UI.notification.showMessage(win,"Barcode non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),ringScannerEnabled=!0,void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))})):(objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),App.UI.notification.showMessage(win,"Barcode non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))})));



objGestioneNotificheLED.notifySUCCESS(),

sStartLinea="***",
sCodiceAutista="0000",
sCodice=sCodice.trim();

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI);
var ret_fdati=fDati.DbTextFind(sTipoLettura+sCodice,1);


if(fDati.DbTextClose(),0<ret_fdati)


Ti.App.Properties.hasProperty("scanner_type")&&"ringscanner"===Ti.App.Properties.getString("scanner_type","")?(
null!=bt&&
bt.sendY(),

objGestioneNotificheLED.notifyERROR(),

Ti.API.info("### RING SCANNER Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto"),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1)):(



objGestioneNotificheLED.notifyERROR(),
objGestioneNotificheLED.setScanningAllowed(!1),
App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){




return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1));
}));else


{



GlsGeneral.WriteLog("Inizio controlli giacenza per barcode "+sCodice+" e autista "+sCodiceAutista.toString());var




base=getBaseCodeFromMulticolloBarcode(sCodice),
fl_stampa=modalita_stampa,
ml=glsCheckGiacenze.getMulticollo(sCodiceAutista,base);






















































































































































return 0<ml.length?fl_stampa="NO":glsCheckGiacenze.addMulticollo(sCodiceAutista,sCodice,base,!1,""),void glsCheckGiacenze.checkGiacenzeProgressStatus(sCodiceAutista,"B",sCodice,fl_stampa,"","",function(result){if(labelSocket.text="",GlsGeneral.WriteLog("Controllo giacenza AVVENUTO per barcode "+sCodice+" e autista "+sCodiceAutista.toString()+" con risposta Progress "+JSON.stringify(result)),glsCheckGiacenze.barcodeNotFound(result))return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void fuoriTuttiMessageManager.showGiacenzeGenericMessage(win,"stop","Barcode non riconosciuto|IMPOSSIBILE PROCEDERE",function(){return objGestioneNotificheLED.setScanningAllowed(!0),m_buttonClicked=!1,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});if("ok"==result.Risposta.trim().toLowerCase()&&(result.Risposta=""),"S"==result.Bloccante)fuoriTuttiMessageManager.showGiacenzeGenericMessage(win,"stop",result.Comunicazione,function(){return m_buttonClicked=!1,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});else{if(""==result.Risposta.trim()&&""==result.Comunicazione.trim()){var aut=result.AutistaAssegnato,Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneGiacenzaAutista(sTipoLettura+sCodice+aut+sStartLinea+sDataOra,sCodiceAutista,fl_stampa),glsCheckGiacenze.appendiRecordGiacenzeFile(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista,fl_stampa),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),refresh(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))}fuoriTuttiMessageManager.showGiacenzeGenericMessage(win,"alert",result.Comunicazione,function(){m_buttonClicked=!1;var aut=result.AutistaAssegnato,Now=App.getDateTimeObject();return sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneGiacenzaAutista(sTipoLettura+sCodice+aut+sStartLinea+sDataOra,sCodiceAutista,fl_stampa),glsCheckGiacenze.appendiRecordGiacenzeFile(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista,fl_stampa),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),refresh(),void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))})}},function(result){GlsGeneral.WriteLog("Controllo in assegnazione FALLITO per barcode "+sCodice+" e autista "+sCodiceAutista.toString()),labelSocket.text="Comunicazione socket con server NON ATTIVA";var Now=App.getDateTimeObject();sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,GlsGeneral.AppendiRecordAssegnazioneGiacenzaAutista(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista,modalita_stampa),glsCheckGiacenze.appendiRecordGiacenzeFile(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,sCodiceAutista,modalita_stampa),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),GlsGeneral.DataIcon(!0),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),refresh(),"function"==typeof onCompletedCallback&&onCompletedCallback(!0)});

}


}

function barcodeReadSuccessCallback(e){




if(Titanium.API.info("#################################   in frmLetturaGiacenze e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),GlsGeneral.WriteLog("OK - LetturaGiacenze, lettura barcode "+e.barcodeData),!!b_barcodeReadEnabled){



try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(e.barcodeData);
var code=edtCodice.value;

1<code.length&&(

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),

b_barcodeReadEnabled=!1,
m_buttonClicked=!0,
App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

LetturaGiacenze(code,function(e){

!0===e&&
soundManager.play_600_1000(),


edtCodice.value="",



b_barcodeReadEnabled=!0,
m_buttonClicked=!1;

}))}


}

function barcodeReadFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaGiacenze e barcodeReadFailureCallback  per barcode     #################################");
}

function barcodeinitFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaGiacenze  barcodeinitFailureCallback   #################################");
}










function buttonTwoCallback(){

""===activeDevice&&(
activeDevice=Ti.App.Properties.getString("scanner_paired_name","")),


!1==b_paired?

reconnectRequest(activeDevice):



App.UI.notification.showCustomDialog(win,"Ring scanner collegato\r\n\r\n\r\n"+activeDevice,function(closeCallback){



var result=!1;

null!=bt&&(

result=bt.sendC()),


!1===result?(

"function"==typeof closeCallback&&
closeCallback(),


setTimeout(function(){
reconnectRequest(activeDevice);
},500)):



setTimeout(function(){

null!=bt&&

bt.sendC(),


setTimeout(function(){

null!=bt&&

bt.sendC(),


setTimeout(function(){

null!=bt&&

bt.sendC();


},1e3);

},1e3);

},1e3);



},function(){


},"CHIUDI","TROVA",!1,!0);



}


function escCallback(){

if(!_isWaiting&&!


m_buttonClicked&&!


viewMessageVisibile){















if(m_buttonClicked=!0,null!=messageViews&&(messageViews.baseView=null,messageViews.messageView=null,messageViews=null,buttonView.setButtonVisibileStatus(1,!1)),!1==printPanel_visible)




return viewDati.add(printPanel),printPanel_visible=!0,void(m_buttonClicked=!1);


GlsGeneral.WriteLog("Verifica presenza letture giacenze non controllate");var

n_record=glsCheckGiacenze.contaRecordLettureFile(),
driver_with_giacenze_data=glsCheckGiacenze.getAllGiacenzeFilesDriver();return(


0<n_record&&0<driver_with_giacenze_data.length?(
GlsGeneral.WriteLog("Trovate letture giacenze non controllate"),void

fuoriTuttiMessageManager.showGenericMessage(win,"alert","Attenzione!\r\nPresenti letture giacenze.\r\n\r\nTerminare le letture o trasmettere i dati.","",function(){






















































return b_barcodeReadEnabled=!1,App.missing(dolphinBarcodeReader)||(dolphinBarcodeReader.releaseBarcode(),dolphinBarcodeReader=null),clearInterval(intervalID),App.missing(keyboard)||(keyboard.isVisible()&&keyboard.close(),keyboard.dispose(),keyboard=null),ObjSocket.removeCallbacks(),ObjSocket.CloseSocketSmart(),glsCheckGiacenze.clearAll(),glsCheckGiacenze.removeAllListaAnomalie(),glsCheckGiacenze.removeAllGiacenzeFiles(),Ti.App.Properties.removeProperty("StopAssTransmission"),Ti.App.Properties.hasProperty("scanner_type")&&Ti.App.Properties.removeProperty("scanner_type"),Ti.App.Properties.hasProperty("stopGetConnectionStats")&&Ti.App.Properties.removeProperty("stopGetConnectionStats"),stopBluetooth(),setTimeout(function(){Titanium.API.info("#################################   turning Bluetooth OFF   #################################");var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOff(),App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)},1e3),void(m_buttonClicked=!1);
})):void(





GlsGeneral.WriteLog("Non trovate letture giacenze non controllate"),

b_barcodeReadEnabled=!1,

!App.missing(dolphinBarcodeReader)&&(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),



!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),




glsCheckGiacenze.clearAll(),

glsCheckGiacenze.removeAllListaAnomalie(),
glsCheckGiacenze.removeAllGiacenzeFiles(),



Ti.App.Properties.hasProperty("scanner_type")&&
Ti.App.Properties.removeProperty("scanner_type"),


Ti.App.Properties.hasProperty("stopGetConnectionStats")&&
Ti.App.Properties.removeProperty("stopGetConnectionStats"),


stopBluetooth(),

setTimeout(function(){
Titanium.API.info("#################################   turning Bluetooth OFF   #################################");

var intentMgr=require("/gls_moduli/intentManager").createIntentManager();
intentMgr.setBTOff(),
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3),

m_buttonClicked=!1))}

}

function buttonOneCallback(){

viewMessageVisibile||


_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

null==messageViews?







createViewAnomalie():(viewDati.add(messageViews.baseView),viewMessageVisibile=!0,messageViews.messageView.scrollTo(0,0)),



m_buttonClicked=!1);

}



































































































function getScanningHtml(){
var html="<!DOCTYPE HTML> <html> <head> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\"> <meta charset=\"UTF-8\"> <title></title> </head>";







return html+="<body style=\"position: relative;top: 0px; left:0px; right:0px; margin-left: 10px; margin-right: 5px; margin-top: 10px; margin-bottom: 2px; \">",html+="<div style=\"display:block;\"><br><strong>Ricerca ring scanner e generazione barcode in corso.</strong><br><br><strong>Attendere prego...</strong></div>",html+="</body> </html>",html;
}Ti.App.Properties.hasProperty("stopGetConnectionStats")&&Ti.App.Properties.removeProperty("stopGetConnectionStats");var sTipoLettura=App.settingsManager.getValue("sTipoLettura"),glsCheckGiacenze=require("/gls_moduli/GlsCheckStock").createGlsCheckStock(),fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages(),GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),ObjSocket=require("/gls_moduli/SMART_BRIDGE_GlsSocketCallback").createTiSocket(),objGestioneNotificheLED=null,dolphinBarcodeReader=null,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaGiacenzeView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaGiacenze.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaGiacenze.esc"),viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaGiacenze.label3"),viewDati.add(label3);var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()}),keyboard.setEnterCallback(entCallback);var lbl_modalitastampa=Titanium.UI.createLabel({width:"100%",height:Ti.UI.SIZE,left:9,top:220,text:"Modalit\xE0 di stampa: ",textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,color:"black",font:{fontSize:16,fontFamily:"Arial"}});viewDati.add(lbl_modalitastampa);var labelSocket=Ti.UI.createLabel(frmSettings.getLabelSocketSettings());labelSocket.text="",viewDati.add(labelSocket);var btnFinish=Ti.UI.createButton(frmSettings.getButtonFinishedSettings());btnFinish.title="OK FINITO",viewDati.add(btnFinish);var anomalie=glsCheckGiacenze.getListaAnomalie("0000");0<anomalie.length&&((void 0).setButtonVisibileStatus(1,!0),(void 0).getButton(1).color="red",(void 0).getButton(1).title="LISTA");var actWin=null,messageViews=null,viewMessageVisibile=!1;;btnFinish.addEventListener("click",function(){if(!m_buttonClicked)return m_buttonClicked=!0,!1==glsCheckGiacenze.hasGiacenzeFileForAutista("0000")?(fuoriTuttiMessageManager.showGenericMessage(win,"alert","Attenzione!\r\nNon sono presenti letture.\r\n\r\nTerminare l'assegnazione.","",function(){m_buttonClicked=!1}),void(m_buttonClicked=!1)):void(actWin=App.UI.notification.showActivityIndicatorLongMessage(win,"Attendere prego\r\n\r\nStiamo elaborando la lista consegne\r\nIl processo potrebbe richiedere qualche istante"),actWin.openAsModal(function(){setTimeout(function(){var n_record=glsCheckGiacenze.contaRecordLettureFile();0==n_record?afterLettureFileSentToProgress(n_record,""):glsCheckGiacenze.sendLettureGiacenzeFileToProgress(function(remote_filename){GlsGeneral.WriteLog("##### SUCCESSO IN sendLettureGiacenzeFileToProgress per autista "+sCodiceAutista+" e file inviato "+remote_filename),afterLettureFileSentToProgress(n_record,remote_filename),m_buttonClicked=!1},function(msg){return GlsGeneral.WriteLog("##### ERRORE IN sendLettureGiacenzeFileToProgress per autista "+sCodiceAutista+" con messaggio "+msg),actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void fuoriTuttiMessageManager.showGenericMessage(win,"stop","Attenzione!\r\n\r\nEffettua trasmissione manuale dei dati.","",function(){return App.missing(dolphinBarcodeReader)||(dolphinBarcodeReader.releaseBarcode(),dolphinBarcodeReader=null),clearInterval(intervalID),ObjSocket.removeCallbacks(),ObjSocket.CloseSocketSmart(),glsCheckGiacenze.clearAll(),glsCheckGiacenze.removeAllListaAnomalie(),Ti.App.Properties.removeProperty("StopAssTransmission"),Ti.App.Properties.hasProperty("scanner_type")&&Ti.App.Properties.removeProperty("scanner_type"),Ti.App.Properties.hasProperty("stopGetConnectionStats")&&Ti.App.Properties.removeProperty("stopGetConnectionStats"),stopBluetooth(),void setTimeout(function(){Titanium.API.info("#################################   turning Bluetooth OFF   #################################");var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOff(),App.UI.navController.goBack(2,App.UI.navController.ANIMATION_MODE_FADE)},1e3)})})},1e3)}))});var printPanel=Ti.UI.createView({backgroundColor:viewDati.backgroundColor,left:"0dp",right:"0dp",top:"100dp",bottom:"0dp",layout:"vertical"}),printPanel_visible=!0,modalita_stampa="",message="";printPanel.add(Titanium.UI.createLabel({width:"100%",height:Ti.UI.SIZE,top:"10dp",text:"Selezionare modalit\xE0 di stampa",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:22,fontFamily:"Arial",fontWeight:"bold"}}));var radioButton=require("ui/handheld/common/component/radioButtonGroup_vertical"),radioGroup=radioButton.createGroup({groupId:1,top:20,left:10,right:10,font:{fontFamily:"Arial",fontSize:18,fontWeight:"bold"},height:400,color:"black",layout:"vertical",radioItemsValue:["Sempre","Mai","Solo per consegna ad altro indirizzo"],radioItemsPadding:30,radioItemsBackgroundSelectedImage:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/radioButtonActive.png",radioItemsBackgroundImage:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/radioButton.png",radioItemsWidth:33,radioItemsHeight:34});printPanel.add(radioGroup),viewDati.add(printPanel);var bt=null,activeDevice="",discoveryCompleted=!1,btPairedDevice="",missingMessageShown=0,btPairedDeviceAddress="";Ti.App.Properties.hasProperty("scanner_paired")&&(btPairedDeviceAddress=Ti.App.Properties.getString("scanner_paired"));var newDiscoveryEnabled=!1,tableDevices=null,ct60_bond_requested=!1,ringScannerEnabled=!1,btListenEventName="",listenForData=function(deviceName){GlsGeneral.WriteLog("OK - Bluetooth impostata ricezione dati da "+deviceName),Titanium.API.info("#################################   in frmLetturaAssegnazioneLinea e listenForData  per device "+deviceName+"    #################################"),""===btListenEventName&&(btListenEventName="bluetooth:data:"+deviceName,bt.addEventListener("bluetooth:data:"+deviceName,onBtDataReceived))},b_paired=!1;;;if("Checked"==App.settingsManager.getValue("sFlagRingScanner")&&(!Ti.App.Properties.hasProperty("scanner_type")||"builtin"!==Ti.App.Properties.getString("scanner_type",""))){var barcodePanel=Ti.UI.createView({backgroundColor:viewDati.backgroundColor,left:"0dp",right:"0dp",top:"100dp",bottom:"0dp"}),active=Ti.UI.createActivityIndicator({width:"30dp",height:"30dp",top:"150dp",zIndex:1e4,style:Ti.UI.ActivityIndicatorStyle.BIG_DARK});barcodePanel.add(active),active.show();var labelPairingdescription=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:18},color:"black",left:15,right:15,top:2,text:"ct60"==Ti.Platform.model.toLowerCase()?"Per lavorare con il ring scanner scegli il tuo dalla lista":"Per lavorare con il ring scanner leggi il barcode sullo schermo"});barcodePanel.add(labelPairingdescription);var labelControlloLinea=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:16},color:"black",bottom:80});barcodePanel.add(labelControlloLinea),labelControlloLinea.text="";var buttonBuiltin=Ti.UI.createButton({font:{fontFamily:"Arial",fontSize:20},color:"black",borderColor:"black",borderWidth:1,textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,backgroundColor:"#C0C0C0",bottom:20,height:39,title:"UTILIZZA BARCODE INTERNO"});buttonBuiltin.addEventListener("click",function(e){viewDati.remove(barcodePanel),barcodePanel=null,buttonView.setButtonVisibileStatus(2,!1),Ti.App.Properties.setString("scanner_type","builtin"),dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback}),stopBluetooth(),setTimeout(function(){Titanium.API.info("#################################   turning Bluetooth OFF   #################################");var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOff()},2e3)}),barcodePanel.add(buttonBuiltin);var webViewDetail=Ti.UI.createWebView({top:70,scalesPageToFit:!1,enableZoomControls:!1,height:"120dp",backgroundColor:"white",lightTouchEnabled:!1,borderRadius:1,zIndex:1e3});barcodePanel.add(webViewDetail);var buttonRedoDiscovery=Ti.UI.createButton({font:{fontFamily:"Arial",fontSize:20},color:"black",borderColor:"black",borderWidth:1,textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,backgroundColor:"#C0C0C0",top:210,height:39,visible:!0,title:"ESEGUI NUOVA RICERCA"});buttonRedoDiscovery.addEventListener("click",function(){!1==newDiscoveryEnabled||!0===discoveryCompleted&&(discoveryCompleted=!1,newDiscoveryEnabled=!1,b_paired=!1,Ti.App.Properties.hasProperty("scanner_paired")&&(Ti.App.Properties.removeProperty("scanner_paired"),Ti.App.Properties.removeProperty("scanner_paired_name")),webViewDetail.html=getScanningHtml(),active&&active.show(),ct60_bond_requested=!1,bt.removeAllPairedDevices(),bt_quickPairByAddress_recall=!1,bt.findDevices())}),barcodePanel.add(buttonRedoDiscovery),viewDati.add(barcodePanel)}var sCodiceAutista="0000";;;;var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),m_buttonClicked=!1;;var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,buttonOneCallback,buttonTwoCallback,null);win.add(buttonView);var _isInitializing=!1,_isWaiting=!0;Titanium.UI.Android.hideSoftKeyboard(),App.debugInfoEnabled&&Ti.API.info("**** ending window at: "+App.getDate()),App.debugInfoEnabled&&Ti.API.info("****** frmLetturaGiacenzeView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),win.reload=function(){},win.paused=function(){},win.doInit=function(){},win.checkForUpdates=function(){};{function onLoad(){_isWaiting=!1,b_barcodeReadEnabled=!0,battery&&(battery.startMonitoring(),battery.refresh()),intervalID=setInterval(function(){refresh()},6e4)}function onCloseCleanup(){battery&&battery.stopMonitoring(),clearInterval(intervalID)}function refresh(){try{0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?App.settingsManager.setValue("bDataOn",!0):App.settingsManager.setValue("bDataOn",!1),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo(),battery&&battery.refresh()}catch(exception){}}var intervalID=-1;;;}

var bt_quickPairByAddress_recall=!1;




























































































































































































return win.onAnimationCompleted=function(){"Checked"===App.settingsManager.getValue("sFlagRingScanner")?Ti.App.Properties.hasProperty("scanner_type")&&"builtin"===Ti.App.Properties.getString("scanner_type","")?(dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback})):(!Ti.App.Properties.hasProperty("scanner_type")||"builtin"!==Ti.App.Properties.getString("scanner_type",""))&&(webViewDetail.html=getScanningHtml(),setTimeout(function(){if("ct50"==Ti.Platform.model.toLowerCase()?(Ti.API.info("#### calling require for module ch.iconmedia.bluetooth "),bt=require("ch.iconmedia.bluetooth")):(Ti.API.info("#### calling require for module ch.iconmedia.bluetoothct60 "),bt=require("ch.iconmedia.bluetoothct60")),null==bt)"ct50"==Ti.Platform.model.toLowerCase()?(Ti.API.info("#### require for module ch.iconmedia.bluetooth returned null module reference "),alert("Bluetooth module not available")):(Ti.API.info("#### require for module ch.iconmedia.bluetoothct60 returned null module reference "),alert("Bluetooth module not available"));else if(bt.init(),bt.setInputBuffer(4096),bt.setOutputBuffer(4096),bt.setReadSize(512),bt.addEventListener("bluetooth:connrequest",onBtConnectionRequest),bt.addEventListener("bluetooth:discovery",onBtDiscovery),bt.addEventListener("bluetooth:paired",onBtPaired),bt.addEventListener("bluetooth:message",onBtMessage),bt.addEventListener("bluetooth:error",onBtErrorHandler),bt.addEventListener("bluetooth:disconnnotify",onBtPairedDisconnected),Ti.App.Properties.hasProperty("scanner_paired")){var deviceAddress=Ti.App.Properties.getString("scanner_paired","none");deviceAddress=deviceAddress.toUpperCase(),Ti.API.info("###### FOUND PREVIOUS DEVICE "+deviceAddress);var regex=/^([0-9A-F]{2}[:-]){5}([0-9A-F]{2})$/;regex.test(deviceAddress)?(discoveryCompleted=!0,newDiscoveryEnabled=!0,active.hide(),bt_quickPairByAddress_recall=!0,bt.quickPairByAddress(deviceAddress),setTimeout(function(){0==missingMessageShown&&""===btPairedDevice&&(missingMessageShown++,App.UI.notification.showMessage(win,"Ring scanner non collegato, verificare che sia acceso e funzionante.",function(){return buttonView.setButtonVisibileStatus(2,!0),buttonView.getButton(2).color="red",buttonView.getButton(2).title="NO RING SCAN",b_paired=!1,bt.cancelFindDevices(),bt_quickPairByAddress_recall=!1,void(0<missingMessageShown&&missingMessageShown--)}))},1e4)):(Ti.App.Properties.removeProperty("scanner_paired"),btPairedDeviceAddress="",bt_quickPairByAddress_recall=!1,bt.findDevices(),ct60_bond_requested=!1)}else bt_quickPairByAddress_recall=!1,bt.findDevices(),ct60_bond_requested=!1},1e3)):(dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback})),dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaGiacenzeView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaGiacenzeView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};