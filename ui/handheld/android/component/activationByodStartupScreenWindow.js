



exports.getActivationCodeWindow=function(onOk){














function onBack(event){

}


































































































































































































































































































































































































































































































































function startApp(result){





if(Ti.App.Properties.setString("smartdriver_easy","easy"),label.text="MAGAZZINO EASY\r\n\rIMEI ATTIVO, AVVIO IN CORSO...",null!=result){var


info_parts=result.split("|"),

ws_url="",
app_version="",
min_version="4.46",
st="",
last_date="",


received_sede="",
received_IP_sede="";





















if(2==info_parts.length?(ws_url=info_parts[0],app_version=info_parts[1]):(st=info_parts[0],last_date=info_parts[1],ws_url=info_parts[2],app_version=info_parts[3],received_sede=info_parts[4],received_IP_sede=info_parts[5],Ti.API.info("@@@@@@@@ received_sede "+received_sede),Ti.API.info("@@@@@@@@ received_IP_sede "+received_IP_sede)),ws_url=require("/gls_moduli/GlsBaseUrl").getBaseUrl(),""!=last_date.trim()){

var pt=last_date.split("-");

Ti.App.Properties.setString("last_validity_date",pt[2]+"/"+pt[1]+"/"+pt[0]);
}else
Ti.App.Properties.removeProperty("last_validity_date");


Ti.App.Properties.setString("app_version",app_version),
Ti.App.Properties.setString("min_version",min_version);

}


Ti.API.info("@@@@@@@@ Preparazione struttura cartelle ");var


path=App.getAndroidAppData(),


dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_DOWNLOADPATH);
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOADPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOADPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOAD_TMP),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOAD_TMP),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_TRXFIRMEDIGITALIPATH),
dir.exists()||
dir.createDirectory(),



dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_NONFIRMEPATH),
dir.exists()||
dir.createDirectory(),


Ti.API.info("@@@@@@@@ Controllo presenza file setup.ini ");var

dest=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),
iniexist=!0;

if(!dest.exists()){

var src=Titanium.Filesystem.getFile(Ti.Filesystem.resourcesDirectory+App.glsGlobal.INIFILENAME);
src.copy(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),
src=null,
iniexist=!1;
}
Ti.API.info("@@@@@@@@ Inizializza file setup.ini "),


App.iniFileManager.forceInit(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),

Ti.App.Properties.setString("byod_webservice",ws_url),


App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,"1"),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,"1"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,"1"),



!1==iniexist&&(
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,received_sede),
Ti.API.info("@@@@@@@@ scrittura in file ini sede ricevuta "+received_sede),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,received_IP_sede),
App.settingsManager.setValue("EmergencyServerIPAddress",received_IP_sede),
Ti.API.info("@@@@@@@@ Memorizzazione server emergenza IP sede ricevuta "+received_IP_sede)),



onOk&&
onOk();


}





