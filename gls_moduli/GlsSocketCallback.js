var















received,
socketIP,
isConnect,
isOk,objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),network=require("/gls_moduli/network").createNetworkManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,socketTimeout=3e3,isReceived=!1,socket=null,
onSocketReadErrorCallback=null,
onSocketReadFinishCallback=null,
onSocketReadExceptionCallback=null,
onSocketOpenCompleteCallback=null;

function printSocketStatus(status){


status===
Titanium.Network.Socket.CLOSED?
Ti.API.info("printSocketStatus SOCKET STATUS IS CLOSED"):status===

Titanium.Network.Socket.CONNECTED?
Ti.API.info("printSocketStatus SOCKET STATUS IS CONNECTED"):status===

Titanium.Network.Socket.ERROR?
Ti.API.info("printSocketStatus SOCKET STATUS IS ERROR"):status===

Titanium.Network.Socket.INITIALIZED?
Ti.API.info("printSocketStatus SOCKET STATUS IS INITIALIZED"):status===

Titanium.Network.Socket.LISTENING?
Ti.API.info("printSocketStatus SOCKET STATUS IS LISTENING"):void 0;


}

function writeCallback(e){

}

function readCallback(e){

-1==e.bytesProcessed&&
"function"==typeof onSocketReadErrorCallback&&
onSocketReadErrorCallback({
status:"nobytes"});




try{
e.buffer?(
received+=e.buffer.toString(),

-1<received.indexOf(String.fromCharCode(3))&&(

isReceived=!0,

"function"==typeof onSocketReadFinishCallback&&(
GlsGeneral.WriteLog("######################## readCallback ok-->    Received : "+received+" ########################"),
onSocketReadFinishCallback()))):(





Ti.API.error("Error: read callback called with no buffer!"),

"function"==typeof onSocketReadErrorCallback&&
onSocketReadErrorCallback({
status:"nobuffer"}));




}catch(ex){

"function"==typeof onSocketReadExceptionCallback&&
onSocketReadExceptionCallback({
status:ex.message}),



Ti.API.error(ex);
}

};

function missing(obj){
return obj===void 0||null===obj;
};


var TiSocket=function(){

};

TiSocket.prototype.GetReceived=function(){

return received;
},

TiSocket.prototype.GetSocket=function(){

return socket;
},

TiSocket.prototype.IsConnect=function(){

var sFlagAccessoConSim=settingsManager.getValue("sFlagAccessoConSim");return!(
!0!==sFlagAccessoConSim)||(


Ti.API.info("IsConnect = "+(!0===isConnect?"Vero":"Falso")),
isConnect);


},

TiSocket.prototype.CloseSocket=function(){


var sFlagAccessoConSim=settingsManager.getValue("sFlagAccessoConSim");
if(!1===sFlagAccessoConSim)
try{


Ti.API.info("########################  Call CloseSocket ...      ########################"),
socket.close(),

printSocketStatus(socket.state);

}catch(e){
}


},

TiSocket.prototype.CloseSocketSmart=function(){

var sFlagAccessoConSim=settingsManager.getValue("sFlagAccessoConSim");
if(!1===sFlagAccessoConSim)
try{

GlsGeneral.WriteLog("######################## Call CloseSocketSmart...      ########################"),
socket.close(),

printSocketStatus(socket.state),

socket=null;
}catch(e){
}


},

TiSocket.prototype.OpenSocket=function(serverIP,Port){

var sFlagAccessoConSim=settingsManager.getValue("sFlagAccessoConSim");


SocketIP=!0==sFlagAccessoConSim?network.GetSocketIp(serverIP):

network.GetSocketIp(serverIP),


missing(Port)&&(
Port=glsGlobal.PORT_SOCKET),


""==Port&&(
Port=glsGlobal.PORT_SOCKET),


isConnect=!1,

Ti.API.info("###########################    OpenSocket  (Actual Ip) "+settingsManager.getValue("globalIPAddress")+" (ServerIp) "+serverIP+":"+Port+"  ###########################"),

socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,

connected:function(e){

isConnect=!0,

Ti.Stream.pump(e.socket,readCallback,4096,!0),

"function"==typeof onSocketOpenCompleteCallback&&
onSocketOpenCompleteCallback(),



setTimeout(function(){



if(Ti.API.info("######################## Control Timeout -->    isReceived is "+(isReceived?"true":"false")+"                   ########################"),!1===isReceived){

try{
socket.close(),
printSocketStatus(socket.state);
}catch(ex){

}

socket=null,
isConnect=!1,

"function"==typeof onSocketReadErrorCallback&&
onSocketReadErrorCallback({
status:"nobuffer"});



}

},3e3);


},
error:function(e){
isConnect=!1,
"function"==typeof onSocketOpenCompleteCallback&&
onSocketOpenCompleteCallback();


}}),


