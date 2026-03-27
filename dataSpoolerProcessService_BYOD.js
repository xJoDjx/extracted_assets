var




settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
network=require("/gls_moduli/network").createNetworkManager(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,

iniFileManager=require("/gls_moduli/libIniFile").createLibIniFileManager();
iniFileManager.forceInit(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+glsGlobal.INIFILENAME);var

objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
intentMgr=require("/gls_moduli/intentManager").createIntentManager(),
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(),
objGlsText=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),

androidUtils=require("ch.iconmedia.androidutils"),



dirs=[],
sFileName="",
i=0,
CopyOk=!1,

stopCounter=0,

counter_limit=0,

ntp_limit=30;

function strStartsWith(str,prefix){
return 0===str.indexOf(prefix);
};


function padLeft(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
};

function missing(obj){
return obj===void 0||null===obj;
};

function GetRepositoryInfo(ipPalmare,ipServer){var

SystemInfo="",
PackageInfo="",
versione_firmware="",
versione_commones="",


modello="",

sSede=settingsManager.getValue("sSede"),
iTerminale=settingsManager.getValue("iTerminale"),
iAutista=settingsManager.getValue("iAutista"),
sn=objDeviceInfo.getDeviceSerialNumber(),
strNetworkOperator=settingsManager.getValue("networkOperatorName"),
wifiLabel=settingsManager.getValue("wifiLabel"),
IccID=androidUtils.getSIMSerialNumber();

try{
SystemInfo=androidUtils.getSystemInfo(),
versione_firmware=SystemInfo.VERSION_INCREMENTAL,
modello=SystemInfo.MODEL;
}catch(exception){
}

versione_commones="";var

ipPalmare=settingsManager.getValue("globalIPAddress"),
simPermanente=!0==settingsManager.getValue("sFlagAccessoConSim")?"S":"N",
sFlagEmergenza=!0==settingsManager.getValue("sFlagEmergenza")?"S":"N",
GlsLmsAddress=settingsManager.getValue("GlsLmsAddress"),
GlsFtpAddress=settingsManager.getValue("GlsFtpAddress"),


ipServer=network.GetRealIPServerAddress(),

infostr=sSede.toUpperCase()+"|"+iTerminale+"|"+iAutista+"|"+sn.trim()+"|"+objDeviceInfo.getMacAddress().replace(/:/g,"")+"|";







































return infostr+="|",infostr+="|",infostr=infostr+Ti.App.version+"|",infostr+="|",infostr+="|",infostr=infostr+ipPalmare+"|",infostr=infostr+ipServer+"|",infostr=infostr+IccID+"|",infostr=infostr+wifiLabel+"|",infostr=infostr+strNetworkOperator+"|",infostr=infostr+simPermanente+"|",infostr=infostr+sFlagEmergenza+"|",infostr=infostr+GlsFtpAddress+"|",infostr=infostr+GlsLmsAddress+"|",infostr=infostr+padLeft("00",settingsManager.getValue("RicRitDalleOre"))+":"+padLeft("00",settingsManager.getValue("RicRitDalMin"))+"|",infostr=infostr+padLeft("00",settingsManager.getValue("RicRitAlleOre"))+":"+padLeft("00",settingsManager.getValue("RicRitAlMin"))+"|",infostr+="|",infostr=infostr+versione_firmware+"|",infostr=infostr+versione_commones+"|",infostr+=modello,Ti.API.info("###########################    Repository   ########################### "+infostr),infostr;
};






function ControllaDataOra(onCompletedCallback){

var system_info=androidUtils.getSystemInfo();

"samsung"==system_info.BRAND.toLowerCase()&&system_info.PRODUCT.toLowerCase().startsWith("xcover4")?
AggiornaDataOra(onCompletedCallback):(

GlsGeneral.WriteLog("######### CONTROLLO DATA ORA START - NON FACCIO NULLA"),

"function"==typeof onCompletedCallback&&
onCompletedCallback(),


GlsGeneral.WriteLog("######### CONTROLLO DATA ORA END"));


}


