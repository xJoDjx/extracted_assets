var









App=require("/lib/setup").App,
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4),
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil();


exports.getCenterView=function(){




































function missing(obj){
return void 0===obj||null===obj;
}

function DownloadMode(bMode){

bMode?(
lblMessage.text="Importazione in corso...     Attendere Prego",

lblInfo.applyProperties(frmSettings.getLblInfoRicezioneSettings()),

lblInfo.text=""):(

lblMessage.text="Conferma la ricezione delle tabelle ?",
lblInfo.text="Ent - Si      Esc - No");


}

function ConvertiTabellaInputPrgAutisti(){

objlibFileSystem.CopyFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSALI);
}

function ConvertiTabellaInputPrgMagazzino(){var



sLine,
tipo,fImport=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),fAutisti=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),fLinee=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(

fAutisti.DbTextOpenOrCreate(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),
fLinee.DbTextOpenOrCreate(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLALINEE),


fImport.DbTextOpenOnly(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),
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

function entCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

!0==App.settingsManager.getValue("sFlagAccessoConSim")?(
Ti.API.info("@@@@ RICEZIONE TABELLE - ACCESSO CON SIM"),
entCallback_AccessoConSim()):(

Ti.API.info("@@@@ RICEZIONE TABELLE - WiFiAsync"),
entCallback_WiFiAsync()));

}



function entCallback_AccessoConSim(){

App.missing(GlsGeneral)&&(
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral());


var content=App.iniFileManager.getContent();
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CONTENT SETUPINI - START SCARICO TABELLE: "+content);var

ProgramType=App.settingsManager.getValue("ProgramType"),
sFlagEmergenza=App.settingsManager.getValue("sFlagEmergenza"),
sFlagAccessoConSim=App.settingsManager.getValue("sFlagAccessoConSim"),
sMyServerIPAddress=App.settingsManager.getValue("sMyServerIPAddress"),
EmergencyServerIPAddress=App.settingsManager.getValue("EmergencyServerIPAddress"),

sRemoteFileName=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,ProgramType==App.glsGlobal.TagProgramType.AUTISTI?App.glsGlobal.INIFILESHAREANAGRAFICAAUT:App.glsGlobal.INIFILESHAREANAGRAFICAMAG,""),
sRemoteFileNameRitiri=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,""),
sRemoteFileNameNonConformi=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,"");

GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  sRemoteFileName: "+sRemoteFileName),
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  sRemoteFileNameRitiri: "+sRemoteFileNameRitiri),
GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@  sRemoteFileNameNonConformi: "+sRemoteFileNameNonConformi),

sRemoteFileName="tabelle.dat",
sRemoteFileNameRitiri="tabritiri.dat",
sRemoteFileNameNonConformi="scond.dat",

""==sRemoteFileName&&(
sRemoteFileName="tabelle.dat",
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICAMAG,sRemoteFileName)),

""==sRemoteFileNameRitiri&&(
sRemoteFileNameRitiri="tabritiri.dat",
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,sRemoteFileNameRitiri)),

""==sRemoteFileNameNonConformi&&(
sRemoteFileNameNonConformi="scond.dat",
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,sRemoteFileNameNonConformi));var


sSede,
sSedeCons,

objGestioneConsegne=require("/gls_moduli/GestioneConsegne").createGestioneConsegne();



if(DownloadMode(!0),sFlagEmergenza||sFlagAccessoConSim)
sMyServerIPAddress=EmergencyServerIPAddress;else


if(sMyServerIPAddress=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")),"0.0.0.2"==sMyServerIPAddress)




return void App.UI.notification.showMessage(win,"Palmare non in rete.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});





























if(App.network.GetAndSetSiglaSede(!1),Ti.App.Properties.hasProperty("SmartdriverBox")||App.network.ImpostaAPN(),(ProgramType===App.glsGlobal.TagProgramType.AUTISTI?""==sRemoteFileNameRitiri&&(sRemoteFileNameRitiri="tabritiri.dat",App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,sRemoteFileNameRitiri)):ProgramType===App.glsGlobal.TagProgramType.CSM?""==sRemoteFileNameNonConformi&&(sRemoteFileNameNonConformi="scond.dat",App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,sRemoteFileNameNonConformi)):void 0,!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE)))





return void App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});



!0==App.network.GetCertificato()?
GlsGeneral.WriteLog("@@@@@@@ frmRicezioneTabelleView - RECUPERO CERTIFICATO DAL SERVER: ESEGUITO"):

GlsGeneral.WriteLog("@@@@@@@ frmRicezioneTabelleView - RECUPERO CERTIFICATO DAL SERVER: ERRORE DI CONNESSIONE FTP"),




