var



timeout=26>Ti.Platform.Android.API_LEVEL?12e4:24e4,
calltimeout=26>Ti.Platform.Android.API_LEVEL?12e4:24e4,
encrypted=!1,

isProduction=Ti.App.Properties.getBool("is_production"),
baseUrl=require("/gls_moduli/GlsBaseUrl").getByodBaseUrl(),
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),

timer_timeout=26>Ti.Platform.Android.API_LEVEL?2e4:6e4,
timer_id=-1,

androidUtils=require("ch.iconmedia.androidutils"),
objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
glsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),

androidws=require("ch.iconmedia.androidws");

function missing(obj){
return obj===void 0||null===obj;
};

function padLeft(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
};


var ByodGlsWebService=function(){
};

function call_ws_smartdriverbox_TestMode(device_imei,onSuccess,onError){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdriver_TestMode",
sendData={
imei:device_imei};










if(Ti.API.info("@@@@ ws_smartdriver_TestMode INTERNAL CALL with sendData "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdriver_TestModeResult)));



}

function call_ws_pda_attivazione(IccID,codiceAttivazione,numeroSerie,marca,modello,versioneAndroid,versioneApp,coordinateGPS,onSuccess,onError){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Pda_Attivazione",

sendData={
CodiceAttivazione:codiceAttivazione,
NumeroSerie:numeroSerie,
Marca:marca,
Modello:modello,
VersioneAndroid:versioneAndroid,
VersioneApp:versioneApp,
CoordinateGps:coordinateGPS,
NumeroSerieSim:IccID};










if(Ti.API.info("@@@@ ACTIVATION INTERNAL CALL with sendData "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_Pda_AttivazioneResult)));


};

function call_ws_pda_ping_async(onCompletedCallback){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Pda_Ping",

sendData={},



dataToSendArray=[];
dataToSendArray.push(JSON.stringify(sendData)),

androidws.sendHttpsPostRequestList(urlToCall,dataToSendArray,onCompletedCallback,calltimeout,calltimeout,glsGeneral.getPathCertWs());
};

function call_ws_pda_ping(onSuccess,onError){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Pda_Ping",

sendData={};









if(res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_Pda_PingResult)));


};

function call_ws_pda_controlloStatoAttivazione(IccID,codiceAttivazione,numeroSerie,onSuccess,onError){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Pda_ControlloStatoAttivazione",

sendData={
CodiceAttivazione:codiceAttivazione,
NumeroSerie:numeroSerie,
NumeroSerieSim:IccID};








if(res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_Pda_ControlloStatoAttivazioneResult)));


};

function call_ws_pda_riceviImpostazioni(codiceAttivazione,numeroSerie,onSuccess,onError){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Pda_RiceviImpostazioni",

sendData={
CodiceAttivazione:codiceAttivazione,
NumeroSerie:numeroSerie};








if(res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_Pda_RiceviImpostazioniResult)));


};

function call_ws_pda_aggiornaStato(codiceAttivazione,numeroSerie,motivazione,onSuccess,onError){var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_Pda_AggiornaStato",

sendData={
CodiceAttivazione:codiceAttivazione,
NumeroSerie:numeroSerie,
Motivazione:motivazione};








if(res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_Pda_AggiornaStatoResult)));


};



function call_ws_smartdrivereasy_ControlloStato(IMEI,onSuccess,onError){

Ti.API.info("@@@@@@@@ call_ws_smartdrivereasy_ControlloStato --> BASEURL IS "+baseUrl);var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdrivereasy_ControlloStato";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
IMEI:IMEI};










if(Ti.API.info("@@@@ sendData is "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdrivereasy_ControlloStatoResult)));


};


function call_ws_smartdriverbox_ControlloStatoSIM(carrier,IP,numeroSerieSIM,onSuccess,onError){

Ti.API.info("@@@@@@@@ call_ws_smartdriverbox_ControlloStatoSIM --> BASEURL IS "+baseUrl);var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdriverbox_ControlloStatoSIM";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
Carrier:carrier,
Ip:IP,
NumeroSerieSim:numeroSerieSIM};










if(Ti.API.info("@@@@ sendData is "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdriverbox_ControlloStatoSIMResult)));


};

function call_ws_smartdriverbox_GetServerIp_sync(sede){var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdriverbox_GetServerIp";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
Sede:sede};