function AggiornaDataOra(onCompletedCallback){

Ti.API.info("######### CONTROLLO DATA ORA START"),
GlsGeneral.WriteLog("######### CONTROLLO DATA ORA START");

var currentNtpCounter=settingsManager.getValue("currentNtpCounter");(
missing(currentNtpCounter)||""==currentNtpCounter)&&(
currentNtpCounter=0,
settingsManager.setValue("currentNtpCounter",currentNtpCounter));



var stopNtpCounter=settingsManager.getValue("stopNtpCounter");(
missing(stopNtpCounter)||""==stopNtpCounter)&&(
stopNtpCounter=ntp_limit,
settingsManager.setValue("stopNtpCounter",stopNtpCounter)),



!1===Ti.App.Properties.getBool("start_app")&&parseInt(currentNtpCounter)<parseInt(stopNtpCounter)?(++

currentNtpCounter,
settingsManager.setValue("currentNtpCounter",currentNtpCounter),

Ti.API.info("######### CONTROLLO DATA ORA - currentNtpCounter: "+currentNtpCounter),
GlsGeneral.WriteLog("######### CONTROLLO DATA ORA - currentNtpCounter: "+currentNtpCounter),

"function"==typeof onCompletedCallback&&(
Ti.API.info("######### CONTROLLO DATA ORA END"),
onCompletedCallback())):(




!0===Ti.App.Properties.getBool("start_app")?(

Ti.App.Properties.setBool("start_app",!1),
Ti.API.info("######### ESEGUO SUBITO L'AGGIORNAMENTO NTP ALL'AVVIO DELL'APP"),
GlsGeneral.WriteLog("######### ESEGUO SUBITO L'AGGIORNAMENTO NTP ALL'AVVIO DELL'APP")):(

Ti.API.info("######### SONO PASSATI 120 MNIUTI, ESEGUO L'AGGIORNAMENTO NTP"),
GlsGeneral.WriteLog("######### SONO PASSATI 120 MINUTI, ESEGUO L'AGGIORNAMENTO NTP"),

currentNtpCounter=0,
settingsManager.setValue("currentNtpCounter",currentNtpCounter),
Ti.App.Properties.setBool("showMessageMissTime",!0)),


GlsGeneral.AggiornaDataOra(function(result){

if(!1==result){

Ti.API.info("######### AGGIORNAMENTO NTP NON ANDATO A BUON FINE, AGGIORNO TRAMITE SymbolDataOra"),
GlsGeneral.WriteLog("######### AGGIORNAMENTO NTP NON ANDATO A BUON FINE, AGGIORNO TRAMITE SymbolDataOra");

try{

if(!0==settingsManager.getValue("sFlagAccessoConSim")){var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

Localfile=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra";


if(result=GlsWS.ws_RetrieveFile(settingsManager.getValue("sMyServerIPAddress"),Localfile,"SymbolDataOra"),!1===result)










return Ti.API.info("######### CONTROLLO DATA ORA - ERRORE DI LETTURA FILE SymbolDataOra"),Ti.API.info("######### CONTROLLO DATA ORA END"),GlsGeneral.WriteLog("######### CONTROLLO DATA ORA - ERRORE DI LETTURA FILE SymbolDataOra"),GlsGeneral.WriteLog("######### CONTROLLO DATA ORA END"),showMessageMissTime(),void("function"==typeof onCompletedCallback&&onCompletedCallback());

Ti.API.info("######### CONTROLLO DATA ORA - ESEGUITA LETTURA FILE SymbolDataOra"),
GlsGeneral.WriteLog("######### CONTROLLO DATA ORA - ESEGUITA LETTURA FILE SymbolDataOra"),

aggiornaDataOraSymbolDataOra(),
"function"==typeof onCompletedCallback&&
onCompletedCallback();



}else var

ftpClient=require("ch.iconmedia.androidftp"),

local_file_to_Download=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra").nativePath,

result=ftpClient.GetFileAsync(settingsManager.getValue("sMyServerIPAddress"),glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,21,1e4,"","SymbolDataOra",local_file_to_Download,function(e){










return Ti.API.info("######### CONTROLLO DATA ORA - ERRORE DI CONNESSIONE FTP"),Ti.API.info("######### CONTROLLO DATA ORA END"),GlsGeneral.WriteLog("######### CONTROLLO DATA ORA - ERRORE DI CONNESSIONE FTP"),GlsGeneral.WriteLog("######### CONTROLLO DATA ORA END"),showMessageMissTime(),void("function"==typeof onCompletedCallback&&onCompletedCallback());

},function(e){


},function(e){



aggiornaDataOraSymbolDataOra(),
"function"==typeof onCompletedCallback&&
onCompletedCallback();


},function(e){










return Ti.API.info("######### CONTROLLO DATA ORA - ERRORE DI LETTURA FILE SymbolDataOra"),Ti.API.info("######### CONTROLLO DATA ORA END"),GlsGeneral.WriteLog("######### CONTROLLO DATA ORA - ERRORE DI LETTURA FILE SymbolDataOra"),GlsGeneral.WriteLog("######### CONTROLLO DATA ORA END"),showMessageMissTime(),void("function"==typeof onCompletedCallback&&onCompletedCallback());
});


}catch(excp){
Ti.API.info("@@@@@@@@ EXCEPTION IN CONTROLLO DATA ORA "+excp.message),
Ti.API.info("######### CONTROLLO DATA ORA END"),
GlsGeneral.WriteLog("@@@@@@@@ EXCEPTION IN CONTROLLO DATA ORA "+excp.message),
GlsGeneral.WriteLog("######### CONTROLLO DATA ORA END"),
"function"==typeof onCompletedCallback&&
onCompletedCallback();

}

}else

Ti.API.info("######### AGGIORNAMENTO NTP ANDATO A BUON FINE!"),
GlsGeneral.WriteLog("######### AGGIORNAMENTO NTP ANDATO A BUON FINE!"),
"function"==typeof onCompletedCallback&&
onCompletedCallback();



}));



}