Ti.API.info("@@@@@@@ RECUPERO PASSWORD DAL SERVER - KeySwapPar"),
!1==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+"password.txt",".KeySwapPar")?
Ti.API.info("@@@@@@@ RECUPERO PASSWORD DAL SERVER KeySwapPar: ERRORE DI CONNESSIONE FTP"):

Ti.API.info("@@@@@@@ RECUPERO PASSWORD DAL SERVER KeySwapPar: ESEGUITO");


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
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+"password.txt"),

Ti.API.info("@@@@@@@ AGGIORNAMENTO PASSWORD DAL SERVER KeySwapPar: ESEGUITO");

}catch(excp){

GlsGeneral.WriteLog("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD  "+excp.message);
}



if(Ti.API.info("@@@@@@@ RECUPERO PASSWORD DAL SERVER - KeyEmergency"),!1==objGlsFtp.RetriveFileFtpnoEye(App.glsGlobal.DATAPATH+"passwordem.txt",".KeyEmergency"))

GlsGeneral.WriteLog("@@@@@@@ RECUPERO PASSWORD DAL SERVER KeyEmergency: ERRORE DI CONNESSIONE FTP");else
{

GlsGeneral.WriteLog("@@@@@@@ RECUPERO PASSWORD DAL SERVER KeyEmergency: ESEGUITO");


try{

var fPasswordem=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fPasswordem.DbTextOpenOnly(App.glsGlobal.DATAPATH+"passwordem.txt");
var sPasswordem=fPasswordem.DbTextFirst();
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_SERVIZIO,sPasswordem),
App.settingsManager.setValue("sPasswordServizio",sPasswordem),
fPasswordem.DbTextCloseOnly(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+"passwordem.txt"),

Ti.API.info("@@@@@@@ AGGIORNAMENTO PASSWORD DAL SERVER KeyEmergency: ESEGUITO");

}catch(excp){

GlsGeneral.WriteLog("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD SERVIZIO: "+excp.message);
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
}
function entCallback_WiFiAsync(){var












sSede,
sSedeCons,ProgramType=App.settingsManager.getValue("ProgramType"),sFlagEmergenza=App.settingsManager.getValue("sFlagEmergenza"),sFlagAccessoConSim=App.settingsManager.getValue("sFlagAccessoConSim"),sMyServerIPAddress=App.settingsManager.getValue("sMyServerIPAddress"),EmergencyServerIPAddress=App.settingsManager.getValue("EmergencyServerIPAddress"),iAutista=App.settingsManager.getValue("iAutista"),sRemoteFileName=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,ProgramType==App.glsGlobal.TagProgramType.AUTISTI?App.glsGlobal.INIFILESHAREANAGRAFICAAUT:App.glsGlobal.INIFILESHAREANAGRAFICAMAG,""),sRemoteFileNameRitiri=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,""),sRemoteFileNameNonConformi=App.iniFileManager.readString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,""),

destFileList=[],

remoteDirectoryList=[],

sourceFileList=[],


path=App.getAndroidAppData(),

objGestioneConsegne=require("/gls_moduli/GestioneConsegne").createGestioneConsegne();



if(DownloadMode(!0),sFlagEmergenza||sFlagAccessoConSim)
sMyServerIPAddress=EmergencyServerIPAddress;else


if(sMyServerIPAddress=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")),"0.0.0.2"==sMyServerIPAddress)




return void App.UI.notification.showMessage(win,"Palmare non in rete.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});



lblInfo.text="Preparazione alla ricezione...",

ProgramType===
App.glsGlobal.TagProgramType.AUTISTI?

""==sRemoteFileNameRitiri&&(
sRemoteFileNameRitiri="tabritiri.dat",
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICARIT,sRemoteFileNameRitiri)):ProgramType===



App.glsGlobal.TagProgramType.CSM?

""==sRemoteFileNameNonConformi&&(
sRemoteFileNameNonConformi="scond.dat",
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESHAREANAGRAFICANONCONF,sRemoteFileNameNonConformi)):void 0,








destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.CERT_WS_old).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(App.glsGlobal.CERT_WS_old),

destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.CERT_WS_new).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(App.glsGlobal.CERT_WS_new),

destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+App.glsGlobal.KEY_WS_OLD_EXPIRATION).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(App.glsGlobal.KEY_WS_OLD_EXPIRATION),



destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+App.glsGlobal.SIGLASEDE).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(App.glsGlobal.SIGLASEDE),


destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+"password.txt").nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(".KeySwapPar"),

destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+"passwordem.txt").nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(".KeyEmergency"),


