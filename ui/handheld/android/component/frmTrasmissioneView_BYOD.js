









var App=require("/lib/setup").App;


exports.getCenterView=function(){












































function ShowMessage(bMode){

!0===bMode?(


lblMessage.height=310,
lblMessage.text="",
lblInfo.text=App.localeManager.i18n.getString("frmTrasmissione.lblInfo")):(


Message.applyProperties(frmSettings.getlblMessageSettings()),
lblMessage.text=App.localeManager.i18n.getString("frmTrasmissione.lblMessage"),
lblInfo.text="");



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

function doTrasmissione_for_emergency(){

var objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4);
















if(Ti.API.info("####### TRASMISSIONE DATI MAGAZZINO BOX ##########"),lblMessage.height=310,lblMessage.text="Trasmissione in corso, Attendere Prego...",lblInfo.text="",!1===App.settingsManager.getValue("sFlagEmergenza")?App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"))):App.settingsManager.setValue("sMyServerIPAddress",App.settingsManager.getValue("EmergencyServerIPAddress")),!1===objGlsUtil.IsWiFiNetwork())







return App.UI.notification.showMessage(win,"Palmare non in rete.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),void(m_buttonClicked=!1);



if(!1===GlsNetwork.PingTest(App.settingsManager.getValue("sMyServerIPAddress")))







return App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),void(m_buttonClicked=!1);




if(!0===App.settingsManager.getValue("lockTrx"))







return App.UI.notification.showMessage(win,"Trasmissione automatica in corso, prego riprovare.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),void(m_buttonClicked=!1);






if(App.settingsManager.setValue("lockTrx",!0),!0===objlibFileSystem.ExistFile(App.glsGlobal.FILE_LOGFILE)){

var logfilename=GlsGeneral.getLogFileName();
objGlsFtp.FTPCopyFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.FILE_LOGFILE,logfilename);
}



var fileInfos=objlibFileSystem.GetFilesList(App.glsGlobal.DIR_FIRMEPATH);

if(0<fileInfos.length)

for(var counter=0,
ln=fileInfos.length;counter<ln;counter++)

!0===objGlsFtp.FTPCopyFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.DIR_FIRMEPATH+fileInfos[counter],"firme/"+fileInfos[counter])?(

GlsGeneral.WriteLog("OK - Trasmissione wi-fi firma digitale al server di sede "+fileInfos[counter]),
objlibFileSystem.DeleteFile(App.glsGlobal.DIR_FIRMEPATH+fileInfos[counter])):


GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi firma digitale al server di sede "+fileInfos[counter]);else




GlsGeneral.WriteLog("OK - Nessuna firma digitale presente.");






if(fileInfos=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),0<fileInfos.length)



for(var
sFileName,glsCheckReturn=require("/gls_moduli/GlsCheckReturn").createGlsCheckReturn(),counter=0,ln=fileInfos.length;counter<ln;counter++)sFileName=fileInfos[counter],

-1!=sFileName.indexOf("BM_")&&(

!0===glsCheckReturn.sendProgressFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,fileInfos[counter])?(

GlsGeneral.WriteLog("OK - Trasmissione wi-fi rientri Progress al server di sede "+fileInfos[counter]),

objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+fileInfos[counter])):


GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi bordero digitale Progress al server di sede "+fileInfos[counter]));else






GlsGeneral.WriteLog("OK - Nessun file bordero digitale progress presente.");





!0===objlibFileSystem.ExistFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE)&&


!0===objlibFileSystem.MergeFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI)&&(

objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIELETTEDELGIORNO),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAINFOULTIMALINEA));var





CopyOk=!0,

fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI);
var RecordCount=fDati.DbTextRecordCount();
fDati.DbTextClose();

var fDatiGP=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDatiGP.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP);
var RecordCountGP=fDatiGP.DbTextRecordCount();
fDatiGP.DbTextClose();var

dirs=[],
files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH);
for(counter=0,
ln=files.length;counter<ln;counter++)
App.strStartsWith(files[counter],"tx")&&
dirs.push(files[counter]);


var idirs=dirs.length;

if(0>=RecordCount&&0>=RecordCountGP&&0>=idirs)







return App.UI.notification.showMessage(win,"Nessun dato da trasferire.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),App.settingsManager.setValue("lockTrx",!1),void(m_buttonClicked=!1);






for(dirs=[],files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),(counter=0,
ln=files.length);counter<ln;counter++)(
0<files[counter].indexOf("_foto00.jpg")||0<files[counter].indexOf("_foto10.jpg")||0<files[counter].indexOf("_foto20.jpg"))&&
dirs.push(files[counter]);