function showMessageMissTime(){

var showMessage=Ti.App.Properties.getBool("showMessageMissTime");

missing(showMessage)||!0!=showMessage||(
Ti.App.fireEvent("app:misstime"),
Ti.App.Properties.setBool("showMessageMissTime",!1));

}


function aggiornaDataOraSymbolDataOra(){

try{var

app="",
sData="",

fData=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fData.DbTextOpenOnly(glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra"),

app=fData.DbTextFirst(),
fData.DbTextCloseOnly(),(

null==app||""==app)&&
showMessageMissTime();var



day=GlsUtil.Left(app,2),
month=GlsUtil.Mid(app,3,2),
year="20"+GlsUtil.Mid(app,5,2),

hour=GlsUtil.Mid(app,7,2),
minute=GlsUtil.Right(app,2),


currentTime=new Date,
_hours=currentTime.getHours(),
_minutes=currentTime.getMinutes(),
_month=currentTime.getMonth()+1,
_day=currentTime.getDate(),
_year=currentTime.getFullYear();

10>_minutes&&(
_minutes="0"+_minutes),

10>_hours&&(
_hours="0"+_hours),


10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day);var


nowString=_year+"-"+_month+"-"+_day+" "+_hours+":"+_minutes,

lastString=year+"-"+month+"-"+day+" "+hour+":"+minute,

lastStepDateMinutes=60,
startStepDateMinutes=-1*lastStepDateMinutes,

moment=require("libraries/moment/moment"),

date=moment(nowString).format("YYYY-MM-DD HH:mm"),
received=moment(lastString).format("YYYY-MM-DD HH:mm"),

startDate=moment(lastString).add("m",startStepDateMinutes).format("YYYY-MM-DD HH:mm"),
endDate=moment(lastString).add("m",lastStepDateMinutes).format("YYYY-MM-DD HH:mm");

Ti.API.info("OK - ORARIO ANDROID = "+date),
Ti.API.info("OK - ORARIO RICEVUTO = "+received),
Ti.API.info("OK - RANGE GLS : Da "+startDate+" A "+endDate),

GlsGeneral.WriteLog("OK - ORARIO ANDROID = "+date),
GlsGeneral.WriteLog("OK - ORARIO RICEVUTO = "+received),
GlsGeneral.WriteLog("OK - RANGE GLS : Da "+startDate+" A "+endDate);

var difference=moment.duration(moment(lastString).diff(moment(nowString))).valueOf();

Ti.API.info("OK - DIFFERENZA = "+difference),

Ti.App.Properties.setInt("byod_time_offset_ms",difference);

var condition=moment(date).isBefore(startDate)||moment(date).isAfter(endDate);

if(!0===condition){


Ti.App.Properties.setString("knox_time",year+"_"+month+"_"+day+"_"+hour+"_"+minute+"_0"),

Ti.API.info("###### Memorizzata property knox_time "+Ti.App.Properties.getString("knox_time")),
GlsGeneral.WriteLog("###### Memorizzata property knox_time "+Ti.App.Properties.getString("knox_time"));

var toSet=new Date;
toSet.setFullYear(parseInt(year,10),parseInt(month,10)-1,parseInt(day,10)),
toSet.setHours(parseInt(hour,10)),
toSet.setMinutes(parseInt(minute,10));var

isotime=toSet.toISOString(),
parts=isotime.split(":"),
timeToSet=parts[0]+":"+parts[1]+"Z";

Ti.App.Properties.setString("isotime",timeToSet),

Ti.App.fireEvent("app:settime"),

Ti.API.info("######### BYOD CONTROLLO DATA ORA - IMPOSTATA NUOVA ORA"),
GlsGeneral.WriteLog("######### CONTROLLO DATA ORA - IMPOSTATA NUOVA ORA");

}

}catch(excp){
Ti.API.info("######### BYOD CONTROLLO DATA ORA EXCEPTION "+excp.message),
GlsGeneral.WriteLog("######### BYOD CONTROLLO DATA ORA EXCEPTION "+excp.message);
}

Ti.API.info("######### CONTROLLO DATA ORA END"),
GlsGeneral.WriteLog("######### CONTROLLO DATA ORA END");
}