if(Ti.API.info("@@@@ sendData is "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)
return"ERROR";


try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?

"ERROR":


result.ws_smartdriverbox_GetServerIpResult);


};

function call_ws_smartdriverbox_GetServerIp(sede,onSuccess,onError){var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdriverbox_GetServerIp";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
Sede:sede};










if(Ti.API.info("@@@@ sendData is "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdriverbox_GetServerIpResult)));


};

function call_ws_smartdriverEasy_GetServerIp(sede,onSuccess,onError){var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdrivereasy_GetServerIp";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
Sede:sede};










if(Ti.API.info("@@@@ sendData is "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdrivereasy_GetServerIpResult)));


};

function call_ws_smartdriverbox_AggiornaStato(numeroSerie,numeroSerieSim,device_imei,marca,modello,versioneAndroid,versioneApp,coordinateGPS,idAutista,idSede,idTerminale,ip_palmare,ip_server,provider,glswifi,knox_version,magazzino_version,dashboard_version,onSuccess,onError){var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdriverbox_AggiornaStato";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
NumeroSerie:numeroSerie,
NumeroSerieSim:numeroSerieSim,
imei:device_imei,
Marca:marca,
Modello:modello,
VersioneAndroid:versioneAndroid,
VersioneApp:versioneApp,
CoordinateGps:coordinateGPS,
idAutista:idAutista,
idSede:idSede,
idTerminale:idTerminale,
ip_palmare:ip_palmare,
ip_server:ip_server,
provider:provider,
glswifi:glswifi,
knox_version:knox_version,
magazzinobox_version:magazzino_version,
dashboardbox_version:dashboard_version};










if(Ti.API.info("@@@@ SMARTDRIVERBOX  call_ws_smartdriverbox_AggiornaStato INTERNAL CALL with sendData "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdriverbox_AggiornaStatoResult)));


};

function call_ws_smartdrivereasy_AggiornaStato(numeroSerie,numeroSerieSim,device_imei,marca,modello,versioneAndroid,versioneApp,coordinateGPS,idAutista,idSede,idTerminale,ip_palmare,ip_server,provider,glswifi,knox_version,onSuccess,onError){var


result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdrivereasy_AggiornaStato";

Ti.API.info("@@@@@ URLTOCALL IS  "+urlToCall);

var sendData={
NumeroSerie:numeroSerie,
NumeroSerieSim:numeroSerieSim,
imei:device_imei,
Marca:marca,
Modello:modello,
VersioneAndroid:versioneAndroid,
VersioneApp:versioneApp,
CoordinateGps:coordinateGPS,
idAutista:idAutista,
idSede:idSede,
idTerminale:idTerminale,
ip_palmare:ip_palmare,
ip_server:ip_server,
provider:provider,
glswifi:glswifi,
knox_version:knox_version};










if(Ti.API.info("@@@@ SMARTDRIVERBOX  call_ws_smartdrivereasy_AggiornaStato INTERNAL CALL with sendData "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdrivereasy_AggiornaStatoResult)));


};

function call_ws_smartdriver_AggiornaStato(numeroSerie,numeroSerieSim,device_imei,marca,modello,versioneAndroid,versioneApp,coordinateGPS,idAutista,idSede,idTerminale,ip_palmare,ip_server,provider,glswifi,knox_version,onSuccess,onError){var

result="",
res=null,

urlToCall=baseUrl+"/GlsRestServiceImpl.svc/ws_smartdriver_AggiornaStato";

Ti.API.info("@@@@ SMARTDRIVER  call_ws_smartdriver_AggiornaStato URL TO CALL "+urlToCall);

var sendData={
NumeroSerie:numeroSerie,
NumeroSerieSim:numeroSerieSim,
imei:device_imei,
Marca:marca,
Modello:modello,
VersioneAndroid:versioneAndroid,
VersioneApp:versioneApp,
CoordinateGps:coordinateGPS,
idAutista:idAutista,
idSede:idSede,
idTerminale:idTerminale,
ip_palmare:ip_palmare,
ip_server:ip_server,
provider:provider,
glswifi:glswifi,
knox_version:knox_version};











if(Ti.API.info("@@@@ SMARTDRIVER  call_ws_smartdriver_AggiornaStato INTERNAL CALL with sendData "+JSON.stringify(sendData)),res=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout):androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),calltimeout,calltimeout,glsGeneral.getPathCertWs()),""===res)




