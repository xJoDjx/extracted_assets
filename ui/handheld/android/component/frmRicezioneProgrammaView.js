









var App=require("/lib/setup").App;

exports.getCenterView=function(p){

















































function escCallback(){

_isWaiting||


disableClick||(


disableClick=!0,

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
}));
}






function timerHideWait(){
setTimeout(function(){

try{

App.UI.notification.showMessage(win,"L'aggiornamento non \xE8 stato completato nel tempo previsto. Se il problema persiste contattare il supporto.",function(){








return lblInfo.visible=!0,lblMessage.visible=!0,viewDati.remove(messageView),messageView=null,disableClick=!1,GlsGeneral.WriteLog("KO - App Magazzino non aggiornata per timeout scaduto."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),void Ti.App.Properties.removeProperty("confirm_update");
});

}catch(excp){

}
},900000);
}




function entCallback(){

if(!_isWaiting&&!


disableClick){


disableClick=!0;var

packageName=Titanium.App.id,
baseUrl="";

Ti.App.Properties.setString("updatingRicezioneProgramma","");

var sMyServerIPAddress="";


if(!0==App.settingsManager.getValue("sFlagAccessoConSim")||!0==App.settingsManager.getValue("sFlagEmergenza"))

sMyServerIPAddress=App.settingsManager.getValue("EmergencyServerIPAddress"),

baseUrl="http://"+App.settingsManager.getValue("EmergencyServerIPAddress")+"/glsmobile_swd/";else

{

var ip=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"));

if("0.0.0.2"==ip||!1===GlsUtil.IsWiFiNetwork())






return void App.UI.notification.showMessage(win,"Palmare non in rete.",function(){disableClick=!1});


sMyServerIPAddress=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")),

baseUrl="http://"+App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"))+"/glsmobile_swd/";


}var




messageView=Titanium.UI.createView({
height:"120dp",
width:"240dp",
backgroundColor:"#172154",
borderRadius:29}),


labelMessage=Ti.UI.createLabel({
color:"white",
font:{
fontFamily:"Arial",
fontSize:26},

text:"Attendere prego...",
top:"10dp"});


messageView.add(labelMessage);

var activityIndicator=Ti.UI.createActivityIndicator({
width:"30dp",
height:"30dp",
bottom:"10dp",
style:Ti.UI.ActivityIndicatorStyle.BIG});


messageView.add(activityIndicator),
lblInfo.visible=!1,
lblMessage.visible=!1,

viewDati.add(messageView),

activityIndicator.show();var



path=App.getAndroidAppData(),
destFileList=[],
remoteDirectoryList=[],
sourceFileList=[];


destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+"password.txt").nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(".KeySwapPar"),

destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+"passwordem.txt").nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(".KeyEmergency"),

Ti.API.info("@@@@@@@ RECUPERO PASSWORD DAL SERVER"),
Ti.API.info("@@@@@@@  remoteDirectoryList "+JSON.stringify(remoteDirectoryList)),
Ti.API.info("@@@@@@@  sourceFileList "+JSON.stringify(sourceFileList)),
Ti.API.info("@@@@@@@  destFileList "+JSON.stringify(destFileList));


var result=ftpClient.DownloadFileListAsync(sMyServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,15e3,remoteDirectoryList,sourceFileList,destFileList,function(e){






return Ti.API.info("------->>>>>> RICEZIONE PASSWORD ERRORE DI CONNESSIONE"),void App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});

},function(e){

Ti.API.info("------->>>>>>  RICEZIONE PASSWORD CONNESSIONE ESEGUITA CON SUCCESSO");

},function(e){

Ti.API.info("------->>>>>>  RICEZIONE PASSWORD  - DOWNLOAD ESEGUITO con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

Ti.API.info("------->>>>>>  DOWNLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber);



try{

var fPassword=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fPassword.DbTextOpenOnly(App.glsGlobal.DATAPATH+"password.txt");var
sPassword=fPassword.DbTextFirst(),

parts=sPassword.split("|"),

password_cambioprogramma=parts[0],
password_parametri=parts[1];

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_CAMBIOPROGRAMMA,password_cambioprogramma),
App.settingsManager.setValue("sPasswordCambioProgramma",password_cambioprogramma),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_PARAMETRI,password_parametri),
App.settingsManager.setValue("sPasswordParametri",password_parametri),

fPassword.DbTextCloseOnly(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+"password.txt");

}catch(excp){
Ti.API.info("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD  "+excp.message);
}


try{

var fPasswordem=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fPasswordem.DbTextOpenOnly(App.glsGlobal.DATAPATH+"passwordem.txt");
var sPasswordem=fPasswordem.DbTextFirst();
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_SERVIZIO,sPasswordem),
App.settingsManager.setValue("sPasswordServizio",sPasswordem),
fPasswordem.DbTextCloseOnly(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+"passwordem.txt");

}catch(excp){
Ti.API.info("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD SERVIZIO"+excp.message);
}var