GlsGeneral.WriteLog("@@@@@@@  sRemoteFileName "+sRemoteFileName),
GlsGeneral.WriteLog("@@@@@@@  sRemoteFileNameRitiri "+sRemoteFileNameRitiri),
GlsGeneral.WriteLog("@@@@@@@  sRemoteFileNameNonConformi "+sRemoteFileNameNonConformi),

""!==sRemoteFileName&&(
destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(sRemoteFileName)),


""!==sRemoteFileNameRitiri&&(
destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT_DAT).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(sRemoteFileNameRitiri)),


""!==sRemoteFileNameNonConformi&&(
destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF_DAT).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(sRemoteFileNameNonConformi)),



ProgramType===
App.glsGlobal.TagProgramType.MAGAZZINO?(

destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+App.glsGlobal.TABELLATIPODANNI).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push("tipodanni.dat")):ProgramType===


App.glsGlobal.TagProgramType.AUTISTI?(
destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.FILE_FIRME).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push("firme-"+GlsUtil.RiempiZeroSx(iAutista,4)+".txt")):ProgramType===



App.glsGlobal.TagProgramType.CSM?(

destFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT).nativePath),
remoteDirectoryList.push(""),
sourceFileList.push(App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT)):void 0,






objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),
ProgramType===
App.glsGlobal.TagProgramType.MAGAZZINO?
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLATIPODANNI):ProgramType===


App.glsGlobal.TagProgramType.AUTISTI?
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT_DAT):ProgramType===


App.glsGlobal.TagProgramType.CSM?(
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESCNONCONF_DAT),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADESTINAZIONI_CSM_DAT)):void 0,






Ti.API.info("@@@@@@@  remoteDirectoryList "+JSON.stringify(remoteDirectoryList)),
Ti.API.info("@@@@@@@  sourceFileList "+JSON.stringify(sourceFileList)),
Ti.API.info("@@@@@@@  destFileList "+JSON.stringify(destFileList)),

GlsGeneral.WriteLog("@@@@@@@  remoteDirectoryList "+JSON.stringify(remoteDirectoryList)),
GlsGeneral.WriteLog("@@@@@@@  sourceFileList "+JSON.stringify(sourceFileList)),
GlsGeneral.WriteLog("@@@@@@@  destFileList "+JSON.stringify(destFileList)),
GlsGeneral.WriteLog("@@@@@@@  sMyServerIPAddress "+sMyServerIPAddress),

lblInfo.text="In corso connessione al server...";
var result=ftpClient.DownloadFileListAsync(sMyServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,15e3,remoteDirectoryList,sourceFileList,destFileList,function(e){









return Ti.API.info("------->>>>>> RICEZIONE TABELLE ERRORE DI CONNESSIONE"),GlsGeneral.WriteLog("------->>>>>> RICEZIONE TABELLE ERRORE DI CONNESSIONE"),lblInfo.text="Server non raggiungibile.",void App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});
},function(e){

Ti.API.info("------->>>>>>  RICEZIONE TABELLE CONNESSIONE ESEGUITA CON SUCCESSO"),
GlsGeneral.WriteLog("------->>>>>>  RICEZIONE TABELLE CONNESSIONE ESEGUITA CON SUCCESSO"),
lblInfo.text="Server raggiungibile, connessione eseguita";

},function(e){





if(Ti.API.info("------->>>>>>  RICEZIONE TABELLE  - DOWNLOAD ESEGUITO con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),GlsGeneral.WriteLog("------->>>>>>  RICEZIONE TABELLE  - DOWNLOAD ESEGUITO con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),lblInfo.text="Ricezione file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber,e.filename===sRemoteFileName&&"-1"===e.status)
objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),
tabella_dati_disponibile=!1;else

if(e.filename===sRemoteFileNameRitiri&&"-1"===e.status)
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT),
tabella_ritiri_disponibile=!1;else

if(e.filename==="firme-"+GlsUtil.RiempiZeroSx(iAutista,4)+".txt"&&"1"===e.status){

var ObjFirme=require("/gls_moduli/GestioneFirme").createGestioneFirme();
ObjFirme.LoadFirmeInRam();

}else if((e.filename===App.glsGlobal.CERT_WS_old||e.filename===App.glsGlobal.CERT_WS_new||e.filename===App.glsGlobal.KEY_WS_OLD_EXPIRATION)&&"1"===e.status){var


res=!1,
dir_cert=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppDataCert());

try{



res=!!dir_cert.exists()||dir_cert.createDirectory();

}catch(excp){
GlsGeneral.WriteLog("### ERROR DownloadFileListAsync - "+e.filename+" - createDirectory:"+excp.message);
}

