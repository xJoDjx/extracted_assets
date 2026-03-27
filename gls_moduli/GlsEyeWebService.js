var

timeout=12e4,
encrypted=!1,

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
glsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),

androidws=require("ch.iconmedia.androidws"),
isProduction=Ti.App.Properties.getBool("is_production"),
baseUrl=require("/gls_moduli/GlsBaseUrl").getBaseUrl(),



calltimeout=26>Ti.Platform.Android.API_LEVEL?12e4:24e4;

function missing(obj){
return obj===void 0||null===obj;
};

function padLeft(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
};


var GlsEyeWebService=function(){
};


GlsEyeWebService.prototype.ws_Eye_Test=function(onCompletedCallback){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_Test",

sendData={};









if(res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onCompletedCallback&&onCompletedCallback("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onCompletedCallback&&
onCompletedCallback("No response")):void(





"function"==typeof onCompletedCallback&&
onCompletedCallback(result.ws_Eye_TestResult)));


},

GlsEyeWebService.prototype.Ws_Eye_FTPCopyFileList=function(FtpAddress,LocalFileNameList,RemoteFileList,onCompletedCallback){













for(var result="",MacAddress=settingsManager.getValue("strMacAddress"),urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_SendFileFtp",dataToSendArray=[],fileToSend="",fileBlob=null,blobStream=null,toSendBuffer=null,bytes=null,dataToSend="",sendData=null,counter=0,
ln=LocalFileNameList.length;counter<ln;counter++){

fileToSend=Ti.Filesystem.getFile(LocalFileNameList[counter]),
fileBlob=fileToSend.read(),
blobStream=Ti.Stream.createStream({
source:fileBlob,
mode:Ti.Stream.MODE_READ}),

toSendBuffer=Ti.createBuffer({
length:fileBlob.length}),

bytes=blobStream.read(toSendBuffer);
var dataToSend=Ti.Utils.base64encode(toSendBuffer.toBlob()).toString();


dataToSend=-1<RemoteFileList[counter].indexOf(".zip")?Ti.Utils.base64encode(toSendBuffer.toBlob()).toString():

fileBlob.toString(),


sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
Localfile:dataToSend,
RemoteFile:RemoteFileList[counter]},


dataToSendArray.push(JSON.stringify(sendData));

}



return androidws.sendHttpsFileList(urlToCall,dataToSendArray,onCompletedCallback,5e3,5e3,glsGeneral.getPathCertWs()),!0;
},

GlsEyeWebService.prototype.Ws_Eye_FTPCopyFile=function(FtpAddress,LocalFileName,RemoteFile){var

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
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_SendFileFtp",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
Localfile:dataToSend,
RemoteFile:RemoteFile};return(



result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),


""!==result)&&(


result=JSON.parse(result),

""!==result&&


result.ws_Eye_SendFileFtpResult);

},

GlsEyeWebService.prototype.Ws_Eye_RetrieveFileFtp=function(FtpAddress,LocalFileName,RemoteFileName){var

result="",
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_RetrieveFileFtp",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
RemoteFile:RemoteFileName};








if(result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),""!==result){


if(result=JSON.parse(result),"ERRORE"===result.ws_Eye_RetrieveFileFtpResult)

return!1;


if("NOTEXIST"===result.ws_Eye_RetrieveFileFtpResult)

return!1;var


receivedBlob=Ti.Utils.base64decode(result.ws_Eye_RetrieveFileFtpResult),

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

GlsEyeWebService.prototype.Ws_Eye_RetrieveFileFtpList=function(FtpAddress,LocalFileNameList,RemoteFileNameList,onCompletedCallback){








for(var

sendData,result="",MacAddress=settingsManager.getValue("strMacAddress"),urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_RetrieveFileFtp",dataToSendArray=[],itemsToGet=LocalFileNameList.length,counter=0,ln=LocalFileNameList.length;counter<ln;counter++)sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
RemoteFile:RemoteFileNameList[counter]},


dataToSendArray.push(JSON.stringify(sendData));



androidws.sendHttpsPostRequestList(urlToCall,dataToSendArray,function(info){

var response=[];

if(info!=null&&null!=info&&""!==info){

for(var i=0;i<itemsToGet;i++)

if(""!==info[i]){

result=JSON.parse(info[i]),

"ERRORE"===result.ws_Eye_RetrieveFileFtpResult&&

response.push(!1),


"NOTEXIST"===result.ws_Eye_RetrieveFileFtpResult&&

response.push(!1);var


LocalFileName=LocalFileNameList[i],

receivedBlob=Ti.Utils.base64decode(result.ws_Eye_RetrieveFileFtpResult),

fileToWrite=Ti.Filesystem.getFile(LocalFileName),

fileStream=Ti.Filesystem.openStream(Titanium.Filesystem.MODE_WRITE,fileToWrite.nativePath),

blobStream=Ti.Stream.createStream({
source:receivedBlob,
mode:Ti.Stream.MODE_READ}),


toSaveBuffer=Ti.createBuffer({
length:receivedBlob.length}),


bytes=blobStream.read(toSaveBuffer);
fileStream.write(toSaveBuffer),

fileStream.close(),
response.push(!0);

}else
response.push(!1);




"function"==typeof onCompletedCallback&&
onCompletedCallback(response);


}else
response.push(!1),
"function"==typeof onCompletedCallback&&
onCompletedCallback(response);



},5e3,5e3,glsGeneral.getPathCertWs());

},

GlsEyeWebService.prototype.Ws_Eye_RetrieveFileFtpAsync=function(FtpAddress,LocalFileName,RemoteFileName,onCompletedCallback){var

result="",
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_RetrieveFileFtp",
dataToSendArray=[],

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
RemoteFile:RemoteFileName};


dataToSendArray.push(JSON.stringify(sendData)),

androidws.sendHttpsPostRequestList(urlToCall,dataToSendArray,function(info){

if(""!==info){

result=JSON.parse(info[0]),

"ERRORE"===result.ws_Eye_RetrieveFileFtpResult&&

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1),



"NOTEXIST"===result.ws_Eye_RetrieveFileFtpResult&&

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);var



receivedBlob=Ti.Utils.base64decode(result.ws_Eye_RetrieveFileFtpResult),

fileToWrite=Ti.Filesystem.getFile(LocalFileName),

fileStream=Ti.Filesystem.openStream(Titanium.Filesystem.MODE_WRITE,fileToWrite.nativePath),

blobStream=Ti.Stream.createStream({
source:receivedBlob,
mode:Ti.Stream.MODE_READ}),


toSaveBuffer=Ti.createBuffer({
length:receivedBlob.length}),


bytes=blobStream.read(toSaveBuffer);
fileStream.write(toSaveBuffer),

fileStream.close(),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


}else
"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);



},5e3,5e3,glsGeneral.getPathCertWs());

},