packages_to_check=[],
packages_to_update=[],
packages_url_to_update=[];

packages_to_check.push("com.glsitaly.serviceapp"),
packages_to_check.push("com.glsitaly.dashboard"),
packages_to_check.push(Titanium.App.id);var


counter=0,
currentApp_update=!1;

intentMgr.checkForUpdateBackground(parentWindow,packages_to_check[0],baseUrl,function(response){

!0===response.updateAvailable?(
Ti.API.info("########## GLS UPDATE AVAILABLE FOR "+packages_to_check[0]),
packages_to_update.push(response.packageName),
packages_url_to_update.push(response.absoluteApkUrl),
packages_to_check[0]==packageName&&(
currentApp_update=!0)):


Ti.API.info("########## GLS UPDATE NOT AVAILABLE FOR "+packages_to_check[0]),


intentMgr.checkForUpdateBackground(parentWindow,packages_to_check[1],baseUrl,function(response){

!0===response.updateAvailable?(
Ti.API.info("########## GLS UPDATE AVAILABLE FOR "+packages_to_check[1]),
packages_to_update.push(response.packageName),
packages_url_to_update.push(response.absoluteApkUrl),
packages_to_check[1]==packageName&&(
currentApp_update=!0)):


Ti.API.info("########## GLS UPDATE NOT AVAILABLE FOR "+packages_to_check[1]),


counter<packages_to_check.legth?
counter++:



intentMgr.checkForUpdateBackground(parentWindow,packages_to_check[2],baseUrl,function(response){














if(!0===response.updateAvailable?(Ti.API.info("########## GLS UPDATE AVAILABLE FOR "+packages_to_check[2]),packages_to_update.push(response.packageName),packages_url_to_update.push(response.absoluteApkUrl),packages_to_check[2]==packageName&&(currentApp_update=!0)):Ti.API.info("########## GLS UPDATE NOT AVAILABLE FOR "+packages_to_check[2]),0<packages_to_update.length){var

packageListCsv="",
dashboardPackageName="com.glsitaly.dashboard",
serviceAppPackageName="com.glsitaly.serviceapp";

-1<packages_to_update.indexOf("com.glsitaly.serviceapp")&&(
packageListCsv="com.glsitaly.serviceapp"),


-1<packages_to_update.indexOf("com.glsitaly.dashboard")&&(
""==packageListCsv?
packageListCsv="com.glsitaly.dashboard":

packageListCsv+=",com.glsitaly.dashboard"),



-1<packages_to_update.indexOf(Titanium.App.id)&&(
""==packageListCsv?
packageListCsv=Titanium.App.id:

packageListCsv=packageListCsv+","+Titanium.App.id);var





message="",
messageObbligatorio="Attenzione! E' disponibile un aggiornamento obbligatorio. Premere OK per procedere";

message=!0===currentApp_update?"Attenzione! E' disponibile un aggiornamento. Si desidera installarlo? In caso negativo, verr\xE0 mantenuta la versione attuale.":

"Attenzione! E' disponibile un aggiornamento di sistema. Si desidera installarlo? In caso negativo, verr\xE0 mantenuta la versione attuale.";






var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();

GlsSoftwareDistribution.getRules(function(rules){


Ti.API.info("@@@@@@  GlsSoftwareDistribution.getRules response rules is "+JSON.stringify(rules));

var incasellamento_rollback=Ti.App.Properties.getString("rollback_uniquecode","");

if(incasellamento_rollback==rules.uniqueCode)


GlsGeneral.WriteLog("OK - frmRicezioneProgrammaView nessun aggiornamento da applicare per esecuzione rollback di incasellamento "+incasellamento_rollback);else




if(!0==rules.aggiorna||!1==esc_is_visible)

!1==rules.chiedi?


App.UI.notification.showMessage(win,"Attenzione! E' disponibile un aggiornamento obbligatorio. Premere OK per procedere",function(){























































return Ti.App.Properties.setString("updating",""),void setTimeout(function(){GlsGeneral.WriteLog("OK - App Magazzino aggiornamento obbligatorio."),counter=0,intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),counter++,counter<packages_to_update.length?intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),counter++,counter<packages_to_update.length?intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto provisioner e reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait()}):(GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait())}):(GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto provisioner e reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait())})},2e3);
}):




App.UI.notification.showDialog(win,message,function(){






























































return Ti.App.Properties.setString("updating",""),void setTimeout(function(){GlsGeneral.WriteLog("OK - App Magazzino aggiornamento facoltativo accettato."),counter=0,intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),counter++,counter<packages_to_update.length?intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),counter++,counter<packages_to_update.length?intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto provisioner e reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait()}):(GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait())}):(GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto provisioner e reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("confirm_update",""),Ti.App.Properties.setString("swd_uniquecode",rules.uniqueCode),Ti.App.Properties.setString("rollback_uniquecode",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait())})},2e3);

},function(){

GlsGeneral.WriteLog("OK - App Magazzino aggiornamento facoltativo rifiutato."),

Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),
lblInfo.visible=!0,
lblMessage.visible=!0,
viewDati.remove(messageView),
messageView=null,
disableClick=!1;

});else
















