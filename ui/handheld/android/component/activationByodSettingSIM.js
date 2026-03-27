



exports.getactivationByodSettingSIM=function(onOk){













function onBack(event){

}


































































































































































































function checkSerialSIM(numeroSerieSIM){

var actWindow=App.UI.notification.showActivityIndicator(self,"Attendere prego...");

actWindow.openAsModal(function(){

setTimeout(function(){

setTimeout(function(){var



wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService(),

androidUtils=require("ch.iconmedia.androidutils"),

providerFromPhone=androidUtils.getNetworkOperatorName(),
IP=androidUtils.getCellularIpAddress(),

carrier="NSIM";

-1===providerFromPhone.toLowerCase().indexOf("wind")?

-1===providerFromPhone.toLowerCase().indexOf("voda")?

providerFromPhone.toLowerCase().startsWith("vf ")?

carrier="VODA":

-1!==providerFromPhone.toLowerCase().indexOf("tim")&&(
carrier="TIM"):carrier="VODA":carrier="WIND";





















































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

}var App=require("/lib/setup").App,GlsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),_debugInfoEnabled=!0,self=App.createBaseControllerWindow();self.addEventListener("androidback",onBack),self.backgroundColor="white";var label=Ti.UI.createLabel({top:30,font:{fontSize:24,fontFamily:"Arial"},color:"black",left:30,right:30,text:"INSERISCI IL CODICE ICCID DELLA TUA SIM"});self.add(label);var info_SIM="<p>Il codice seriale SIM (codice ICCID) \xE8 un numero solitamente a 19 cifre che viene ancora stampato sulla scheda telefonica stessa o sul cartoncino della Sim (scheda di plastica in cui era inserita la Sim quando \xE8 stata acquistata).</p>",label_info=Ti.UI.createLabel({left:10,right:10,top:310,font:{fontSize:18,fontFamily:"Arial"},textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,color:"black",html:"<p>Il codice seriale SIM (codice ICCID) \xE8 un numero solitamente a 19 cifre che viene ancora stampato sulla scheda telefonica stessa o sul cartoncino della Sim (scheda di plastica in cui era inserita la Sim quando \xE8 stata acquistata).</p>"});self.add(label_info);var textCode=Ti.UI.createTextField({font:{fontFamily:"Arial",fontSize:24,fontWeight:"bold"},top:100,height:60,hintText:"Inserire numero Seriale SIM",color:"black",backgroundColor:"white",borderColor:"black",borderWidth:1,left:5,right:5,maxLength:22,autocorrect:!1,autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE});textCode.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS,self.add(textCode);var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!1,self),textCode.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(textCode),keyboard.show())});var barcodeButton=Ti.UI.createButton({backgroundColor:"black",color:"white",title:"SCAN BARCODE",left:5,right:5,top:190});self.add(barcodeButton),barcodeButton.addEventListener("click",function(){if(!0!==clicked){var barcodeModule="ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD";require("ui/handheld/android/component/scanditBarcodeReaderMultipleScreenWindow_BYOD").showActivationBarcodeReader(function(valueSIM,responseCallback,SIMnotValidCallBack){if(Titanium.API.info("codice letto:"+valueSIM),null==valueSIM.match(/^[0-9]+$/)||19>valueSIM.length){SIMnotValidCallBack();var toastNotification=Ti.UI.createNotification({width:Ti.Platform.displayCaps.platformWidth,message:"ICCID NON VALIDO",duration:Ti.UI.NOTIFICATION_DURATION_SHORT});toastNotification.show()}else textCode.value=valueSIM,responseCallback()},function(){Titanium.API.info("#################################  showActivationBarcodeReader onBarcodeCancel #################################")},function(){Titanium.API.info("#################################  showActivationBarcodeReader onBarcodeFailure #################################")}),clicked=!1}});var acceptButton=Ti.UI.createButton({backgroundColor:"black",color:"white",title:"INVIO",left:5,right:5,top:245});self.add(acceptButton);var clicked=!1,terminatore=function(strRiga){return-1<strRiga.indexOf("\r\n")?"\r\n":"\n"};acceptButton.addEventListener("click",function(){if(!0!=clicked){if(clicked=!0,""!==textCode.value.trim()){var numeroSerieSIM=textCode.value.trim();if(null==numeroSerieSIM.match(/^[0-9]+$/))return void App.UI.notification.showMessage(self,"L'ICCID deve essere numerico!",function(){clicked=!1});if(19>numeroSerieSIM.length)return void App.UI.notification.showMessage(self,"Lunghezza ICCID non corretta!",function(){clicked=!1});objDeviceInfo.writeFileCodeSIM(numeroSerieSIM),onOk()}clicked=!1}});;self.addEventListener("close",onCloseCleanup);;














return self.cleanListener=function(){self.removeEventListener("close",onCloseCleanup),self.removeEventListener("open",onOpen)},self.openAsModal=function(){self.open()},self;

};