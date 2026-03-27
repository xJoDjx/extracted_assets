var

timeout=1e4,

timer_timeout=2e4,

isTimerControllerEnabled=!1,

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),


GlsSocketBridgeWebService=function(){
};

function missing(obj){
return obj===void 0||null===obj;
};

GlsSocketBridgeWebService.prototype.UseSocketBridge=function(_baseurl,_host,_port,_message,_sede,_terminale,onCompletedCallback,custom_timeout,custom_timer_timeout){var

socket_timeout=timeout,
socket_timer_timeout=timer_timeout;

missing(custom_timeout)||(
socket_timeout=custom_timeout),


missing(custom_timer_timeout)||(
socket_timer_timeout=custom_timer_timeout);


var sendData={
host:Ti.Utils.base64encode(_host).toString(),
port:Ti.Utils.base64encode(_port).toString(),
message:Ti.Utils.base64encode(_message).toString(),
sede:Ti.Utils.base64encode(_sede).toString(),
terminale:Ti.Utils.base64encode(_terminale).toString()};


Ti.API.info("SENDDTA IS "+JSON.stringify(sendData));


var anXhr=Ti.Network.createHTTPClient({
onload:function(e){

isTimerControllerEnabled&&
clearTimeout(timer_id),


Ti.API.info("*****  onload status: "+this.status);

var result;

try{

var p=this.responseText;

Titanium.API.info(">>>>>>>>>>>>>> RESPONSE IS "+p),

result=JSON.parse(p),

result.status=Ti.Utils.base64decode(result.status).toString(),
result.description=Ti.Utils.base64decode(result.description).toString(),
result.response=Ti.Utils.base64decode(result.response).toString();

}catch(exception){
result=null;
}return(

null==result||null==result?(
result={
status:"KO",
description:"No response - onload",
response:""},void(


"function"==typeof onCompletedCallback&&
onCompletedCallback(result))):void(






"function"==typeof onCompletedCallback&&
onCompletedCallback(result)));

},
onerror:function(e){














return isTimerControllerEnabled&&clearTimeout(timer_id),result={status:"KO",description:"No response - onerror",response:""},void("function"==typeof onCompletedCallback&&onCompletedCallback(result));
},
timeout:socket_timeout});



anXhr.enableKeepAlive=!0;var

sSede=settingsManager.getValue("sSede"),
objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),


urlToCall=_baseurl+"socketBridge.php";


Ti.API.info("###### URL TO CALL IS "+urlToCall),

isTimerControllerEnabled&&(

timer_id=setTimeout(function(){

anXhr.abort(),

Ti.API.info("*****  ABORT connection in UseSocketBridge"),

result={
status:"KO",
description:"No response - ABORT",
response:""},


"function"==typeof onCompletedCallback&&
onCompletedCallback(result);


},socket_timer_timeout)),





anXhr.open("POST",urlToCall),
anXhr.send(sendData);

},

exports.createGlsSocketBridgeWebService=function(){
return new GlsSocketBridgeWebService;
};