return void("function"==typeof onError&&onError("No response"));



try{
var p=res;
result=JSON.parse(p);
}catch(exception){
result=null;
}return(

missing(result)?void(

"function"==typeof onError&&
onError("No response")):void(





"function"==typeof onSuccess&&
onSuccess(result.ws_smartdriver_AggiornaStatoResult)));


};


ByodGlsWebService.prototype.ws_smartdriverbox_TestMode=function(onSuccessCallback,onErrorCallback){


var device_imei=androidUtils.getDeviceIMEI();

call_ws_smartdriverbox_TestMode(device_imei,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});

},


ByodGlsWebService.prototype.ws_smartdriverbox_ControlloStatoSIM=function(carrier,IP,numeroSerieSIM,onSuccessCallback,onErrorCallback){




call_ws_smartdriverbox_ControlloStatoSIM(carrier,IP,numeroSerieSIM,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


},

ByodGlsWebService.prototype.ws_smartdriverEasy_ControlloStato=function(onSuccessCallback,onErrorCallback){






var IMEI=androidUtils.getDeviceIMEI();

call_ws_smartdrivereasy_ControlloStato(IMEI,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


},

ByodGlsWebService.prototype.ws_smartdriverEasy_GetServerIp=function(sede,onSuccessCallback,onErrorCallback){

call_ws_smartdriverEasy_GetServerIp(sede,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});

},

ByodGlsWebService.prototype.ws_smartdriverbox_GetServerIp_sync=function(sede){
var result=call_ws_smartdriverbox_GetServerIp_sync(sede);

return result;
},

ByodGlsWebService.prototype.ws_smartdriverbox_GetServerIp=function(sede,onSuccessCallback,onErrorCallback){

call_ws_smartdriverbox_GetServerIp(sede,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});

},

ByodGlsWebService.prototype.ws_smartdriver_AggiornaStato=function(onSuccessCallback,onErrorCallback){

var numeroSerie=objDeviceInfo.getDeviceSerialNumber();
numeroSerie=numeroSerie.toUpperCase();var

numeroSerieSim=androidUtils.getSIMSerialNumber(),
versioneAndroid=Ti.Platform.version,
versioneApp=Ti.App.version,
coordinateGPS="",
system_info=androidUtils.getSystemInfo(),
marca=system_info.BRAND.toLowerCase(),
modello=system_info.PRODUCT.toLowerCase(),

idAutista=settingsManager.getValue("iAutista"),
idSede=settingsManager.getValue("sSede"),
idTerminale=settingsManager.getValue("iTerminale"),
device_imei=androidUtils.getDeviceIMEI(),


ip_palmare=androidUtils.getCellularIpAddress(),
ip_server=settingsManager.getValue("sMyServerIPAddress"),
provider=androidUtils.getNetworkOperatorName(),
glswifi=settingsManager.getValue("wifiLabel","");



provider.toLowerCase().startsWith("vf ")&&(
provider="VF");





var knox_version="";

Ti.Geolocation.getCurrentPosition(function(evt){var

latitude="0.0",
longitude="0.0",
altitude="0",
timestamp="00:00:00",

coordinateGPS="";

!evt.success||evt.error?(

Ti.API.info("###########################    ws_smartdriver_AggiornaStato   COORDINATE NON RILEVATE   ###########################"),

coordinateGPS=latitude+";"+longitude+";"+altitude):




!missing(evt.coords)&&(


latitude=evt.coords.latitude,
longitude=evt.coords.longitude,
altitude=evt.coords.altitude,
timestamp=evt.coords.timestamp,

coordinateGPS=latitude+";"+longitude+";"+altitude,

Ti.API.info("###########################    ws_smartdriver_AggiornaStato   COORDINATE DISPONIBILI "+coordinateGPS+"  ###########################")),



call_ws_smartdriver_AggiornaStato(numeroSerie,numeroSerieSim,device_imei,marca,modello,versioneAndroid,versioneApp,coordinateGPS,idAutista,idSede,idTerminale,
ip_palmare,ip_server,provider,glswifi,"",
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});

});
},

