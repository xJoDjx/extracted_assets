



exports.getactivationByodSettingIMEI=function(onOk){












function onBack(event){

}



































































































































































































function checkIMEI(IMEI){

var actWindow=App.UI.notification.showActivityIndicator(self,"Attendere prego...");

actWindow.openAsModal(function(){

setTimeout(function(){

setTimeout(function(){

var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();

wsCaller.ws_smartdriverEasy_ControlloStatoIMEI(IMEI,function(result){



Ti.App.Properties.setInt("semaforo",1),

Ti.API.info("@@@@@@@@ INFO CONNESSIONE --> "+result);var

data=result.split("|"),

stato=data[0];


"0"===stato?(

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,

App.UI.notification.showMessage(self,"SMARTPHONE NON AUTORIZZATO: Verificare che il proprio responsabile abbia attivato lo stesso codice IMEI nel portale PDA",function(){
clicked=!1;

})):

"2"===stato?(

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,

App.UI.notification.showMessage(self,"Lo smartphone \xE8 sospeso, contattare il responsabile di sede.",function(){
clicked=!1;

})):

"3"===stato?(

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,

App.UI.notification.showMessage(self,data[2],function(){

clicked=!1;


})):(



objDeviceInfo.writeFileCodeIMEI(IMEI),
onOk());


},function(result){

Ti.App.Properties.setInt("semaforo",0),
actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,
App.UI.notification.showMessage(self,"Errore durante il controllo di attivazione, verificare la connessione a internet e riprovare.",function(){
clicked=!1;

});
});

},1e3);

},3e3);

});

}



function onCloseCleanup(){

App.debugInfoEnabled&&
Ti.API.info("Closing activation code Window"),

App.isAndroid&&
self.removeEventListener("androidback",onBack),


keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null;

}var App=require("/lib/setup").App,GlsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),_debugInfoEnabled=!0,self=App.createBaseControllerWindow();self.addEventListener("androidback",onBack),self.backgroundColor="white";var label=Ti.UI.createLabel({top:30,font:{fontSize:24,fontFamily:"Arial"},color:"black",left:30,right:30,text:"INSERISCI IL CODICE IMEI DI QUESTO TELEFONO"});self.add(label);var info_IMEI="<p>L\u2019IMEI \xE8 riportato sull\u2019etichetta incollata sul lato corto della scatola originale, \xE8 il codice di 15 cifre sotto il codice a barre. <br> Puoi anche trovarlo nel men\xF9 Impostazioni > Informazioni sul telefono > Stato > Dati IMEI o digitando il codice *#06# dalla tastiera numerica <br><br>N.B. nel caso di doppio IMEI, \xE8 valido solo il PRIMO!</p>",label_info=Ti.UI.createLabel({left:10,right:10,top:310,font:{fontSize:18,fontFamily:"Arial"},textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,color:"black",html:"<p>L\u2019IMEI \xE8 riportato sull\u2019etichetta incollata sul lato corto della scatola originale, \xE8 il codice di 15 cifre sotto il codice a barre. <br> Puoi anche trovarlo nel men\xF9 Impostazioni > Informazioni sul telefono > Stato > Dati IMEI o digitando il codice *#06# dalla tastiera numerica <br><br>N.B. nel caso di doppio IMEI, \xE8 valido solo il PRIMO!</p>"});self.add(label_info);var textCode=Ti.UI.createTextField({font:{fontFamily:"Arial",fontSize:24,fontWeight:"bold"},top:100,height:60,hintText:"Inserire il Codice SIM",color:"black",backgroundColor:"white",borderColor:"black",borderWidth:1,left:5,right:5,maxLength:15,autocorrect:!1,autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE});textCode.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS,self.add(textCode);var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!1,self),textCode.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(textCode),keyboard.show())});var barcodeButton=Ti.UI.createButton({backgroundColor:"black",color:"white",title:"SCAN BARCODE",left:5,right:5,top:190});self.add(barcodeButton),barcodeButton.addEventListener("click",function(){if(!0!=clicked){var barcodeModule="ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD";require("ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD").showActivationBarcodeReader(function(valueImei,responseCallback,IMEInotValidCallBack){if(Titanium.API.info("codice letto:"+valueImei),null==valueImei.match(/^[0-9]{15}(,[0-9]{15})*$/)){IMEInotValidCallBack();var toastNotification=Ti.UI.createNotification({width:Ti.Platform.displayCaps.platformWidth,message:"IMEI NON VALIDO",duration:Ti.UI.NOTIFICATION_DURATION_SHORT});toastNotification.show()}else textCode.value=valueImei,responseCallback()},function(){Titanium.API.info("#################################  showActivationBarcodeReader onBarcodeCancel #################################")},function(){Titanium.API.info("#################################  showActivationBarcodeReader onBarcodeFailure #################################")}),clicked=!1}});var acceptButton=Ti.UI.createButton({backgroundColor:"black",color:"white",title:"INVIO",left:5,right:5,top:245});self.add(acceptButton);var clicked=!1,terminatore=function(strRiga){return-1<strRiga.indexOf("\r\n")?"\r\n":"\n"};acceptButton.addEventListener("click",function(){if(!0!=clicked){if(clicked=!0,""!==textCode.value.trim()){var IMEI=textCode.value.trim();if(null==IMEI.match(/^[0-9]+$/))return void App.UI.notification.showMessage(self,"L'IMEI deve essere numerico!",function(){clicked=!1});if(15!=IMEI.length)return void App.UI.notification.showMessage(self,"Lunghezza IMEI non corretta!(Deve essere di 15 cifre)",function(){clicked=!1});objDeviceInfo.writeFileCodeIMEI(IMEI),onOk()}clicked=!1}});;self.addEventListener("close",onCloseCleanup);;














return self.cleanListener=function(){self.removeEventListener("close",onCloseCleanup),self.removeEventListener("open",onOpen)},self.openAsModal=function(){self.open()},self;

};