Ti.API.info("######################## OpenSocket  call socket.connect() ########################");


try{
socket.connect();
}catch(exco){
NotConnectCallBack();
}

},

TiSocket.prototype.ReadSocket=function(message){




if(received="",Ti.API.info("######################## Chiamata a webservice ########################"),!0==settingsManager.getValue("sFlagAccessoConSim")){

Ti.API.info("######################## Chiamata a webservice via SIM ########################");

var GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService();







return received=GlsWS.ws_ReadSocket(settingsManager.getValue("sMyServerIPAddress"),message),void("function"==typeof onSocketReadFinishCallback&&onSocketReadFinishCallback());
}





if(isReceived=!1,Ti.API.info("######################## WriteSocket ########################"+message),socket)
var bytesWritten=socket.write(Ti.createBuffer({
value:message}));else


"function"==typeof onSocketReadErrorCallback&&
onSocketReadErrorCallback();





},

TiSocket.prototype.TestSocket=function(serverIP,Port,ConnectCallBack,NotConnectCallBack){


if(!0===settingsManager.getValue("sFlagAccessoConSim"))




return SocketIP=network.GetSocketIp(serverIP),void ConnectCallBack();

SocketIP=network.GetSocketIp(serverIP);


socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,
connected:function(e){
e.socket.close(),
printSocketStatus(e.socket.state),
ConnectCallBack();
},
error:function(e){
NotConnectCallBack();
}}),


Ti.API.info("######################## TestSocket  call socket.connect() ########################"),
socket.connect();

},

TiSocket.prototype.TestSocketSmart=function(serverIP,Port,ConnectCallBack,NotConnectCallBack){




if(!0===settingsManager.getValue("sFlagAccessoConSim"))



return SocketIP=network.GetSocketIp(serverIP),void ConnectCallBack();












if(SocketIP=network.GetSocketIp(serverIP),(null==Port||null==Port||""==Port)&&(Ti.API.info("######################## TestSocketSmart  Port missing  ########################"),Port=8888),Ti.API.info("######################## TestSocketSmart - SocketIP + "+SocketIP+" | Port "+Port+"  ########################"),null!=socket)

try{

if(socket.state===Titanium.Network.Socket.CONNECTED)
Ti.API.info("######################## TestSocketSmart  socket  CONNECTED  ########################"),

ConnectCallBack();else
{

socket.close(),

printSocketStatus(socket.state),

socket=null,

socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,
connected:function(e){
ConnectCallBack();
},
error:function(e){
NotConnectCallBack();
}}),


GlsGeneral.WriteLog("######################## TestSocketSmart  call socket.connect()  causa socket non connesso ########################");
try{
socket.connect();
}catch(exco){
GlsGeneral.WriteLog("######################## TestSocketSmart  call socket.connect()  EXCEPTION "+exco.message+"  ########################"),
NotConnectCallBack();
}

}

}catch(excp){

try{
socket.close(),
printSocketStatus(socket.state);
}catch(e){

}

socket=null,

socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,
connected:function(e){
ConnectCallBack();
},
error:function(e){
NotConnectCallBack();
}}),


GlsGeneral.WriteLog("######################## TestSocketSmart  call socket.connect()  per exception ########################");
try{
socket.connect();
}catch(exco){
GlsGeneral.WriteLog("######################## TestSocketSmart  call socket.connect()  EXCEPTION "+exco.message+"  ########################"),
NotConnectCallBack();
}

}else

{

socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,
connected:function(e){
ConnectCallBack();
},
error:function(e){
NotConnectCallBack();
}}),


GlsGeneral.WriteLog("######################## TestSocketSmart  call socket.connect()  causa socket non esistente########################");

try{
socket.connect();
}catch(exco){
GlsGeneral.WriteLog("######################## TestSocketSmart  call socket.connect()  EXCEPTION "+exco.message+"  ########################"),
NotConnectCallBack();
}

}

},

TiSocket.prototype.registerCallbacks=function(par_onSocketOpenCompleteCallback,par_onSocketReadFinishCallback,par_onSocketReadErrorCallback,par_onSocketReadExceptionCallback){
onSocketOpenCompleteCallback=par_onSocketOpenCompleteCallback,
onSocketReadErrorCallback=par_onSocketReadErrorCallback,
onSocketReadFinishCallback=par_onSocketReadFinishCallback,
onSocketReadExceptionCallback=par_onSocketReadExceptionCallback;
},

TiSocket.prototype.removeCallbacks=function(){
onSocketOpenCompleteCallback=null,
onSocketReadErrorCallback=null,
onSocketReadFinishCallback=null,
onSocketReadExceptionCallback=null;
},

exports.createTiSocket=function(){
return new TiSocket;
};