function onOpen(){

var actWindow=App.UI.notification.showActivityIndicator(self,"Attendere prego...");

actWindow.openAsModal(function(){

setTimeout(function(){

setTimeout(function(){

var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();

wsCaller.ws_smartdriverEasy_ControlloStato(function(result){



Ti.App.Properties.setInt("semaforo",1),

Ti.API.info("@@@@@@@@ INFO CONNESSIONE --> "+result);var

data=result.split("|"),

stato=data[0];


"0"===stato?(

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,


App.UI.notification.showMessage(self,"SMARTPHONE NON AUTORIZZATO: Verificare che il proprio responsabile abbia attivato lo stesso codice IMEI nel portale PDA",function(){









return clicked=!1,label.text="SMARTPHONE NON AUTORIZZATO",label_info.visible=!0,textCode.visible=!0,acceptButton.visible=!0,backButton.visible=!0,void(clicked=!1);
})):

"2"===stato?(

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,
App.UI.notification.showMessage(self,"Lo smartphone \xE8 sospeso, contattare il responsabile di sede.",function(){









return label.text="SMARTPHONE NON AUTORIZZATO",label_info.visible=!0,textCode.visible=!0,acceptButton.visible=!0,backButton.visible=!0,void(clicked=!1);
})):

"3"===stato?(

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,

App.UI.notification.showMessage(self,data[2],function(){









return label.text="SMARTPHONE NON AUTORIZZATO",label_info.visible=!0,textCode.visible=!0,acceptButton.visible=!0,backButton.visible=!0,void(clicked=!1);
})):(




actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,


objDeviceInfo.setActivationMode("IMEI"),
startApp(result));


},function(result){

Ti.App.Properties.setInt("semaforo",0),
actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,

App.UI.notification.showMessage(self,"Errore durante il controllo di attivazione, verificare la connessione a internet e riprovare.",function(){

var activated=objDeviceInfo.IsActivated();return(

activated?void(







startApp(result),


clicked=!1):(label.text="SMARTPHONE NON AUTORIZZATO",label_info.visible=!0,textCode.visible=!0,acceptButton.visible=!0,void(backButton.visible=!0)));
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

}var App=require("/lib/setup").App,GlsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),GlsActivationByodApp=require("/gls_moduli/GlsActivationApp").createGlsActivationByodApp(),_debugInfoEnabled=!0,self=App.createBaseControllerWindow();self.addEventListener("androidback",onBack),self.backgroundColor="white";var label=Ti.UI.createLabel({top:30,font:{fontSize:24,fontFamily:"Arial"},color:"black",left:30,right:30,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,text:"MAGAZZINO EASY\n\nVERIFICA ATTIVAZIONE IN CORSO..."});self.add(label);var label_info=Ti.UI.createLabel({top:105,font:{fontSize:18,fontFamily:"Arial"},color:"black",left:10,right:10,text:"Inserire il codice di attivazione o riavviare la procedura di validazione"});self.add(label_info);var label_IMEI=Ti.UI.createLabel({bottom:50,font:{fontSize:24,fontFamily:"Arial"},color:"black",text:"IMEI "+objDeviceInfo.getDeviceIMEI()});self.add(label_IMEI);var textCode=Ti.UI.createTextField({font:{fontFamily:"Arial",fontSize:24,fontWeight:"bold"},top:160,height:60,hintText:"Inserire il codice di attivazione",color:"black",backgroundColor:"white",borderColor:"black",borderWidth:1,left:5,right:5,autocorrect:!1,autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE});textCode.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS,self.add(textCode);var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!1,self),textCode.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(textCode),keyboard.show())});var acceptButton=Ti.UI.createButton({backgroundColor:"black",color:"white",title:"ACCEDI",left:5,right:5,top:230});self.add(acceptButton);var backButton=Ti.UI.createButton({backgroundColor:"white",color:"black",title:"RIAVVIA PROCEDURA DI VALIDAZIONE",borderWidth:1,borderColor:"black",left:5,right:5,top:285}),reset_data=!1;reset_data=!!objDeviceInfo.isAndroid10_Plus(),self.add(backButton),label_info.visible=!1,textCode.visible=!1,acceptButton.visible=!1,backButton.visible=!1;var clicked=!1,terminatore=function(strRiga){return-1<strRiga.indexOf("\r\n")?"\r\n":"\n"};acceptButton.addEventListener("click",function(){if(!0!=clicked){if(clicked=!0,""!==textCode.value.trim()){var actWindow=App.UI.notification.showActivityIndicator(self,"Attendere prego...");actWindow.openAsModal(function(){setTimeout(function(){var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();wsCaller.ws_pda_attivazione(textCode.value.trim().toUpperCase(),function(result){if(Ti.API.info("@@@@@@@@@@@@ RESPONSE STATUS is success with result "+result),"9999"==result)actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.notification.showMessage(self,"La SIM inserita nel telefono non \xE8 autorizzata.",function(){clicked=!1});else if("1"==result||"1000"==result){var d=new Date,n=d.getTime();Ti.App.Properties.setInt("device_timestamp",n),wsCaller.ws_pda_riceviImpostazioni(textCode.value.trim(),function(info){Ti.API.info("@@@@@@@@ INFO CONNESSIONE --> "+info);var info_parts=info.split("|"),sede=info_parts[0],autista=info_parts[1],terminale=info_parts[2],server=info_parts[3],porta_socket=info_parts[4],ws_url=require("/gls_moduli/GlsBaseUrl").getBaseUrl(),app_version=info_parts[6],min_version="4.46";Ti.App.Properties.setString("app_version",app_version),Ti.App.Properties.setString("min_version","4.46"),Ti.API.info("@@@@@@@@ Preparazione struttura cartelle ");var path=App.getAndroidAppData(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_DOWNLOADPATH);dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOADPATH),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOADPATH),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPUPLOAD_TMP),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FTPDOWNLOAD_TMP),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_TRXFIRMEDIGITALIPATH),dir.exists()||dir.createDirectory(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_NONFIRMEPATH),dir.exists()||dir.createDirectory(),Ti.API.info("@@@@@@@@ Controllo presenza file setup.ini ");var dest=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME);if(!dest.exists()){var src=Titanium.Filesystem.getFile(Ti.Filesystem.resourcesDirectory+App.glsGlobal.INIFILENAME);src.copy(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),src=null}Ti.API.info("@@@@@@@@ Inizializza file setup.ini "),App.iniFileManager.forceInit(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME);var oldSede=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,"");if(""!=oldSede&&oldSede.toUpperCase()!=sede.toUpperCase())actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.notification.showDialog(self,"L'ultimo utilizzo dell'app Autista \xE8 stato effettuato su Sede "+oldSede.toUpperCase()+". Il codice inserito \xE8 associato alla Sede "+sede+". Stai per lavorare per la Sede "+sede+"?",function(){App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,sede),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEAUTISTA,autista),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEALTRIAUTISTI,""),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILETERMINALE,terminale.trim()),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,server),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,porta_socket),Ti.App.Properties.setString("byod_webservice",ws_url),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,"1"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,"1"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,"1"),Ti.App.Properties.setString("activation_code",textCode.value.trim().toUpperCase());var now=App.getDateTimeObject();Ti.App.Properties.setString("activation_date",now.day+"/"+now.month+"/"+now.year),clicked=!1,onOk&&onOk()},function(){return Ti.App.Properties.setInt("device_timestamp",0),void(clicked=!1)});else{App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,sede),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEAUTISTA,autista),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEALTRIAUTISTI,""),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILETERMINALE,terminale.trim()),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,server),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,porta_socket),Ti.App.Properties.setString("byod_webservice",ws_url),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,"1"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,"1"),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,"1"),Ti.App.Properties.setString("activation_code",textCode.value.trim().toUpperCase());var now=App.getDateTimeObject();Ti.App.Properties.setString("activation_date",now.day+"/"+now.month+"/"+now.year),clicked=!1,actWindow.hide(),actWindow.closeAsModal(),actWindow=null,onOk&&onOk()}},function(){actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.notification.showMessage(self,"Errore durante l'attivazione, verificare la connessione a internet e riprovare.",function(){clicked=!1})})}else actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.notification.showMessage(self,"Il codice inserito non \xE8 valido.\nControllare di averlo inserito correttamente e riprovare.",function(){clicked=!1})},function(){actWindow.hide(),actWindow.closeAsModal(),actWindow=null,App.UI.notification.showMessage(self,"Errore durante l'attivazione, verificare la connessione a internet e riprovare.",function(){clicked=!1})})},1e3)})}clicked=!1}}),backButton.addEventListener("click",function(){if(!0!=clicked){clicked=!0,objlibFileSystem.DeleteFile(GlsGlobal.FILE_CODE_SERIAL_DEVICE),objlibFileSystem.DeleteFile(GlsGlobal.FILE_CODE_SIM),objlibFileSystem.DeleteFile(GlsGlobal.FILE_CODE_IMEI);var act=Ti.Android.currentActivity,actWindow=App.UI.notification.showActivityIndicator(self,"Attendere prego...");actWindow.openAsModal(function(){var started=!1,act=Ti.Android.currentActivity;!0==App.iniSharingEnabled?(intentMgr.getSamsungDeviceSerialNumberByActivity(act,function(result){Ti.API.info("@@@@@@ SAMSUNG SERIAL DEVICE IS "+result),objDeviceInfo.writeFileCodeDeviceSerial(result),Ti.API.info("------------->>>>>>>>>> SERIAL DEVICE MEMORIZZATO <<<<<<<<<<<<<<<------------")}),setTimeout(function(){intentMgr.getSamsungSIMSerialNumberByActivity(act,function(result){started=!0,Ti.API.info("@@@@@@ SAMSUNG SIM SERIAL NUMBER IS "+result),objDeviceInfo.writeFileCodeSIM(result),Ti.API.info("------------->>>>>>>>>> SIM MEMORIZZATA <<<<<<<<<<<<<<<------------ "),actWindow.hide(),actWindow.closeAsModal(),actWindow=null,GlsActivationByodApp.startByodActivationScreen(!0)})},3e3),setTimeout(function(){!1==started&&(actWindow.hide(),actWindow.closeAsModal(),actWindow=null,GlsActivationByodApp.startByodActivationScreen(!0))},6e3)):(actWindow.hide(),actWindow.closeAsModal(),actWindow=null,GlsActivationByodApp.startByodActivationScreen(!0))}),clicked=!1}});;self.addEventListener("open",onOpen),self.addEventListener("close",onCloseCleanup);;














return self.cleanListener=function(){self.removeEventListener("close",onCloseCleanup),self.removeEventListener("open",onOpen)},self.openAsModal=function(){self.open()},self;

};









