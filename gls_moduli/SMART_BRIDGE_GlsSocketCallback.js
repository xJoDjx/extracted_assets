var










received,
socketIP,
isConnect,
isOk,App=require("/lib/setup").App,objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),socketTimeout=3e3,isReceived=!1,CloseSocketByUser=!1,socket=null,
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
Ti.API.info("######################## readCallback ok-->    Received : "+received+"                   ########################"),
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


var TiSocket=function(){

};

TiSocket.prototype.SetCloseSocketByUser=function(value){
CloseSocketByUser=value;
},

TiSocket.prototype.GetReceived=function(){

return received;
},

TiSocket.prototype.GetSocket=function(){

return socket;
},

TiSocket.prototype.IsConnect=function(){


var sFlagAccessoConSim=App.settingsManager.getValue("sFlagAccessoConSim");return!(
!0!==sFlagAccessoConSim)||

!0==App.settingsManager.getValue("BrigdePresence")||(


Ti.API.info("IsConnect = "+(!0===isConnect?"Vero":"Falso")),
isConnect);


},

TiSocket.prototype.CloseSocketSmart=function(){

CloseSocketByUser=!0;var

sFlagAccessoConSim=App.settingsManager.getValue("sFlagAccessoConSim"),
BridgePresence=App.settingsManager.getValue("BrigdePresence");

if(!1===sFlagAccessoConSim&&!1==BridgePresence)
try{

null!=socket&&(
Ti.API.info("######################## CloseSocketSmart: socket.close      ########################"),
socket.close()),


printSocketStatus(socket.state),

socket=null;
}catch(e){
}


},

TiSocket.prototype.ReadSocket=function(message){



if(received="",!0==App.settingsManager.getValue("sFlagAccessoConSim")){

Ti.API.info("######################## Chiamata a webservice via SIM ########################");

var GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService();






return received=GlsWS.ws_ReadSocket(App.settingsManager.getValue("sMyServerIPAddress"),message),void("function"==typeof onSocketReadFinishCallback&&onSocketReadFinishCallback());
}if(!0==App.settingsManager.getValue("BrigdePresence")){



Ti.API.info("######################## Chiamata a webservice socket bridge ########################");var

GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService(),

sSede=App.settingsManager.getValue("sSede"),
baseUrl="http://"+App.network.GetSocketIp(App.settingsManager.getValue("sMyServerIPAddress").toString())+"/";






























return void GlsWSSocketBridge.UseSocketBridge(baseUrl.toString(),App.settingsManager.getValue("sMyServerIPAddress").toString(),App.settingsManager.getValue("sMySocketPort").toString(),message.toString(),App.settingsManager.getValue("sSede").toString(),App.settingsManager.getValue("iTerminale").toString(),function(result){App.missing(result)?received="":App.missing(result.status)||"OK"!==result.status?(Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for "+result.description+"########################"),received=""):(Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  OK ########################"),received=result.response),"function"==typeof onSocketReadFinishCallback&&onSocketReadFinishCallback()});
}





if(isReceived=!1,Ti.API.info("######################## WriteSocket ########################"+message),socket)
var bytesWritten=socket.write(Ti.createBuffer({
value:message}));else


"function"==typeof onSocketReadErrorCallback&&
onSocketReadErrorCallback();



},

TiSocket.prototype.TestSocketSmart=function(serverIP,Port,ConnectCallBack,NotConnectCallBack){




if(CloseSocketByUser=!1,!0===App.settingsManager.getValue("sFlagAccessoConSim"))



return SocketIP=App.network.GetSocketIp(serverIP),void ConnectCallBack();
if(!0==App.settingsManager.getValue("BrigdePresence"))



return SocketIP=App.network.GetSocketIp(serverIP),void ConnectCallBack();




if(SocketIP=App.network.GetSocketIp(serverIP),null!=socket)

try{

socket.state===Titanium.Network.Socket.CONNECTED?(
Ti.API.info("######################## TestSocketSmart  socket  CONNECTED  ########################"),
Ti.Stream.pump(socket,readCallback,4096,!0),
ConnectCallBack()):(


Ti.API.info("######################## TestSocketSmart  call socket.close()  per Titanium.Network.Socket.NOTCONNECTED  ########################"),
socket.close(),

printSocketStatus(socket.state),

socket=null,

socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,
connected:function(e){
Ti.Stream.pump(socket,readCallback,4096,!0),
ConnectCallBack();
},
error:function(e){
CloseSocketByUser||
NotConnectCallBack();
}}),


Ti.API.info("######################## TestSocketSmart  call socket.connect()  causa socket non connesso ########################"),
socket.connect());



}catch(excp){

try{
Ti.API.info("######################## TestSocketSmart  call socket.close causa exception ########################"),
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
Ti.Stream.pump(socket,readCallback,4096,!0),
ConnectCallBack();
},
error:function(e){
CloseSocketByUser||
NotConnectCallBack();
}}),


Ti.API.info("######################## TestSocketSmart  call socket.connect()  per exception ########################"),
socket.connect();

}else



socket=Ti.Network.Socket.createTCP({
host:SocketIP,
port:Port,
timeout:socketTimeout,
connected:function(e){
Ti.Stream.pump(socket,readCallback,4096,!0),
ConnectCallBack();
},
error:function(e){
CloseSocketByUser||
NotConnectCallBack();
}}),


Ti.API.info("######################## TestSocketSmart  call socket.connect()  causa socket non esistente########################"),
socket.connect();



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