if(0<dirs.length){var



ecc_username=App.glsGlobal.FTP_UTENTE_FOTOECCEDENZE_PROD,
ecc_password=App.glsGlobal.FTP_PASSWORD_FOTOECCEDENZE_PROD,

sede=App.settingsManager.getValue("sSede").toUpperCase();








for(sede.startsWith("Y")&&(ecc_username=App.glsGlobal.FTP_UTENTE_FOTOECCEDENZE_TEST,ecc_password=App.glsGlobal.FTP_PASSWORD_FOTOECCEDENZE_TEST,GlsGeneral.WriteLog("Trasmissione wi-fi foto eccedenze/disguidi su server con credenziali TEST per sede "+sede)),counter=0,ln=dirs.length;counter<ln;counter++){var

sFileName=dirs[counter],
destFileName=sFileName;

destFileName=destFileName.replace("0.jpg",".jpg"),

!0===objGlsFtp.FTPCopyFile(App.glsGlobal.FTP_SERVER,ecc_username,ecc_password,App.glsGlobal.DATAPATH+sFileName,destFileName)?(
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+sFileName),
GlsGeneral.WriteLog("OK - Trasmissione wi-fi foto eccedenze/disguidi su server ftp.gls-italy.com "+destFileName)):(

GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi foto eccedenze/disguidi su server ftp.gls-italy.com "+destFileName),
CopyOk=!1);

}
}







for(dirs=[],files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),(counter=0,
ln=files.length);counter<ln;counter++)(
0<files[counter].indexOf("_foto1.jpg")||0<files[counter].indexOf("_foto2.jpg"))&&
dirs.push(files[counter]);



if(0<dirs.length)

for(counter=0,
ln=dirs.length;counter<ln;counter++){

var sFileName=dirs[counter];

!0===objGlsFtp.FTPCopyFile(App.glsGlobal.FTP_SERVER,App.glsGlobal.FTP_UTENTE_FOTOSCOND,App.glsGlobal.FTP_PASSWORD_FOTOSCOND,App.glsGlobal.DATAPATH+sFileName,sFileName)?(
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+sFileName),
GlsGeneral.WriteLog("OK - Trasmissione wi-fi foto scondizionati su server ftp.gls-italy.com "+sFileName)):(

GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi foto scondizionati su server ftp.gls-italy.com "+sFileName),
CopyOk=!1);

}



if(0<RecordCount){
var sDestinationFileEX=GlsGeneral.DownloadFileName();

!0===objGlsFtp.FTPCopyFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI,sDestinationFileEX)?(
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),
App.settingsManager.setValue("lNumRecords",0)):

CopyOk=!1;

}


if(0<RecordCountGP){
var sDestinationFileGP=GlsGeneral.DownloadFileNameGP();


if(!1==objGlsFtp.ConnectFtpnoEye(App.settingsManager.getValue("sMyServerIPAddress"),FTP_UTENTE_NO_EYE,FTP_PASSWORD_NO_EYE))







return App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),App.settingsManager.setValue("lockTrx",!1),void(m_buttonClicked=!1);


if(!0===objGlsFtp.FileExistFtpnoEye(sDestinationFileGP))





return objGlsFtp.CloseFtpnoEye(),App.settingsManager.setValue("lockTrx",!1),showFinalMessageRetryAndClose(),void(m_buttonClicked=!1);


!0===objGlsFtp.FTPCopyFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP,sDestinationFileGP,!1)?(
objGlsFtp.CloseFtpnoEye(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),
App.settingsManager.setValue("lNumRecordsGP",0)):

CopyOk=!1;

}


dirs=[],
files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH);
for(var counter=0,
ln=files.length;counter<ln;counter++)
App.strStartsWith(files[counter],"tx")&&
dirs.push(files[counter]);



for(counter=0,
ln=dirs.length;counter<ln;counter++){
var sFileName=dirs[counter];

2<sFileName.length&&(

!0===objGlsFtp.FTPCopyFile(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.DATAPATH+sFileName,sFileName)?
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+sFileName):


CopyOk=!1);



}



for(var numb=0,files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)
App.strStartsWith(files[counter],"tx")&&
numb++;


0<numb?
App.settingsManager.setValue("ReadyTrxFile",!0):

