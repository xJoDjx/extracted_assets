var









App=require("/lib/setup").App,
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4),
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil();

exports.getCenterView=function(){









































function DownloadMode(bMode){

bMode?(
lblMessage.text="Importazione in corso...     Attendere Prego",



lblInfo.text=""):(

lblMessage.text="Conferma la ricezione delle tabelle ?",
lblInfo.text="Ent - Si      Esc - No");


}

function ConvertiTabellaInputPrgAutisti(){

objlibFileSystem.CopyFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.AUT_TABELLAIMPORT,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSALI);
}

function ConvertiTabellaInputPrgMagazzino(){var



sLine,
tipo,fImport=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),fAutisti=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),fLinee=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(

fAutisti.DbTextOpenOrCreate(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),
fLinee.DbTextOpenOrCreate(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLALINEE),


fImport.DbTextOpenOnly(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.MAG_TABELLAIMPORT),
sLine=fImport.DbTextFirst();

""!=sLine.trim();){



switch(tipo=GlsUtil.Mid(sLine,1,1),tipo.toUpperCase()){
case"A":
sLine=GlsUtil.FormatDesAutisti(sLine),
fAutisti.DbTextAppend(GlsUtil.Mid(sLine,2,20));
break;

case"L":
fLinee.DbTextAppend(GlsUtil.Mid(sLine,2,12));}



sLine=fImport.DbTextNext();
}
fImport.DbTextClose(),
fAutisti.DbTextClose(),
fLinee.DbTextClose();
}

function escCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE));
}

function entCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){

var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();
wsCaller.ws_pda_ping(function(){


entCallback_AccessoConSim(),
actWin.hide(),
actWin.closeAsModal(),
actWin=null,
m_buttonClicked=!1;

},function(){











return actWin.hide(),actWin.closeAsModal(),actWin=null,m_buttonClicked=!1,void App.UI.notification.showMessage(win,"Server non raggiungibile, prego riprovare.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});

});

},1e3);

}));

}




function entCallback_AccessoConSim(){var











sSede,
sSedeCons,ProgramType=App.settingsManager.getValue("ProgramType"),sFlagEmergenza=App.settingsManager.getValue("sFlagEmergenza"),sFlagAccessoConSim=App.settingsManager.getValue("sFlagAccessoConSim"),sMyServerIPAddress=App.settingsManager.getValue("sMyServerIPAddress"),EmergencyServerIPAddress=App.settingsManager.getValue("EmergencyServerIPAddress"),sRemoteFileName=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,ProgramType==App.glsGlobal.TagProgramType.AUTISTI?App.glsGlobal.INIFILESHAREANAGRAFICAAUT:App.glsGlobal.INIFILESHAREANAGRAFICAMAG,""),sRemoteFileNameRitiri=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,""),sRemoteFileNameNonConformi=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,""),

objGestioneConsegne=require("/gls_moduli/GestioneConsegne").createGestioneConsegne();





































if(DownloadMode(!0),sFlagEmergenza||sFlagAccessoConSim?sMyServerIPAddress=EmergencyServerIPAddress:(sMyServerIPAddress=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")),"0.0.0.2"==sMyServerIPAddress&&App.UI.notification.showMessage(win,"Palmare non in rete.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)})),App.network.GetAndSetSiglaSede(!1),(ProgramType===App.glsGlobal.TagProgramType.AUTISTI?""==sRemoteFileNameRitiri&&(sRemoteFileNameRitiri="tabritiri.dat",App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,sRemoteFileNameRitiri)):ProgramType===App.glsGlobal.TagProgramType.CSM?""==sRemoteFileNameNonConformi&&(sRemoteFileNameNonConformi="scond.dat",App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,sRemoteFileNameNonConformi)):void 0,!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE)))





return void App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});



if(Ti.App.Properties.hasProperty("SmartdriverBox")){




if(Ti.API.info("@@@@@@@ RECUPERO PASSWORD DAL SERVER"),!1==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+"password.txt",".KeySwapPar"))





return objGlsFtp.CloseFtpnoEye(),Ti.API.info("@@@@@@@ ERRORE DI CONNESSIONE FTP"),void App.UI.notification.showMessage(win,"File impostazione password non disponibile",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});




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

if(!1==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+"passwordem.txt",".KeyEmergency"))

Ti.API.info("@@@@@@@ ERRORE DI CONNESSIONE FTP o di scarico file .KeyEmergency");else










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
}




}






if(objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),!1==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT,sRemoteFileName))








return objGlsFtp.CloseFtpnoEye(),objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),void App.UI.notification.showMessage(win,"Tabella dati non disponibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});



switch(ProgramType){
case App.glsGlobal.TagProgramType.MAGAZZINO:
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLATIPODANNI),
objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLATIPODANNI,"tipodanni.dat");
break;

case App.glsGlobal.TagProgramType.AUTISTI:


if(objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT_DAT),!1==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT_DAT,sRemoteFileNameRitiri))








return objGlsFtp.CloseFtpnoEye(),objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT),void App.UI.notification.showMessage(win,"Tabella ritiri non disponibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});


var iAutista=App.settingsManager.getValue("iAutista");


if(!0==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.FILE_FIRME,"firme-"+GlsUtil.RiempiZeroSx(iAutista,4)+".txt")){


var ObjFirme=require("/gls_moduli/GestioneFirme").createGestioneFirme();
ObjFirme.LoadFirmeInRam();

}

break;

case App.glsGlobal.TagProgramType.CSM:

objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF_DAT),
objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF_DAT,sRemoteFileNameNonConformi),

objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT),
objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT,App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT);}




objGlsFtp.CloseFtpnoEye();

var fImport=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

if(fImport.DbTextOpenOnly(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),0>=fImport.DbTextRecordCount())







return fImport.DbTextClose(),objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),void App.UI.notification.showMessage(win,"Nessun dato da importare.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});




if(fImport.DbTextClose(),ProgramType==App.glsGlobal.TagProgramType.AUTISTI)


objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSALI),


ConvertiTabellaInputPrgAutisti(),

objlibFileSystem.CopyFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT_DAT,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT);else








if(objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLALINEE),ConvertiTabellaInputPrgMagazzino(),ProgramType==App.glsGlobal.TagProgramType.CSM){

objlibFileSystem.CopyFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF_DAT,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF),


objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF_DAT),

objlibFileSystem.CopyFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_TXT),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT);




var GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();
GlsGeneral.WriteLog("OK - CSM Ricezione tabella destinazioni effettuata.");
}




objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),



App.UI.notification.showMessage(win,"Importazione dati completata.",function(){
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
}),

m_buttonClicked=!1;
}var ftpClient=require("ch.iconmedia.androidftp"),m_buttonClicked=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmRicezioneTabelleView_Settings_BYOD").createSettingsManager(),lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());lblMessage.text=App.localeManager.i18n.getString("frmRicezioneTabelle.lblMessage"),viewDati.add(lblMessage);var sem=null;if(!0===App.byod_release){var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmRicezioneTabelle.lblInfo"),viewDati.add(lblInfo);var escSettings={},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),tabella_dati_disponibile=!0,tabella_ritiri_disponibile=!0,

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmRicezioneTabelleView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

_isWaiting=!1;

}

function onCloseCleanup(){

viewDati;






};;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmRicezioneTabelleView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmRicezioneTabelleView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};