if(res)
try{var
oldfile=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH,e.filename),
newfile=Ti.Filesystem.getFile(dir_cert.nativePath,e.filename),

created=newfile.write(oldfile.read());

created&&
oldfile.deleteFile();

}catch(excp){
GlsGeneral.WriteLog("### ERROR DownloadFileListAsync - "+e.filename+" - copyTo "+dir_cert.nativePath+":"+excp.message);
}


}else if((e.filename===App.glsGlobal.CERT_WS_old||e.filename===App.glsGlobal.CERT_WS_new||e.filename===App.glsGlobal.KEY_WS_OLD_EXPIRATION)&&"-1"===e.status){
var certFile=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH,e.filename);
0==certFile.size&&
certFile.deleteFile();
}

},function(e){


Ti.API.info("------->>>>>>  DOWNLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber);



try{

var fPassword=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fPassword.DbTextOpenOnly(App.glsGlobal.DATAPATH+"password.txt");var
sPassword=fPassword.DbTextFirst(),

parts=sPassword.split("|");

if(0<parts.length){var

password_cambioprogramma=parts[0],
password_parametri=parts[1];

missing(password_cambioprogramma)||""==password_cambioprogramma||(
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_CAMBIOPROGRAMMA,password_cambioprogramma),
App.settingsManager.setValue("sPasswordCambioProgramma",password_cambioprogramma)),


missing(password_parametri)||""==password_parametri||(
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_PARAMETRI,password_parametri),
App.settingsManager.setValue("sPasswordParametri",password_parametri));


}

fPassword.DbTextCloseOnly(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+"password.txt");

}catch(excp){
Ti.API.info("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD  "+excp.message),
GlsGeneral.WriteLog("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD  "+excp.message);
}

try{
var fPasswordem=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fPasswordem.DbTextOpenOnly(App.glsGlobal.DATAPATH+"passwordem.txt");
var sPasswordem=fPasswordem.DbTextFirst();

missing(sPasswordem)||""==sPasswordem||(
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEPASSWORD_SERVIZIO,sPasswordem),
App.settingsManager.setValue("sPasswordServizio",sPasswordem)),


fPasswordem.DbTextCloseOnly(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+"passwordem.txt");

}catch(excp){
Ti.API.info("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD SERVIZIO"+excp.message),
GlsGeneral.WriteLog("------->>>>>>  EXCEPTION DURANTE AGGIORNAMENTO PASSWORD SERVIZIO"+excp.message);
}


var fSiglaSede=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fSiglaSede.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.SIGLASEDE);
var sSede=GlsUtil.Left(fSiglaSede.DbTextFirst(),3).trim();











if(sSede!=App.settingsManager.getValue("sSede")&&(App.settingsManager.setValue("sSede",sSede),App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESEDE,sSede.trim()),!Ti.App.Properties.hasProperty("SmartdriverBox")&&App.network.ImpostaAPN()),fSiglaSede.DbTextClose(),!1==tabella_dati_disponibile)




return void App.UI.notification.showMessage(win,"Tabella dati non disponibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});


if(!1==tabella_ritiri_disponibile)





return void App.UI.notification.showMessage(win,"Tabella ritiri non disponibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});


lblInfo.text="Ricezione file completata";

var fImport=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

if(fImport.DbTextOpenOnly(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),0>=fImport.DbTextRecordCount())







return fImport.DbTextClose(),objlibFileSystem.DeleteFile(App.glsGlobal.GLS_MAG_AUT_PATH+App.glsGlobal.TABELLAIMPORT),void App.UI.notification.showMessage(win,"Nessun dato da importare.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)});


fImport.DbTextClose();

var m_ProgramType=App.settingsManager.getValue("ProgramType");



if(lblInfo.text="Importazione dati in corso...",m_ProgramType==App.glsGlobal.TagProgramType.AUTISTI)


objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSALI),


ConvertiTabellaInputPrgAutisti(),

objlibFileSystem.CopyFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT_DAT,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLACAUSRIT);else








if(objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLALINEE),ConvertiTabellaInputPrgMagazzino(),m_ProgramType==App.glsGlobal.TagProgramType.CSM){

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

},!1);

}var GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),ftpClient=require("ch.iconmedia.androidftp"),m_buttonClicked=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmRicezioneTabelleView_Settings").createSettingsManager(),lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());lblMessage.text=App.localeManager.i18n.getString("frmRicezioneTabelle.lblMessage"),viewDati.add(lblMessage);var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmRicezioneTabelle.lblInfo"),viewDati.add(lblInfo);var escSettings={},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();;var EscActWin=null,tabella_dati_disponibile=!0,tabella_ritiri_disponibile=!0,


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

};