App.settingsManager.setValue("ReadyTrxFile",!1),


App.settingsManager.setValue("lockTrx",!1),

!0==CopyOk?

showFinalMessageAndClose():



showFinalMessageKOAndClose(),



m_buttonClicked=!1;





}

function doTrasmissione(){



















if(lblMessage.height=310,lblMessage.text="Trasmissione in corso, Attendere Prego...",lblInfo.text="",!1===App.settingsManager.getValue("sFlagEmergenza")?App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"))):App.settingsManager.setValue("sMyServerIPAddress",App.settingsManager.getValue("EmergencyServerIPAddress")),ServerIPAddress=App.network.GetRealIPServerAddress(),Ti.API.info("#### detected ServerIPAddress "+ServerIPAddress),!1===objGlsUtil.IsWiFiNetwork())







return App.UI.notification.showMessage(win,"Palmare non in rete.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),void(m_buttonClicked=!1);



if(!0===App.settingsManager.getValue("lockTrx"))







return App.UI.notification.showMessage(win,"Trasmissione automatica in corso, prego riprovare.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),void(m_buttonClicked=!1);



App.settingsManager.setValue("lockTrx",!0);var

sourceFileList=[],
destDirectoryList=[],
destFileList=[],

path=App.getAndroidAppData();

if(!0===objlibFileSystem.ExistFile(App.glsGlobal.FILE_LOGFILE)){

var logfilename=GlsGeneral.getLogFileName();

sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.FILE_LOGFILE).nativePath),
destFileList.push(logfilename),
destDirectoryList.push(""),


GlsGeneral.WriteLog("OK - Trasmissione wi-fi su server "+ServerIPAddress);

var result=ftpClient.UploadFileListAsync(ServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,2e4,sourceFileList,destDirectoryList,destFileList,function(e){










return Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync - doTrasmissione - trasmissione file di log "),App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),m_buttonClicked=!1,void App.settingsManager.setValue("lockTrx",!1);

},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync - doTrasmissione - trasmissione file di log"),

lblInfo.text="Avvio trasferimento...";

},function(e){


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),
lblInfo.text="Trasferimento file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber;

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),



doTrasmissioneRientri();
});

}else


doTrasmissioneRientri();


}



function doTrasmissioneRientri(){var

sourceFileList=[],
destDirectoryList=[],
destFileList=[],
toDelete=[],
file_position=-1,

path=App.getAndroidAppData(),


fileInfos=objlibFileSystem.GetFilesList(App.glsGlobal.DIR_FIRMEPATH);

if(0<fileInfos.length)

for(var counter=0,
ln=fileInfos.length;counter<ln;counter++)

destFileList.push(fileInfos[counter]),
sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+fileInfos[counter]).nativePath),
destDirectoryList.push("/firme"),
toDelete.push(!0);else



GlsGeneral.WriteLog("OK - Nessuna firma digitale presente.");






if(fileInfos=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),0<fileInfos.length)

for(var
sFileName,counter=0,ln=fileInfos.length;counter<ln;counter++)sFileName=fileInfos[counter],

-1!=sFileName.indexOf("BM_")&&(

destFileList.push(fileInfos[counter]),
sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+fileInfos[counter]).nativePath),
destDirectoryList.push("/BRODIG"),
toDelete.push(!0));else






GlsGeneral.WriteLog("OK - Nessun file rientri progress presente.");










if(Ti.API.info("@@@@@@@  destDirectoryList "+JSON.stringify(destDirectoryList)),Ti.API.info("@@@@@@@  destFileList "+JSON.stringify(destFileList)),Ti.API.info("@@@@@@@  sourceFileList "+JSON.stringify(sourceFileList)),0<sourceFileList.length)