function DataSpooler_FtpCopyFile(SourceFile,TargetFile){var

result=!1,


ServerIPAddress=network.GetRealIPServerAddress();



return result=objGlsFtp.FTPCopyFile(ServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,SourceFile,TargetFile),result;
};


function DataSpooler_FtpCopyBdFile(SourceFile){var

result=!1,

glsCheckReturn=require("/gls_moduli/GlsCheckReturn").createGlsCheckReturn();



return result=glsCheckReturn.sendProgressFile(settingsManager.getValue("sMyServerIPAddress"),glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,SourceFile),result;
};

function uploadFileSecondStep(){

try{

Ti.API.info("@@@@@@@\tBYOD\tuploadFileSecondStep ");var

DataUltimoInvioRepository=settingsManager.getValue("DataUltimoInvioRepository"),

dt=new Date;


if(Ti.App.Properties.hasProperty("SmartdriverBox"))

if(missing(DataUltimoInvioRepository)||DataUltimoInvioRepository!=dt.toDateString()){

var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();

wsCaller.ws_smartdriverbox_AggiornaStato(
function(){

settingsManager.setValue("DataUltimoInvioRepository",dt.toDateString()),
iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEDATAINVIOREPOSITORY_AUT,dt.toDateString()),

GlsGeneral.WriteLog("@@@@@@@\tuploadFileSecondStep ws_smartdriverbox_AggiornaStato - invio dati al repository ");



var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();
GlsSoftwareDistribution.sendInventory(function(response){

GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> OK - "+JSON.stringify(response)),


settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),
onCompletedCallback());


},function(message){

GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> NOT OK - "+message),


settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),
onCompletedCallback());


});


},function(){


Ti.API.info("@@@@@@@\tuploadFileSecondStep ws_smartdriverbox_AggiornaStato - invio dati al repository non eseguito");



var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();
GlsSoftwareDistribution.sendInventory(function(response){

GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> OK - "+JSON.stringify(response)),


settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),
onCompletedCallback());


},function(message){

GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> NOT OK - "+message),


settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),
onCompletedCallback());


});


});


}else

Ti.API.info("@@@@@@@\tuploadFileSecondStep MAGAZZINO BOX - salto file al repository, gi\xE0 fatto per oggi"),



settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    dataSpoolerProcess BYOD  END   ###########################"),
onCompletedCallback());








}catch(excp){
Ti.API.info("@@@@@@@\tEXCEPTION IN  uploadFileSecondStep "+excp.message),
settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    dataSpoolerProcess   END   ###########################"),
onCompletedCallback());

}
}var