ByodGlsWebService.prototype.ws_smartdriverEasy_AggiornaStato=function(onSuccessCallback,onErrorCallback){

var numeroSerie=objDeviceInfo.getDeviceSerialNumber();
numeroSerie=numeroSerie.toUpperCase();var

numeroSerieSim=androidUtils.getSIMSerialNumber(),
versioneAndroid=Ti.Platform.version,
versioneApp=Ti.App.version,
coordinateGPS="",
system_info=androidUtils.getSystemInfo(),
marca=system_info.BRAND.toLowerCase(),
modello=system_info.PRODUCT.toLowerCase(),

idAutista=settingsManager.getValue("iAutista"),
idSede=settingsManager.getValue("sSede"),
idTerminale=settingsManager.getValue("iTerminale"),
device_imei=androidUtils.getDeviceIMEI(),

ip_palmare="0.0.0.0"==Ti.Platform.address?androidUtils.getCellularIpAddress():Ti.Platform.address,
ip_server=settingsManager.getValue("sMyServerIPAddress"),
provider=settingsManager.getValue("networkOperatorName",""),
glswifi=settingsManager.getValue("wifiLabel",""),

knox_version="";

try{


var PackageInfo=androidUtils.getPackageInfo("com.samsung.android.knox.containeragent");
knox_version=PackageInfo.VERSION_NAME;
}catch(exception){
}


Ti.Geolocation.getCurrentPosition(function(evt){var

latitude="0.0",
longitude="0.0",
altitude="0",
timestamp="00:00:00",

coordinateGPS="";

!evt.success||evt.error?(

Ti.API.info("###########################    ws_smartdrivereasy_AggiornaStato   COORDINATE NON RILEVATE   ###########################"),

coordinateGPS=latitude+";"+longitude+";"+altitude):




!missing(evt.coords)&&(


latitude=evt.coords.latitude,
longitude=evt.coords.longitude,
altitude=evt.coords.altitude,
timestamp=evt.coords.timestamp,

coordinateGPS=latitude+";"+longitude+";"+altitude,

Ti.API.info("###########################    ws_smartdrivereasy_AggiornaStato   COORDINATE DISPONIBILI "+coordinateGPS+"  ###########################")),



call_ws_smartdrivereasy_AggiornaStato(numeroSerie,numeroSerieSim,device_imei,marca,modello,versioneAndroid,versioneApp,coordinateGPS,idAutista,idSede,idTerminale,
ip_palmare,ip_server,provider,glswifi,knox_version,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});

});
},