var result=ftpClient.UploadFileListAsync(App.settingsManager.getValue("sMyServerIPAddress"),App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,1e4,sourceFileList,destDirectoryList,destFileList,function(e){

GlsGeneral.WriteLog("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync per rientri"),
doTrasmissione_secondStep();

},function(e){

GlsGeneral.WriteLog("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync per rientri"),
lblInfo.text="Server raggiungibile, connessione eseguita";

},function(e){

lblInfo.text="Invio file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber,
file_position++,

"1"==e.status?
GlsGeneral.WriteLog("OK - Trasmissione wi-fi al server di sede di "+sourceFileList[file_position]):

GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi al server di sede di "+sourceFileList[file_position]);


var del=!0;
try{
del=toDelete[file_position];
}catch(excp){
del=!0;
}

try{
if("1"==e.status&&!0==del&&(

dt=new Date,

!App.missing(e.filename)&&"function"==typeof e.filename.split)){

GlsGeneral.WriteLog("------->>>>>>  CANCELLAZIONE DI "+sourceFileList[file_position]);
var fn=Ti.Filesystem.getFile(sourceFileList[file_position]);
fn.exists()&&
fn.deleteFile();

}

}catch(ex){

}

GlsGeneral.WriteLog("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

GlsGeneral.WriteLog("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),


doTrasmissione_secondStep();

});else




doTrasmissione_secondStep();



}




function doTrasmissione_secondStep(){


!0===objlibFileSystem.ExistFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE)&&

!0===objlibFileSystem.MergeFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI)&&(

objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIE),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAGABBIELETTEDELGIORNO),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAINFOULTIMALINEA)),






CopyOk=!0;

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),
RecordCount=fDati.DbTextRecordCount(),
fDati.DbTextClose();

var fDatiGP=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDatiGP.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),
RecordCountGP=fDatiGP.DbTextRecordCount(),
fDatiGP.DbTextClose();var

dirs=[],
files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH);
for(counter=0,
ln=files.length;counter<ln;counter++)
App.strStartsWith(files[counter],"tx")&&
dirs.push(files[counter]);


var idirs=dirs.length;

if(0>=RecordCount&&0>=RecordCountGP&&0>=idirs)










return Ti.API.info("### NESSUN DATO DA TRASFERIRE ####"),App.UI.notification.showMessage(win,"Nessun dato da trasferire.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),App.settingsManager.setValue("lockTrx",!1),void(m_buttonClicked=!1);var



sourceFileList=[],
destDirectoryList=[],
destFileList=[],

path=App.getAndroidAppData();



for(dirs=[],files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),(counter=0,
ln=files.length);counter<ln;counter++)(
0<files[counter].indexOf("_foto1.jpg")||0<files[counter].indexOf("_foto2.jpg"))&&(
dirs.push(files[counter]),

sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+files[counter]).nativePath),
destDirectoryList.push(""),
destFileList.push(files[counter]));



if(0<dirs.length){

GlsGeneral.WriteLog("OK - Trasmissione wi-fi su FTP_SERVER "+App.glsGlobal.FTP_SERVER);

var result=ftpClient.UploadFileListAsync(App.glsGlobal.FTP_SERVER,App.glsGlobal.FTP_UTENTE_FOTOSCOND,App.glsGlobal.FTP_PASSWORD_FOTOSCOND,21,2e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync - doTrasmissione_secondStep - trasmissione foto scondizionati"),



doTrasmissione_FotoDisguidiEccedenze();

},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync - doTrasmissione_secondStep - trasmissione foto scondizionati"),

lblInfo.text="Avvio trasferimento...";

},function(e){





if(Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),lblInfo.text="Trasferimento file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber,"1"===e.status){

if(!App.missing(e.filename)&&"function"==typeof e.filename.split){var
parts=e.filename.split("/"),
fName=parts[parts.length-1];
Ti.API.info("------->>>>>>  CANCELLAZIONE DI "+fName),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+fName);
}

GlsGeneral.WriteLog("OK - Trasmissione wi-fi foto scondizionati su server ftp.gls-italy.com "+e.filename);
}else
GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi foto scondizionati su server ftp.gls-italy.com "+e.filename),
CopyOk=!1;


},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),




doTrasmissione_FotoDisguidiEccedenze();
});

}else


doTrasmissione_FotoDisguidiEccedenze();


}

function doTrasmissione_FotoDisguidiEccedenze(){var
sourceFileList=[],
destDirectoryList=[],
destFileList=[],

path=App.getAndroidAppData(),


dirs=[],
files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH);
for(counter=0,
ln=files.length;counter<ln;counter++)
if(0<files[counter].indexOf("_foto00.jpg")||0<files[counter].indexOf("_foto10.jpg")||0<files[counter].indexOf("_foto20.jpg")){
dirs.push(files[counter]),


sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+files[counter]).nativePath),
destDirectoryList.push("");

var destName=files[counter];

destFileList.push(destName.replace("0.jpg",".jpg"));
}