dataSpoolerProcess=function(){

try{

Ti.API.info("###########################    dataSpoolerProcess BYOD  START   ###########################"),

dirs=[],
sFileName="",
i=0,

CopyOk=!1,
settingsManager.setValue("CopyOk",!1),

Ti.API.info("###########################    dataSpoolerProcess  BYOD - controllo contatori   ###########################");

var stopCounter=settingsManager.getValue("stopDataSpoolerCounter");(
missing(stopCounter)||""==stopCounter)&&(
stopCounter=counter_limit,
settingsManager.setValue("stopDataSpoolerCounter",stopCounter));


var currentCounter=settingsManager.getValue("currentDataSpoolerCounter");





if((missing(currentCounter)||""==currentCounter)&&(currentCounter=0,settingsManager.setValue("currentDataSpoolerCounter",currentCounter)),parseInt(currentCounter)<parseInt(stopCounter))











return++currentCounter,settingsManager.setValue("currentDataSpoolerCounter",currentCounter),Ti.API.info("###########################    dataSpoolerService BYOD  currentCounter < stopCounter   ###########################"),void("function"==typeof onCompletedCallback&&(Ti.API.info("###########################    dataSpoolerProcess BYOD  END   ###########################"),onCompletedCallback()));


try{




















if(Ti.API.info("###########################    dataSpoolerProcess  BYOD - controllo indirizzo IP   ###########################"),settingsManager.setValue("globalIPAddress",network.GetIPAddress()),!0==settingsManager.getValue("sFlagAccessoConSim")||!0==settingsManager.getValue("sFlagEmergenza")?(settingsManager.setValue("sMyServerIPAddress",settingsManager.getValue("EmergencyServerIPAddress")),""==settingsManager.getValue("sMyServerIPAddress").trim()&&settingsManager.setValue("sMyServerIPAddress",network.MyServerIPAddress(settingsManager.getValue("globalIPAddress")))):settingsManager.setValue("sMyServerIPAddress",network.MyServerIPAddress(settingsManager.getValue("globalIPAddress"))),Ti.App.Properties.hasProperty("ReadsPunto")){var

ip=androidUtils.getCellularIpAddress(),
m_address=Ti.Platform.address;

if(""!=ip&&"0.0.0.0"===m_address){

var sf=network.ReadSiglaPuntoFile();

settingsManager.setValue("sPunto",sf),

Ti.App.Properties.removeProperty("ReadsPunto");
}

}

if(!1===GlsUtil.IsWiFiNetwork()){



var ProgramType=settingsManager.getValue("ProgramType");

if(ProgramType==glsGlobal.TagProgramType.AUTISTI)








return stopCounter=3,settingsManager.setValue("stopDataSpoolerCounter",stopCounter),void("function"==typeof onCompletedCallback&&(Ti.API.info("###########################    dataSpoolerProcess   END   ###########################"),onCompletedCallback()));


}


stopCounter=0,
settingsManager.setValue("stopDataSpoolerCounter",stopCounter),


ControllaDataOra(function(){




if(Ti.API.info("@@@@@@@  IN ControllaDataOra callback "),!1==settingsManager.getValue("sFlagAccessoConSim")){

if(!1===settingsManager.getValue("lockTrx")){





if(Ti.API.info("@@@@@@@  IN ControllaDataOra callback  lockTrx is false"),settingsManager.setValue("lockTrx",!0),!0===settingsManager.getValue("ReadyTrxFile")&&!Ti.App.Properties.hasProperty("StopAssTransmission")){

Ti.API.info("@@@@@@@  IN ControllaDataOra callback  ReadyTrxFile is true"),

settingsManager.setValue("CopyOk",!0);









for(var sourceFileList=[],destDirectoryList=[],destFileList=[],ftpClient=require("ch.iconmedia.androidftp"),path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),files=objlibFileSystem.GetFilesList(glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)

strStartsWith(files[counter],"tx")&&(

sFileName=files[counter],

2<sFileName.length&&(
dirs.push(sFileName),
destFileList.push(sFileName),
sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.DATAPATH+sFileName).nativePath),
destDirectoryList.push(""))),





strStartsWith(files[counter],"BM_")&&(

sFileName=files[counter],

2<sFileName.length&&(
dirs.push(sFileName),
destFileList.push(sFileName),
sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.DATAPATH+sFileName).nativePath),
destDirectoryList.push("/BRODIG")));











if(files=objlibFileSystem.GetFilesList(glsGlobal.DIR_FIRMEPATH),0<files.length)

for(var counter=0,
ln=files.length;counter<ln;counter++)

strStartsWith(files[counter],"BM_")&&(

sFileName=files[counter],

dirs.push(sFileName),
destFileList.push(sFileName),
sourceFileList.push(Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.DIR_FIRMEPATH+sFileName).nativePath),
destDirectoryList.push("/firme"));else





Ti.API.info("@@@@@@@ OK - Nessuna firma rientri presente.");








if(Ti.API.info("@@@@@@@  destDirectoryList "+JSON.stringify(destDirectoryList)),Ti.API.info("@@@@@@@  destFileList "+JSON.stringify(destFileList)),Ti.API.info("@@@@@@@  sourceFileList "+JSON.stringify(sourceFileList)),0<sourceFileList.length){


var ServerIPAddress=network.GetRealIPServerAddress();
Ti.API.info("@@@@@@@  dataspooler ServerIPAddress "+ServerIPAddress);

var result=ftpClient.UploadFileListAsync(ServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,21,1e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN UploadFileListAsync"),



uploadFileSecondStep();

},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN UploadFileListAsync");
},function(e){

if("-1"==e.status)
settingsManager.setValue("CopyOk",!1);else


if(!missing(e.filename)&&"function"==typeof e.filename.split){var
parts=e.filename.split("/"),
fName=parts[parts.length-1];
Ti.API.info("------->>>>>>  CANCELLAZIONE DI "+fName),


-1==fName.indexOf(".zip")?


objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+fName):objlibFileSystem.DeleteFile(glsGlobal.DIR_FIRMEPATH+fName);


}


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),

!0===settingsManager.getValue("CopyOk")&&(
settingsManager.setValue("ReadyTrxFile",!1),

Ti.API.info("@@@@@@@  IN ControllaDataOra callback  SET ReadyTrxFile to false")),



uploadFileSecondStep();

});
}else
uploadFileSecondStep();