ByodGlsWebService.prototype.ws_smartdriverbox_AggiornaStato=function(onSuccessCallback,onErrorCallback){

var numeroSerie=objDeviceInfo.getDeviceSerialNumber();
numeroSerie=numeroSerie.toUpperCase();var

numeroSerieSim=androidUtils.getSIMSerialNumber(),
versioneAndroid=Ti.Platform.version,
versioneApp=Ti.App.version,
coordinateGPS="",
system_info=androidUtils.getSystemInfo(),
marca=system_info.BRAND.toLowerCase(),
modello=system_info.PRODUCT.toLowerCase(),

idAutista=settingsManager.getValue("iAutista"),
idSede=settingsManager.getValue("sSede"),
idTerminale=settingsManager.getValue("iTerminale"),
device_imei=androidUtils.getDeviceIMEI(),

ip_palmare="0.0.0.0"==Ti.Platform.address?androidUtils.getCellularIpAddress():Ti.Platform.address,
ip_server=settingsManager.getValue("sMyServerIPAddress"),
provider=settingsManager.getValue("networkOperatorName",""),
glswifi=settingsManager.getValue("wifiLabel",""),

knox_version="";

try{


var PackageInfo=androidUtils.getPackageInfo("com.samsung.android.knox.containeragent");
knox_version=PackageInfo.VERSION_NAME;
}catch(exception){
}

var magazzinobox_version=Ti.App.version;
try{
var PackageInfoAut=androidUtils.getPackageInfo("com.glsitaly.glsautisti");
versioneApp=PackageInfoAut.VERSION_NAME;
}catch(exception){
}

var dashboardbox_version="";
try{

var PackageInfoDash=androidUtils.getPackageInfo("com.glsitaly.dashboard");
dashboardbox_version=PackageInfoDash.VERSION_NAME;
}catch(exception){
}


Ti.Geolocation.getCurrentPosition(function(evt){var

latitude="0.0",
longitude="0.0",
altitude="0",
timestamp="00:00:00",

coordinateGPS="";

!evt.success||evt.error?(

Ti.API.info("###########################    ws_smartdriverbox_AggiornaStato   COORDINATE NON RILEVATE   ###########################"),

coordinateGPS=latitude+";"+longitude+";"+altitude):




!missing(evt.coords)&&(


latitude=evt.coords.latitude,
longitude=evt.coords.longitude,
altitude=evt.coords.altitude,
timestamp=evt.coords.timestamp,

coordinateGPS=latitude+";"+longitude+";"+altitude,

Ti.API.info("###########################    ws_smartdriverbox_AggiornaStato   COORDINATE DISPONIBILI "+coordinateGPS+"  ###########################")),



call_ws_smartdriverbox_AggiornaStato(numeroSerie,numeroSerieSim,device_imei,marca,modello,versioneAndroid,versioneApp,coordinateGPS,idAutista,idSede,idTerminale,
ip_palmare,ip_server,provider,glswifi,knox_version,magazzinobox_version,dashboardbox_version,
function(e){

"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});

});
},


ByodGlsWebService.prototype.ws_pda_ping=function(onSuccessCallback,onErrorCallback){

call_ws_pda_ping(function(e){


"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


},

ByodGlsWebService.prototype.ws_pda_ping_async=function(onCompletedCallback){

call_ws_pda_ping_async(function(e){


"function"==typeof onCompletedCallback&&
onCompletedCallback(e);

});


},


ByodGlsWebService.prototype.ws_pda_controlloStatoAttivazione=function(codiceAttivazione,onSuccessCallback,onErrorCallback){var

numeroSerie=objDeviceInfo.getDeviceSerialNumber(),

IccID=androidUtils.getSIMSerialNumber();

call_ws_pda_controlloStatoAttivazione(IccID,codiceAttivazione,numeroSerie,function(e){


"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


},

ByodGlsWebService.prototype.ws_pda_attivazione=function(codiceAttivazione,onSuccessCallback,onErrorCallback){

var numeroSerie=objDeviceInfo.getDeviceSerialNumber();
numeroSerie=numeroSerie.toUpperCase();var

marca=Ti.Platform.manufacturer.toLowerCase().toUpperCase(),
modello=Ti.Platform.model.toLowerCase().toUpperCase(),

versioneAndroid=Ti.Platform.version,
versioneApp=Ti.App.version,
coordinateGPS="",


IccID=androidUtils.getSIMSerialNumber();


Ti.Geolocation.getCurrentPosition(function(evt){var

latitude="0.0",
longitude="0.0",
altitude="0",
timestamp="00:00:00";

!evt.success||evt.error?(

Ti.API.info("###########################    ws_pda_attivazione   COORDINATE NON RILEVATE   ###########################"),

coordinateGPS=latitude+";"+longitude+";"+altitude):




!missing(evt.coords)&&(


latitude=evt.coords.latitude,
longitude=evt.coords.longitude,
altitude=evt.coords.altitude,
timestamp=evt.coords.timestamp,

coordinateGPS=latitude+";"+longitude+";"+altitude,

Ti.API.info("###########################    ws_pda_attivazione   COORDINATE DISPONIBILI "+coordinateGPS+"  ###########################")),



call_ws_pda_attivazione(IccID,codiceAttivazione,numeroSerie,marca,modello,versioneAndroid,versioneApp,coordinateGPS,function(e){


"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


});


},

ByodGlsWebService.prototype.ws_pda_riceviImpostazioni=function(codiceAttivazione,onSuccessCallback,onErrorCallback){

var numeroSerie=objDeviceInfo.getDeviceSerialNumber();

call_ws_pda_riceviImpostazioni(codiceAttivazione,numeroSerie,function(e){


"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


},

ByodGlsWebService.prototype.ws_pda_aggiornaStato=function(codiceAttivazione,motivazione,onSuccessCallback,onErrorCallback){

var numeroSerie=objDeviceInfo.getDeviceSerialNumber();

call_ws_pda_aggiornaStato(codiceAttivazione,numeroSerie,motivazione,function(e){


"function"==typeof onSuccessCallback&&
onSuccessCallback(e);

},function(){

"function"==typeof onErrorCallback&&
onErrorCallback();

});


},

exports.createByodGlsWebService=function(){
return new ByodGlsWebService;
};