GlsEyeWebService.prototype.Ws_Eye_GetListFilesFtpAsync=function(FtpAddress,onCompletedCallback){var

files=[],
dataToSendArray=[],
result="",
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_GetListFilesFtp",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista"))};


dataToSendArray.push(JSON.stringify(sendData)),

result=androidws.sendHttpsPostRequestList(urlToCall,dataToSendArray,function(info){

try{

info!=null&&null!=info&&""!==info&&

""!==info[0]&&(

result=JSON.parse(info[0]),

""===result.ws_Eye_GetListFilesFtpResult||(



files=result.ws_Eye_GetListFilesFtpResult));





}catch(excp){
Ti.API.info("@@@@@@@@@ EXCEPTION IN Ws_Eye_GetListFilesFtpAsync "+excp.message);
}

"function"==typeof onCompletedCallback&&
onCompletedCallback(files);


},5e3,5e3,glsGeneral.getPathCertWs());

},

GlsEyeWebService.prototype.Ws_Eye_GetListFilesFtp=function(FtpAddress){var

files=[],

result="",
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_GetListFilesFtp",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista"))};






















return result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),""!==result&&(result=JSON.parse(result),""===result.ws_Eye_GetListFilesFtpResult||(files=result.ws_Eye_GetListFilesFtpResult)),files;

},

GlsEyeWebService.prototype.Ws_Eye_DeleteFileFtpList=function(FtpAddress,RemoteFileNameList,onCompletedCallback){







for(var


sendData,result="",res=!1,MacAddress=settingsManager.getValue("strMacAddress"),urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_DeleteFileFtp",dataToSendArray=[],counter=0,ln=RemoteFileNameList.length;counter<ln;counter++)sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
RemoteFile:RemoteFileNameList[counter]},


dataToSendArray.push(JSON.stringify(sendData));



















return result=androidws.sendHttpsPostRequestList(urlToCall,dataToSendArray,onCompletedCallback,5e3,5e3,glsGeneral.getPathCertWs()),res;

},

GlsEyeWebService.prototype.Ws_Eye_DeleteFileFtp=function(FtpAddress,RemoteFileName){var

result="",
res=!1,
MacAddress=settingsManager.getValue("strMacAddress"),
urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Eye_DeleteFileFtp",

sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
sede:settingsManager.getValue("sSede"),
autista:padLeft("0000",settingsManager.getValue("iAutista")),
RemoteFile:RemoteFileName};






















return result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),5e3,5e3,glsGeneral.getPathCertWs()),""!==result&&(result=JSON.parse(result),""===result.ws_Eye_DeleteFileFtpResult||(res=result.ws_Eye_DeleteFileFtpResult)),res;

},

GlsEyeWebService.prototype.ws_Eye_AddInfoGps=function(InfoGps,onCompletedCallback){var

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_AddInfoGps",
result="",
dataToSendArray=[],
sendData={
XMLInfoGps:InfoGps};


dataToSendArray.push(JSON.stringify(sendData)),

androidws.sendHttpsPostRequestList(urlToCall,dataToSendArray,onCompletedCallback,5e3,5e3,glsGeneral.getPathCertWs());

},

exports.createGlsEyeWebService=function(){
return new GlsEyeWebService;
};