return;
}

Ti.API.info("@@@@@@@  IN ControllaDataOra callback  ReadyTrxFile is false"),

uploadFileSecondStep();


}else


"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    dataSpoolerProcess   END   ###########################"),
onCompletedCallback());}else







if(!1===settingsManager.getValue("lockTrx")){



if(settingsManager.setValue("lockTrx",!0),!0===settingsManager.getValue("ReadyTrxFile")&&!Ti.App.Properties.hasProperty("StopAssTransmission")){

CopyOk=!0;



for(var files=objlibFileSystem.GetFilesList(glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)
strStartsWith(files[counter],"tx")&&
dirs.push(files[counter]);



for(counter=0,
ln=dirs.length;counter<ln;counter++)
sFileName=dirs[counter],

2<sFileName.length&&(

!0===DataSpooler_FtpCopyFile(glsGlobal.DATAPATH+sFileName,sFileName)?

objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+sFileName):


CopyOk=!1);







dirs=[],
files=objlibFileSystem.GetFilesList(glsGlobal.DATAPATH);
for(var counter=0,
ln=files.length;counter<ln;counter++)

strStartsWith(files[counter],"BM_")&&
dirs.push(files[counter]);



for(counter=0,
ln=dirs.length;counter<ln;counter++)
sFileName=dirs[counter],

2<sFileName.length&&(

!0===DataSpooler_FtpCopyBdFile(sFileName)?(
GlsGeneral.WriteLog("OK - Trasmissione dataspooler di  "+glsGlobal.DATAPATH+sFileName),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+sFileName)):(


CopyOk=!1,
GlsGeneral.WriteLog("KO - Trasmissione dataspooler di  "+glsGlobal.DATAPATH+sFileName)));









if(dirs=[],files=objlibFileSystem.GetFilesList(glsGlobal.DIR_FIRMEPATH),0<files.length){

for(var counter=0,
ln=files.length;counter<ln;counter++)

strStartsWith(files[counter],"BM_")&&
dirs.push(files[counter]);



for(counter=0,
ln=dirs.length;counter<ln;counter++)

sFileName=dirs[counter],

2<sFileName.length&&(

!0===DataSpooler_FtpCopyFile(glsGlobal.DIR_FIRMEPATH+sFileName,"firme/"+sFileName)?(
GlsGeneral.WriteLog("OK - Trasmissione dataspooler di  "+glsGlobal.DIR_FIRMEPATH+sFileName),
objlibFileSystem.DeleteFile(glsGlobal.DIR_FIRMEPATH+sFileName)):(


CopyOk=!1,
GlsGeneral.WriteLog("KO - Trasmissione dataspooler di  "+glsGlobal.DIR_FIRMEPATH+sFileName)));








}else
Ti.API.info("@@@@@@@ OK - Nessuna firma rientri presente.");





!0===CopyOk&&
settingsManager.setValue("ReadyTrxFile",!1);


}var

