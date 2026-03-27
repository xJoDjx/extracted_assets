



exports.getActivationSmartdriverBoxWindow=function(onSimActiveCallback,onSimNotPresentCallback,onSimSuspendedCallback,onFailureCallback){












function onBack(event){

}



































function onCloseCleanup(){

App.debugInfoEnabled&&
Ti.API.info("Closing smartdriver box Window"),

App.isAndroid&&
self.removeEventListener("androidback",onBack);

}


function startApp(result,rightAPN){







if(Ti.App.Properties.setString("SmartdriverBox","smartbox"),label.text="MAGAZZINO BOX\r\n\r\nSIM ATTIVA, AVVIO IN CORSO...",null!=result){var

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
}return(
Ti.API.info("@@@@@@@@ Inizializza file setup.ini "),


App.iniFileManager.forceInit(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.INIFILENAME),

Ti.App.Properties.setString("byod_webservice",ws_url),










!1==iniexist&&(
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,received_sede),
Ti.API.info("@@@@@@@@ scrittura in file ini sede ricevuta "+received_sede),

App.settingsManager.setValue("sMySocketPort",App.glsGlobal.PORT_SOCKET),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"")),1?void(

































"function"==typeof onSimActiveCallback&&
onSimActiveCallback()):void App.UI.notification.showMessage(self,"La connessione dati della SIM non \xE8 quella prevista da GLS. Si consiglia di ripristinare quella corretta e riprovare.",function(){"function"==typeof onSimActiveCallback&&onSimActiveCallback()}));



}



function onOpen(){var

actWindow=App.UI.notification.showActivityIndicator(self,"Attendere prego..."),

wificontroltimodule=require("ch.iconmedia.wificontroller");


actWindow.openAsModal(function(){

setTimeout(function(){var
numeroSerieSIM=objDeviceInfo.getSIMSerialNumber(),
providerFromPhone=androidUtils.getNetworkOperatorName(),
IP=androidUtils.getCellularIpAddress(),



carrier="NSIM";

-1===providerFromPhone.toLowerCase().indexOf("wind")?

-1===providerFromPhone.toLowerCase().indexOf("voda")?

providerFromPhone.toLowerCase().startsWith("vf ")?

carrier="VODA":

-1!==providerFromPhone.toLowerCase().indexOf("tim")&&(
carrier="TIM"):carrier="VODA":carrier="WIND",


App.settingsManager.setValue("networkOperatorName",carrier);

var rightAPN=App.network.checkGlsSimApnFromCellularIp(IP,carrier);

actWindow.hide(),
actWindow.closeAsModal(),
actWindow=null,


objDeviceInfo.setActivationMode("SIM"),
startApp(result,rightAPN);

















































































},3e3);

});

}var App=require("/lib/setup").App,androidUtils=require("ch.iconmedia.androidutils"),objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),_debugInfoEnabled=!0,self=App.createBaseControllerWindow();self.addEventListener("androidback",onBack),self.backgroundColor="white";var label=Ti.UI.createLabel({left:30,right:30,top:30,font:{fontSize:24,fontFamily:"Arial"},color:"black",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,text:"MAGAZZINO BOX\n\nVERIFICA ATTIVAZIONE IN CORSO..."});self.add(label);var label_IMEI=Ti.UI.createLabel({bottom:50,font:{fontSize:24,fontFamily:"Arial"},color:"black",text:"IMEI "+objDeviceInfo.getDeviceIMEI()});self.add(label_IMEI),self.addEventListener("close",onCloseCleanup);;;
















return self.addEventListener("open",onOpen),self.cleanListener=function(){self.removeEventListener("close",onCloseCleanup),self.removeEventListener("open",onOpen)},self.openAsModal=function(){self.open()},self;

};