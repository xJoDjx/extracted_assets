














var App=require("/lib/setup").App;

exports.getCenterView=function(){



























































































































































































































































































































function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,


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

},1e3));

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







return bt.abortPairing(deviceName),bt.cancelFindDevices(),bt_quickPairByAddress_recall=!1,void(0<missingMessageShown&&missingMessageShown--);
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

var strMacAddress=App.settingsManager.getValue("strMacAddress");return(

e.data.toString()==="X"+strMacAddress+"X"?(

webViewDetail.release(),

viewDati.remove(barcodePanel),

barcodePanel=null,

ringScannerEnabled=!0,


Ti.App.Properties.setString("scanner_paired",btPairedDeviceAddress),void
Ti.App.Properties.setString("scanner_paired_name",btPairedDevice)):(




Titanium.API.info("#################################   in frmSceltaArriviPartenzeSedi e onBtDataReceived  per barcode "+e.data.toString()+" con ringScannerEnabled "+ringScannerEnabled+"    #################################"),

!ringScannerEnabled)?void
bt.sendY():void 0);





}


















function doPair(e){

btPairedDevice=e.device,

GlsGeneral.WriteLog("OK - Bluetooth accoppiato ring scanner "+e.device),

Titanium.API.info("#################################   in frmSceltaArriviPartenzeSedi e onBtPaired  per device "+e.device+"    #################################"),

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






















































































































































































































































function getScanningHtml(){
var html="<!DOCTYPE HTML> <html> <head> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\"> <meta charset=\"UTF-8\"> <title></title> </head>";







return html+="<body style=\"position: relative;top: 0px; left:0px; right:0px; margin-left: 10px; margin-right: 5px; margin-top: 10px; margin-bottom: 2px; \">",html+="<div style=\"display:block;\"><br><strong>Ricerca ring scanner e generazione barcode in corso.</strong><br><br><strong>Attendere prego...</strong></div>",html+="</body> </html>",html;
}Ti.App.Properties.hasProperty("stopGetConnectionStats")&&Ti.App.Properties.removeProperty("stopGetConnectionStats");var ObjSocket=require("/gls_moduli/GlsSocketCallback").createTiSocket(),modGabbie=require("/gls_moduli/modGabbie").createModGabbieManager(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmSceltaArriviPartenzeSediView_Settings").createSettingsManager(),label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmSceltaArriviPartenzeSedi.label2");var sem=null;if(!0===App.byod_release){label2.top+=30;var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var btnPrg1=Ti.UI.createButton(frmSettings.getbtnPrg1Settings());btnPrg1.title=App.localeManager.i18n.getString("frmSceltaArriviPartenzeSedi.btnArrivo"),viewDati.add(btnPrg1);var m_buttonClicked=!1,actWin=null;btnPrg1.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){App.settingsManager.setValue("frmGestioneGabbieSedi_ESC",!1),App.settingsManager.setValue("ProcessoLetturaGabbie",App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO);var InfoLinea=modGabbie.getEmptyLinea();if(InfoLinea.SiglaDestinazione=App.network.GetSiglaSedebyDns(),InfoLinea.TipoInfraStruttura=modGabbie.GetTipoInfrastrutturaBySigla(App.settingsManager.getValue("ProcessoLetturaGabbie")===App.glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.SiglaProvenienza:InfoLinea.SiglaDestinazione),InfoLinea.ProcessoLetturaGabbie=App.settingsManager.getValue("ProcessoLetturaGabbie"),modGabbie.setInfoLinea(InfoLinea),modGabbie.SetVariabiliLineaLavoro(InfoLinea),App.settingsManager.setValue("StatoAutomaSedi",App.glsGlobal.AutomaGabbieState.LEGGI_GABBIA),"Checked"!==App.settingsManager.getValue("sFlagRingScanner")){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmGestioneGabbieSediScreenWindow",pageWindow,{params:{modeType:"sceltaArriviPartenze"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1}else{var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOn(),Ti.App.Properties.hasProperty("scanner_type")&&Ti.App.Properties.removeProperty("scanner_type"),setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmGestioneGabbieSediScreenWindow",pageWindow,{params:{modeType:"sceltaArriviPartenze"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},2e3)}},250)}))});var btnPrg2=Ti.UI.createButton(frmSettings.getbtnPrg2Settings());btnPrg2.title=App.localeManager.i18n.getString("frmSceltaArriviPartenzeSedi.btnPartenza"),viewDati.add(btnPrg2),btnPrg2.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){App.settingsManager.setValue("frmGestioneGabbieSedi_ESC",!1),App.settingsManager.setValue("ProcessoLetturaGabbie",App.glsGlobal.TagProcessoLetturaGabbie.PARTENZA);var sDataChkLineaDiretta=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILE_DATA_CHK_LINEADIRETTA,""),Now=App.getDateTimeObject(),m_now=Now.day+"/"+Now.month+"/"+Now.year;if(sDataChkLineaDiretta!==m_now)App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILE_DATA_CHK_LINEADIRETTA,m_now),GlsGeneral.WriteLog("OK - Sede Check per linea Diretta"),GestioneXML.IsLineaDiretta(App.network.GetSiglaSedebyDns(),function(result){var iAttivaLineeDirettexGabbie;if(!0===result?(iAttivaLineeDirettexGabbie=1,GlsGeneral.WriteLog("OK - Sede Linea Diretta")):(iAttivaLineeDirettexGabbie=0,GlsGeneral.WriteLog("OK - Sede Linea InDiretta")),App.settingsManager.setValue("iAttivaLineeDirettexGabbie",iAttivaLineeDirettexGabbie),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEATTIVALINEEDIRETTEXGABBIE,iAttivaLineeDirettexGabbie),"Checked"!==App.settingsManager.getValue("sFlagRingScanner")){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaSegnacolloSediScreenWindow",pageWindow,{params:{modeType:"sceltaArriviPartenze"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1}else{var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOn(),Ti.App.Properties.hasProperty("scanner_type")&&Ti.App.Properties.removeProperty("scanner_type"),setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaSegnacolloSediScreenWindow",pageWindow,{params:{modeType:"sceltaArriviPartenze"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},2e3)}});else if("Checked"!==App.settingsManager.getValue("sFlagRingScanner")){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaSegnacolloSediScreenWindow",pageWindow,{params:{modeType:"sceltaArriviPartenze"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1}else{var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOn(),Ti.App.Properties.hasProperty("scanner_type")&&Ti.App.Properties.removeProperty("scanner_type"),setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmLetturaSegnacolloSediScreenWindow",pageWindow,{params:{modeType:"sceltaArriviPartenze"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},2e3)}},250)}))});var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),bt=null,activeDevice="",discoveryCompleted=!1,btPairedDevice="",missingMessageShown=0,btPairedDeviceAddress="";Ti.App.Properties.hasProperty("scanner_paired")&&(btPairedDeviceAddress=Ti.App.Properties.getString("scanner_paired"));var newDiscoveryEnabled=!1,tableDevices=null,ct60_bond_requested=!1,ringScannerEnabled=!1,btListenEventName="",listenForData=function(deviceName){GlsGeneral.WriteLog("OK - Bluetooth impostata ricezione dati da "+deviceName),Titanium.API.info("#################################   in frmSceltaArriviPartenzeSedi e listenForData  per device "+deviceName+"    #################################"),""===btListenEventName&&(btListenEventName="bluetooth:data:"+deviceName,bt.addEventListener("bluetooth:data:"+deviceName,onBtDataReceived))},b_paired=!1;;;if("Checked"==App.settingsManager.getValue("sFlagRingScanner")&&(!Ti.App.Properties.hasProperty("scanner_type")||"builtin"!==Ti.App.Properties.getString("scanner_type",""))){var barcodePanel=Ti.UI.createView({backgroundColor:viewDati.backgroundColor,left:"0dp",right:"0dp",top:"80dp",bottom:"0dp"}),active=Ti.UI.createActivityIndicator({width:"30dp",height:"30dp",top:"150dp",zIndex:1e4,style:Ti.UI.ActivityIndicatorStyle.BIG_DARK});barcodePanel.add(active),active.show();var labelPairingdescription=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:18},color:"black",left:15,right:15,top:2,text:"ct60"==Ti.Platform.model.toLowerCase()?"Per lavorare con il ring scanner scegli il tuo dalla lista":"Per lavorare con il ring scanner leggi il barcode sullo schermo"});barcodePanel.add(labelPairingdescription);var labelControlloLinea=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:16},color:"black",bottom:80});barcodePanel.add(labelControlloLinea),labelControlloLinea.text="";var buttonBuiltin=Ti.UI.createButton({font:{fontFamily:"Arial",fontSize:20},color:"black",borderColor:"black",borderWidth:1,textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,backgroundColor:"#C0C0C0",bottom:20,height:39,title:"UTILIZZA BARCODE INTERNO"});buttonBuiltin.addEventListener("click",function(e){viewDati.remove(barcodePanel),barcodePanel=null,buttonView.setButtonVisibileStatus(2,!1),Ti.App.Properties.setString("scanner_type","builtin"),stopBluetooth(),setTimeout(function(){Titanium.API.info("#################################   turning Bluetooth OFF   #################################");var intentMgr=require("/gls_moduli/intentManager").createIntentManager();intentMgr.setBTOff()},2e3)}),barcodePanel.add(buttonBuiltin);var webViewDetail=Ti.UI.createWebView({top:70,scalesPageToFit:!1,enableZoomControls:!1,height:"120dp",backgroundColor:"white",lightTouchEnabled:!1,borderRadius:1,zIndex:1e3});barcodePanel.add(webViewDetail);var buttonRedoDiscovery=Ti.UI.createButton({font:{fontFamily:"Arial",fontSize:20},color:"black",borderColor:"black",borderWidth:1,textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,backgroundColor:"#C0C0C0",top:210,height:39,visible:!0,title:"ESEGUI NUOVA RICERCA"});buttonRedoDiscovery.addEventListener("click",function(){!1==newDiscoveryEnabled||!0===discoveryCompleted&&(discoveryCompleted=!1,newDiscoveryEnabled=!1,b_paired=!1,Ti.App.Properties.hasProperty("scanner_paired")&&(Ti.App.Properties.removeProperty("scanner_paired"),Ti.App.Properties.removeProperty("scanner_paired_name")),webViewDetail.html=getScanningHtml(),active&&active.show(),ct60_bond_requested=!1,bt.removeAllPairedDevices(),bt_quickPairByAddress_recall=!1,bt.findDevices())}),barcodePanel.add(buttonRedoDiscovery),viewDati.add(barcodePanel)}var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,null,null,null);win.add(buttonView);var _isInitializing=!1,_isWaiting=!0;Titanium.UI.Android.hideSoftKeyboard(),App.debugInfoEnabled&&Ti.API.info("**** ending window at: "+App.getDate()),App.debugInfoEnabled&&Ti.API.info("****** frmSceltaArriviPartenzeSediView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),win.reload=function(){},win.paused=function(){},win.doInit=function(){},win.checkForUpdates=function(){};{function onLoad(){_isWaiting=!1,intervalID=setInterval(function(){refresh()},6e4)}function onCloseCleanup(){clearInterval(intervalID)}function refresh(){try{0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?App.settingsManager.setValue("bDataOn",!0):App.settingsManager.setValue("bDataOn",!1),!0==App.settingsManager.getValue("bDataOn")?dataIn.setDataInYes():dataIn.setDataInNo()}catch(exception){}}var intervalID=-1;;;}

var bt_quickPairByAddress_recall=!1;


















































































































































































return win.onAnimationCompleted=function(){"Checked"!==App.settingsManager.getValue("sFlagRingScanner")||Ti.App.Properties.hasProperty("scanner_type")&&"builtin"===Ti.App.Properties.getString("scanner_type","")||(!Ti.App.Properties.hasProperty("scanner_type")||"builtin"!==Ti.App.Properties.getString("scanner_type",""))&&(webViewDetail.html=getScanningHtml(),setTimeout(function(){if("ct50"==Ti.Platform.model.toLowerCase()?(Ti.API.info("#### calling require for module ch.iconmedia.bluetooth "),bt=require("ch.iconmedia.bluetooth")):(Ti.API.info("#### calling require for module ch.iconmedia.bluetoothct60 "),bt=require("ch.iconmedia.bluetoothct60")),null==bt)"ct50"==Ti.Platform.model.toLowerCase()?(Ti.API.info("#### require for module ch.iconmedia.bluetooth returned null module reference "),alert("Bluetooth module not available")):(Ti.API.info("#### require for module ch.iconmedia.bluetoothct60 returned null module reference "),alert("Bluetooth module not available"));else if(bt.init(),bt.setInputBuffer(4096),bt.setOutputBuffer(4096),bt.setReadSize(512),bt.addEventListener("bluetooth:connrequest",onBtConnectionRequest),bt.addEventListener("bluetooth:discovery",onBtDiscovery),bt.addEventListener("bluetooth:paired",onBtPaired),bt.addEventListener("bluetooth:message",onBtMessage),bt.addEventListener("bluetooth:error",onBtErrorHandler),bt.addEventListener("bluetooth:disconnnotify",onBtPairedDisconnected),Ti.App.Properties.hasProperty("scanner_paired")){var deviceAddress=Ti.App.Properties.getString("scanner_paired","none");deviceAddress=deviceAddress.toUpperCase(),Ti.API.info("###### FOUND PREVIOUS DEVICE "+deviceAddress);var regex=/^([0-9A-F]{2}[:-]){5}([0-9A-F]{2})$/;regex.test(deviceAddress)?(discoveryCompleted=!0,newDiscoveryEnabled=!0,active.hide(),bt_quickPairByAddress_recall=!0,bt.quickPairByAddress(deviceAddress),setTimeout(function(){0==missingMessageShown&&""===btPairedDevice&&(missingMessageShown++,App.UI.notification.showMessage(win,"Ring scanner non collegato, verificare che sia acceso e funzionante.",function(){return buttonView.setButtonVisibileStatus(2,!0),buttonView.getButton(2).color="red",buttonView.getButton(2).title="NO RING SCAN",b_paired=!1,bt.cancelFindDevices(),bt_quickPairByAddress_recall=!1,ct60_bond_requested=!1,void(0<missingMessageShown&&missingMessageShown--)}))},1e4)):(Ti.App.Properties.removeProperty("scanner_paired"),btPairedDeviceAddress="",bt_quickPairByAddress_recall=!1,bt.findDevices(),ct60_bond_requested=!1)}else bt_quickPairByAddress_recall=!1,bt.findDevices(),ct60_bond_requested=!1},1e3)),dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmSceltaArriviPartenzeSediView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmSceltaArriviPartenzeSediView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};