DataUltimoInvioRepository=settingsManager.getValue("DataUltimoInvioRepository"),

dt=new Date;


if(!Ti.App.Properties.hasProperty("SmartdriverBox"))





































































































settingsManager.setValue("lockTrx",!1),

"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    dataSpoolerProcess BYOD  END   ###########################"),
onCompletedCallback());else if(missing(DataUltimoInvioRepository)||DataUltimoInvioRepository!=dt.toDateString()){var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();wsCaller.ws_smartdriverbox_AggiornaStato(function(){settingsManager.setValue("DataUltimoInvioRepository",dt.toDateString()),iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEDATAINVIOREPOSITORY_AUT,dt.toDateString()),Ti.API.info("@@@@@@@  ControllaDataOra callback ws_smartdriverbox_AggiornaStato - invio dati al repository ");var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();GlsSoftwareDistribution.sendInventory(function(response){GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> OK - "+JSON.stringify(response)),settingsManager.setValue("lockTrx",!1),"function"==typeof onCompletedCallback&&(GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),onCompletedCallback())},function(message){GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> NOT OK - "+message);var GlsSoftwareDistribution=require("/gls_moduli/GlsSoftwareDistribution").createGlsSoftwareDistribution();GlsSoftwareDistribution.sendInventory(function(response){GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> OK - "+JSON.stringify(response)),settingsManager.setValue("lockTrx",!1),"function"==typeof onCompletedCallback&&(GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),onCompletedCallback())},function(message){GlsGeneral.WriteLog("######### GlsSoftwareDistribution.sendInventory -> NOT OK - "+message),settingsManager.setValue("lockTrx",!1),"function"==typeof onCompletedCallback&&(GlsGeneral.WriteLog("###########################    dataSpoolerProcess BYOD  END   ###########################"),onCompletedCallback())})})},function(){Ti.API.info("@@@@@@@\tControllaDataOra callback ws_smartdriverbox_AggiornaStato - invio dati al repository non eseguito"),settingsManager.setValue("lockTrx",!1),"function"==typeof onCompletedCallback&&(Ti.API.info("###########################    dataSpoolerProcess  BYOD END   ###########################"),onCompletedCallback())})}else Ti.API.info("@@@@@@@\tControllaDataOra callback MAGAZZINO BOX - salto file al repository, gi\xE0 fatto per oggi"),settingsManager.setValue("lockTrx",!1),"function"==typeof onCompletedCallback&&(Ti.API.info("###########################    dataSpoolerProcess BYOD  END   ###########################"),onCompletedCallback());






}else

"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    dataSpoolerProcess   END   ###########################"),
onCompletedCallback());




});

}catch(excp){

}

}catch(exception){
Ti.API.info("######## EXCEPTION IN dataSpoolerProcessStart "+exception.message),
settingsManager.setValue("lockTrx",!1),
"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    dataSpoolerProcess   END   ###########################"),
onCompletedCallback());


}

},

onCompletedCallback=null;
exports.dataSpoolerProcessStart=function(onFinished){

onCompletedCallback=onFinished,

setTimeout(dataSpoolerProcess,500);

};