if(0<dirs.length){

GlsGeneral.WriteLog("OK - Trasmissione wi-fi foto eccedenze/disguidi su FTP_SERVER "+App.glsGlobal.FTP_SERVER);var



ecc_username=App.glsGlobal.FTP_UTENTE_FOTOECCEDENZE_PROD,
ecc_password=App.glsGlobal.FTP_PASSWORD_FOTOECCEDENZE_PROD,

sede=App.settingsManager.getValue("sSede").toUpperCase();

sede.startsWith("Y")&&(
ecc_username=App.glsGlobal.FTP_UTENTE_FOTOECCEDENZE_TEST,
ecc_password=App.glsGlobal.FTP_PASSWORD_FOTOECCEDENZE_TEST,

GlsGeneral.WriteLog("Trasmissione wi-fi foto eccedenze/disguidi su server con credenziali TEST per sede "+sede));


var result=ftpClient.UploadFileListAsync(App.glsGlobal.FTP_SERVER,ecc_username,ecc_password,21,2e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync - doTrasmissione_FotoDisguidiEccedenze - trasmissione foto eccedenze/disguidi"),


doTrasmissione_thirdStep();

},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync - doTrasmissione_FotoDisguidiEccedenze - trasmissione foto eccedenze/disguidi"),

lblInfo.text="Avvio trasferimento...";

},function(e){





if(Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),lblInfo.text="Trasferimento file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber,"1"===e.status){

if(!App.missing(e.filename)&&"function"==typeof e.filename.split){var
parts=e.filename.split("/"),
fName=parts[parts.length-1];
Ti.API.info("------->>>>>>  CANCELLAZIONE DI "+fName),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+fName);
}

GlsGeneral.WriteLog("OK - Trasmissione wi-fi foto eccedenze/disguidi su server ftp.gls-italy.com "+e.filename);
}else
GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi foto eccedenze/disguidi su server ftp.gls-italy.com "+e.filename),
CopyOk=!1;


},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),



doTrasmissione_thirdStep();
});

}else

doTrasmissione_thirdStep();




}


function doTrasmissione_thirdStep(){


if(0<RecordCount){var

sDestinationFileEX=GlsGeneral.DownloadFileName(),
sourceFileList=[],
destDirectoryList=[],
destFileList=[],

path=App.getAndroidAppData();

sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI).nativePath),
destDirectoryList.push(""),
destFileList.push(sDestinationFileEX),


GlsGeneral.WriteLog("OK - Trasmissione wi-fi su server "+ServerIPAddress);
var result=ftpClient.UploadFileListAsync(ServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,2e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync - doTrasmissione_thirdStep "),


doTrasmissione_fourthStep();

},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync"),

lblInfo.text="Avvio trasferimento...";

},function(e){


"1"==e.status?(
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),
App.settingsManager.setValue("lNumRecords",0),
GlsGeneral.WriteLog("OK - Trasmissione wi-fi di "+e.filename+" su server di sede "+sDestinationFileEX)):(

CopyOk=!1,
GlsGeneral.WriteLog("NOT OK - Trasmissione wi-fi di "+e.filename+" su server di sede "+sDestinationFileEX)),


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),
lblInfo.text="Trasferimento file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber;

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),


doTrasmissione_fourthStep();
});

}else
doTrasmissione_fourthStep();

}

function doTrasmissione_fourthStep(){


if(0<RecordCountGP){var
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4),
sDestinationFileGP=GlsGeneral.DownloadFileNameGP();






if(GlsGeneral.WriteLog("OK - Trasmissione wi-fi su server "+ServerIPAddress),!1===objGlsFtp.ConnectFtpnoEye(ServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE))







return App.UI.notification.showMessage(win,"Server non raggiungibile.",function(){App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)}),App.settingsManager.setValue("lockTrx",!1),void(m_buttonClicked=!1);




if(lblInfo.text="Avvio trasferimento...",!0===objGlsFtp.FileExistFtpnoEye(sDestinationFileGP))





return objGlsFtp.CloseFtpnoEye(),App.settingsManager.setValue("lockTrx",!1),showFinalMessageRetryAndClose(),void(m_buttonClicked=!1);


!0===objGlsFtp.FTPCopyFile(ServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP,sDestinationFileGP,!1)?(
lblInfo.text="Trasferimento file 1 / 1",
objGlsFtp.CloseFtpnoEye(),
objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATIGP),
App.settingsManager.setValue("lNumRecordsGP",0)):

CopyOk=!1;

}











for(var sourceFileList=[],destDirectoryList=[],destFileList=[],path=App.getAndroidAppData(),dirs=[],files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)

