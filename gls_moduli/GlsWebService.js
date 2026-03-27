var

timeout=12e4,
encrypted=!1,

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
glsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),





androidws=require("ch.iconmedia.androidws"),
isProduction=Ti.App.Properties.getBool("is_production"),
baseUrl=require("/gls_moduli/GlsBaseUrl").getBaseUrl(),


GlsWebService=function(){
};

function missing(obj){
return obj===void 0||null===obj;
};

GlsWebService.prototype.Ws_FTPCopyFile=function(FtpAddress,utente,pwd,LocalFileName,RemoteFile){var

result="",

fileToSend=Ti.Filesystem.getFile(LocalFileName),
fileBlob=fileToSend.read(),
blobStream=Ti.Stream.createStream({
source:fileBlob,
mode:Ti.Stream.MODE_READ}),

toSendBuffer=Ti.createBuffer({
length:fileBlob.length}),

bytes=blobStream.read(toSendBuffer),
dataToSend=Ti.Utils.base64encode(toSendBuffer.toBlob()).toString();



dataToSend=-1<RemoteFile.indexOf(".zip")?Ti.Utils.base64encode(toSendBuffer.toBlob()).toString():

fileBlob.toString();var




MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_FTPCopyFile",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
utente:utente,
pwd:pwd,
Localfile:dataToSend,
RemoteFile:RemoteFile};return(



result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),


""!==result)&&(


result=JSON.parse(result),

""!==result&&


result.ws_FTPCopyFileResult);

},



GlsWebService.prototype.ws_SendFile=function(FtpAddress,LocalFileName,RemoteFile){var

result="",

fileToSend=Ti.Filesystem.getFile(LocalFileName),
fileBlob=fileToSend.read(),
blobStream=Ti.Stream.createStream({
source:fileBlob,
mode:Ti.Stream.MODE_READ}),

toSendBuffer=Ti.createBuffer({
length:fileBlob.length}),

bytes=blobStream.read(toSendBuffer),

dataToSend=Ti.Utils.base64encode(toSendBuffer.toBlob()).toString();


dataToSend=-1<RemoteFile.indexOf(".zip")?Ti.Utils.base64encode(toSendBuffer.toBlob()).toString():

fileBlob.toString();var



MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_SendFile",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
Localfile:dataToSend,
RemoteFile:RemoteFile};return(



result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),


""!==result)&&(


result=JSON.parse(result),

""!==result&&


result.ws_SendFileResult);

},
GlsWebService.prototype.ws_RetrieveFile=function(FtpAddress,LocalFileName,RemoteFileName){var

result="",
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_RetrieveFile",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
RemoteFile:RemoteFileName};








if(result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),""!==result){


if(result=JSON.parse(result),"ERRORE"===result.ws_RetrieveFileResult)

return!1;


if("NOTEXIST"===result.ws_RetrieveFileResult)

return!1;var


receivedBlob=Ti.Utils.base64decode(result.ws_RetrieveFileResult),

fileToWrite=Ti.Filesystem.getFile(LocalFileName),

fileStream=Ti.Filesystem.openStream(Titanium.Filesystem.MODE_WRITE,fileToWrite.nativePath),

blobStream=Ti.Stream.createStream({
source:receivedBlob,
mode:Ti.Stream.MODE_READ}),


toSaveBuffer=Ti.createBuffer({
length:receivedBlob.length}),


bytes=blobStream.read(toSaveBuffer);




return fileStream.write(toSaveBuffer),fileStream.close(),!0;

}
return!1;


},
GlsWebService.prototype.ws_FileExist=function(FtpAddress,RemoteFile){var

result="",

sendData={
FtpAddress:FtpAddress,
RemoteFile:RemoteFile},

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_FileExist";return(


result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),

result=JSON.parse(result),

""!==result&&


result.ws_FileExistResult);
},
GlsWebService.prototype.ws_RenameFile=function(FtpAddress,OldFile,NewFile){var

result="",

sendData={
FtpAddress:FtpAddress,
OldRemoteFile:OldFile,
NewRemoteFile:NewFile},

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_RenameFile";return(


result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),

result=JSON.parse(result),

""!==result&&


result.ws_RenameFileResult);
},
GlsWebService.prototype.ws_DirectoryExist=function(FtpAddress,DirPath){var

result="",

sendData={
FtpAddress:FtpAddress,
remotePath:DirPath},

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_DirectoryExist";return(


result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),

result=JSON.parse(result),

""!==result&&


result.ws_DirectoryExistResult);
},
GlsWebService.prototype.ws_ReadSocket=function(Ip,msg,custom_timeout){

var socket_timeout=timeout;

missing(custom_timeout)||(
socket_timeout=custom_timeout);var


EmergenzaControllata="NO",
result="",
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_ReadSocket",


sSede=settingsManager.getValue("sSede"),

sendData={
IPAddress:sSede,
message:msg,
EmergencyControlled:"NO"};





















if(Ti.API.info("##### calling "+urlToCall+" with data "+JSON.stringify(sendData)),result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),socket_timeout,socket_timeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),socket_timeout,socket_timeout,glsGeneral.getPathCertWs()),""!==result&&"NOTEXIST"!==result&&"ERRORE"!==result){
result=JSON.parse(result);var

receivedBlob=Ti.Utils.base64decode(result.ws_ReadSocketResult),

data=receivedBlob.toString();



return Ti.API.info("####### ws_ReadSocket response base64decode "+data),data;

}
return"";

},

GlsWebService.prototype.ws_AddInfoGps=function(InfoGps){var

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_AddInfoGps",
result="",

sendData={
XMLInfoGps:InfoGps};return(



result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),


""!==result)&&(


result=JSON.parse(result),

""!==result&&


result.ws_AddInfoGpsResult);
},

GlsWebService.prototype.ws_SendRepository=function(InfoRepository){var

result="",

sendData={
InfoRepository:InfoRepository},


urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_SendRepository";return(


result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),timeout,timeout):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),timeout,timeout,glsGeneral.getPathCertWs()),

result=JSON.parse(result),

""!==result&&


result.ws_SendRepositoryResult);
},


GlsWebService.prototype.ws_checkSede=function(siglasede){var

result="",

sendData={
Sigla:siglasede},


urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_checkSede";return(

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall),



result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),timeout,timeout):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),timeout,timeout,glsGeneral.getPathCertWs()),


""===result)?
2:(

result=JSON.parse(result),

""===result)?
2:(


Ti.API.info("****** ws_checkSede: "+siglasede+" = "+(1==result.ws_checkSedeResult?"sede trovata":"sede inesistente")),

result.ws_checkSedeResult);
},


exports.createGlsWebService=function(){
return new GlsWebService;
};