return void App.UI.notification.showOKMessage(win,"Nessun aggiornamento da applicare.\r\n\r\nPremere ok per proseguire.",function(){GlsGeneral.WriteLog("OK - App Magazzino nessun aggiornamento da applicare in base alle regole "+JSON.stringify(rules)),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),lblInfo.visible=!0,lblMessage.visible=!0,viewDati.remove(messageView),messageView=null,disableClick=!1});







},function(message){




App.UI.notification.showDialog(win,message,function(){
























































return Ti.App.Properties.setString("updating",""),void setTimeout(function(){GlsGeneral.WriteLog("OK - App Magazzino aggiornamento facoltativo accettato."),counter=0,intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),counter++,counter<packages_to_update.length?intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),counter++,counter<packages_to_update.length?intentMgr.requestUpdateBackground(parentWindow,packages_url_to_update[counter],packages_to_update[counter],function(){Ti.API.info("########## GLS UPDATE DOWNLOADED "+packages_to_update[counter]),GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto provisioner e reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("confirm_update",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait()}):(GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("confirm_update",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait())}):(GlsGeneral.WriteLog("OK - App Magazzino aggiornamento scaricato, richiesto provisioner e reboot."),Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),Ti.App.Properties.setString("confirm_update",""),intentMgr.startProvisionInstall(packageListCsv),timerHideWait())})},2e3);

},function(){

GlsGeneral.WriteLog("OK - App Magazzino aggiornamento facoltativo rifiutato."),

Ti.App.Properties.removeProperty("updatingRicezioneProgramma"),
lblInfo.visible=!0,
lblMessage.visible=!0,
viewDati.remove(messageView),
messageView=null,
disableClick=!1;

});


});


}else


App.UI.notification.showMessage(win,"La app Magazzino \xE8 gi\xE0 aggiornata.",function(){







return lblInfo.visible=!0,lblMessage.visible=!0,viewDati.remove(messageView),messageView=null,disableClick=!1,GlsGeneral.WriteLog("OK - App Magazzino gi\xE0 aggiornata."),void Ti.App.Properties.removeProperty("updatingRicezioneProgramma");
});


});



});

});





},!1)}




}Ti.API.info(" @@@@@ p.params.modeType "+p.params.modeType);var esc_is_visible="ForceUpdate"!=p.params.modeType,parentWindow=null,ftpClient=require("ch.iconmedia.androidftp"),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),androidUtils=require("ch.iconmedia.androidutils"),GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmRicezioneProgrammaView_Settings").createSettingsManager(),lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());lblMessage.text=App.localeManager.i18n.getString("frmRicezioneProgramma.lblMessage"),viewDati.add(lblMessage);var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmRicezioneProgramma.lblInfo"),!1==esc_is_visible&&(lblInfo.text="ENT - Si"),viewDati.add(lblInfo);var escSettings={visible:esc_is_visible},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),disableClick=!1,EscActWin=null,actWindow=null,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmRicezioneProgrammaView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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



if(_isWaiting=!1,!0===App.iniSharingEnabled){




var setupIni=App.iniFileManager.getContent();
intentMgr.setProperty(JSON.stringify({
cambioprogramma:!1,
wifi:App.settingsManager.getValue("ModoWifi"),
setupini:setupIni}));

}

}

function onCloseCleanup(){

viewDati;






};;

}












































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmRicezioneProgrammaView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.setParent=function(parent){parentWindow=parent},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmRicezioneProgrammaView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};									