if(App.strStartsWith(files[counter],"tx")){
var sFileName=files[counter];
2<sFileName.length&&(
dirs.push(sFileName),

sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DATAPATH+files[counter]).nativePath),
destDirectoryList.push(""),
destFileList.push(files[counter]));

}


if(0<sourceFileList.length){

GlsGeneral.WriteLog("OK - Trasmissione wi-fi su server "+ServerIPAddress);

var result=ftpClient.UploadFileListAsync(ServerIPAddress,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE,21,2e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync - doTrasmissione_fourthStep"),


doTrasmissione_lastStep();

},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync - doTrasmissione_fourthStep"),

lblInfo.text="Avvio trasferimento...";

},function(e){


if("1"!=e.status)









CopyOk=!1;else if(!App.missing(e.filename)&&"function"==typeof e.filename.split){var parts=e.filename.split("/"),fName=parts[parts.length-1];Ti.API.info("------->>>>>>  CANCELLAZIONE DI "+fName),objlibFileSystem.DeleteFile(App.glsGlobal.DATAPATH+fName)}


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber),
lblInfo.text="Trasferimento file "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber;

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),


doTrasmissione_lastStep();
});

}else
doTrasmissione_lastStep();


}

function doTrasmissione_lastStep(){



for(var numb=0,files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)
App.strStartsWith(files[counter],"tx")&&
numb++,


-1!=files[counter].indexOf("BM_")&&
numb++;



var fileInfos=objlibFileSystem.GetFilesList(App.glsGlobal.DIR_FIRMEPATH);
0<fileInfos.length&&
numb++,




0<numb?
App.settingsManager.setValue("ReadyTrxFile",!0):

App.settingsManager.setValue("ReadyTrxFile",!1),


App.settingsManager.setValue("lockTrx",!1),

!0==CopyOk?(

Ti.API.info("------->>>>>> IN doTrasmissione_lastStep - call showFinalMessageAndClose"),

showFinalMessageAndClose()):(



Ti.API.info("------->>>>>> IN doTrasmissione_lastStep - call showFinalMessageKOAndClose"),

showFinalMessageKOAndClose()),



m_buttonClicked=!1;

}

function showFinalMessageAndClose(){

App.UI.notification.showMessage(win,"Trasmissione effettuata.",function(){








var glsCheckGiacenze=require("/gls_moduli/GlsCheckStock").createGlsCheckStock();
glsCheckGiacenze.removeAllListaAnomalie(),
glsCheckGiacenze.removeAllGiacenzeFiles(),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),
m_buttonClicked=!1;
});

}

function showFinalMessageRetryAndClose(){

App.UI.notification.showMessage(win,"Trasmissioni precedenti non ancora caricate.",function(){
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),
m_buttonClicked=!1;
});

}

function showFinalMessageKOAndClose(){

App.UI.notification.showMessage(win,"Trasmissione non effettuata, riprovare.",function(){
m_buttonClicked=!1;

});
}

function entCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

ShowMessage(!0),

Ti.API.info("################################################################## TRASMISSIONE DATI  MAGAZZINO BOX ##################################################################"),

!0==App.settingsManager.getValue("sFlagAccessoConSim")?

doTrasmissione_for_emergency():



doTrasmissione());


}var GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),GlsNetwork=require("/gls_moduli/network").createNetworkManager(),ObjFS=require("/gls_moduli/libFileSystem").createlibFileSystem(),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),ftpClient=require("ch.iconmedia.androidftp"),ServerIPAddress="",win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmTrasmissioneView_Settings").createSettingsManager(),lblMessage=Ti.UI.createLabel(frmSettings.getLblMessageSettings());lblMessage.text=App.localeManager.i18n.getString("frmTrasmissione.lblMessage"),viewDati.add(lblMessage);var lblInfo=Ti.UI.createLabel(frmSettings.getLblInfoSettings());lblInfo.text=App.localeManager.i18n.getString("frmTrasmissione.lblInfo"),viewDati.add(lblInfo);var m_buttonClicked=!1,message="",startHeight=lblMessage.height,escSettings={},entSettings={},buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),disableClick=!1,EscActWin=null;;var CopyOk=!0,RecordCount=0,RecordCountGP=0;;;;;;;;

var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmTrasmissioneView_BYOD page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

};;

}







































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmTrasmissioneView_BYOD"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmTrasmissioneView_BYOD"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;
};









