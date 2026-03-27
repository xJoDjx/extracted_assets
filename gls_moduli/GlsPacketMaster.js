var












baseUrl,App=require("/lib/setup").App,settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,network=require("/gls_moduli/network").createNetworkManager(),moment=require("libraries/moment/moment"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService(),settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),

call_socket_for_test=!0;

function missing(obj){
return obj===void 0||null===obj;
};


function CreateInfoPesoPMXml(barcode,modo){var _StringfromCharCode=




String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return modo=""+modo,_StringfromCharCode(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><InfoPesoPMReq><Data>"+moment().format("DD/MM/YY")+"</Data><Barcode>"+barcode.toUpperCase()+"</Barcode><Modo>"+modo.trim()+"</Modo></InfoPesoPMReq>"+_StringfromCharCode(3);
};

function get_JsonInfo_Empty(){

var json_info={
status:!1,
PesoCollo:"",
Istruzioni:""};


return json_info;
}


var GlsPacketMaster=function(){

};


GlsPacketMaster.prototype.wsCheckConnectivity=function(onSuccessCallback,onFailureCallback){


var XmlMessage=CreateInfoPesoPMXml("WW123456789","0");

Ti.API.info("**************  checkWsConnectivity test XmlMessage ----->>>> "+XmlMessage);var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

ResultSocket=GlsWS.ws_ReadSocket("",XmlMessage);


Ti.API.info("**************  checkWsConnectivity ResultSocket ----->>>> "+ResultSocket);

var received=ResultSocket;

""===received?

"function"==typeof onFailureCallback&&
onFailureCallback():




"function"==typeof onSuccessCallback&&
onSuccessCallback();




},




GlsPacketMaster.prototype.checkConnectivity=function(onSuccessCallback,onFailureCallback){













var status=!0;


if(Ti.App.Properties.hasProperty("SmartdriverBox"))


Ti.API.info("######################## SMARTDRIVERBOX -  Skip control on sFlagAccessoConSim ");else



if(!0==settingsManager.getValue("sFlagAccessoConSim"))




return void("function"==typeof onFailureCallback&&onFailureCallback());



var ip=Titanium.Platform.address;



if(Ti.API.info("######################## WIFI IP IN GlsPacketMaster :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip))



return void("function"==typeof onFailureCallback&&onFailureCallback());



if(!1==settingsManager.getValue("BrigdePresence"))



return void("function"==typeof onFailureCallback&&onFailureCallback());


if(!0===call_socket_for_test){var

socket_test_msg=CreateInfoPesoPMXml("WW123456789","0"),



socketIP=network.GetSocketIp(settingsManager.getValue("sMyServerIPAddress").toString());
Ti.API.info("######################## SOCKETIP IN UseSocketBridge :"+socketIP),
baseUrl="http://"+socketIP+"/",
Ti.API.info("######################## UseSocketBridge Url :"+baseUrl.toString()),
GlsWSSocketBridge.UseSocketBridge(baseUrl.toString(),socketIP,settingsManager.getValue("sMySocketPort").toString(),socket_test_msg.toString(),settingsManager.getValue("sSede").toString(),settingsManager.getValue("iTerminale").toString(),function(result){

var received="";

if(!missing(result))

missing(result.status)||"OK"!==result.status?(







Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for "+result.description+"########################"),

received=""):(Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  OK ########################"),received=result.response);else


{

var msg=missing(result.description)?" unknown error ":result.description;

Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for "+msg+"########################"),

received="";
}

""===received?

"function"==typeof onFailureCallback&&
onFailureCallback():




"function"==typeof onSuccessCallback&&
onSuccessCallback();




});

}else

"function"==typeof onSuccessCallback&&
onSuccessCallback();




};var




last_xmlDocument,last_xmlstring="";

GlsPacketMaster.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode2=
String.fromCharCode;return message.replace(_StringfromCharCode2(2),"").replace(_StringfromCharCode2(3),"").replace("GLS:","");
},



GlsPacketMaster.prototype.ReadXMLTagValue=function(xmlString,Tag){

var result="";

try{


if(xmlString!=last_xmlstring){

last_xmlstring=xmlString;

var temp=this.PurgeGlsXMLMessage(xmlString);

last_xmlDocument=Ti.XML.parseString(temp);

}


var nodeList=last_xmlDocument.getElementsByTagName(Tag);


0<nodeList.length&&(

result=nodeList.item(0).textContent);



}catch(excp){

}

return!0===missing(result)?"":result.trim();
},



GlsPacketMaster.prototype.wscheckProgressStatus=function(modo,barcode,onSuccessCallback,onFailureCallback){var

dett=this,
XmlMessage=CreateInfoPesoPMXml(barcode,modo);

Ti.API.info("**************  wscheckProgressStatus test XmlMessage ----->>>> "+XmlMessage);var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

ResultSocket=GlsWS.ws_ReadSocket("",XmlMessage);


Ti.API.info("**************  wscheckProgressStatus ResultSocket ----->>>> "+ResultSocket);

var received=ResultSocket;


if(!(""===received))






{


var json_info=get_JsonInfo_Empty();

"ERRORE"===received?
json_info.status=!1:(

json_info.status=!0,
json_info.PesoCollo=dett.ReadXMLTagValue(received,"PesoCollo"),
json_info.Istruzioni=dett.ReadXMLTagValue(received,"Istruzioni")),


"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonInfo_Empty();onFailureCallback(json_info)}

},



GlsPacketMaster.prototype.checkProgressStatus=function(modo,barcode,onSuccessCallback,onFailureCallback){













var ip=Titanium.Platform.address;


if(Ti.API.info("######################## WIFI IP IN checkProgressStatus :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip)){
if("function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}
return;
}




var message=CreateInfoPesoPMXml(barcode,modo);

try{var
dett=this,

socketIP=network.GetSocketIp(settingsManager.getValue("sMyServerIPAddress").toString());
Ti.API.info("######################## SOCKETIP IN checkProgressStatus :"+socketIP),
baseUrl="http://"+socketIP+"/",
Ti.API.info("######################## checkProgressStatus Url :"+baseUrl.toString()),


GlsWSSocketBridge.UseSocketBridge(baseUrl.toString(),socketIP,
settingsManager.getValue("sMySocketPort").toString(),message.toString(),settingsManager.getValue("sSede").toString(),
settingsManager.getValue("iTerminale").toString(),
function(result){

var received="";

if(!!missing(result))



















Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for  empty response ########################"),

received="";else if(!missing(result.status)&&"OK"===result.status)Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  OK ########################"),Ti.API.info("######################## result.response = "+result.response),received=result.response;else{var msg=missing(result.description)?" unknown error ":result.description;Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for "+msg+"########################"),received=""}



if(""!==received)






{


var json_info=get_JsonInfo_Empty();

"ERRORE"===received?
json_info.status=!1:(

json_info.status=!0,
json_info.PesoCollo=dett.ReadXMLTagValue(received,"PesoCollo"),
json_info.Istruzioni=dett.ReadXMLTagValue(received,"Istruzioni")),


"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonInfo_Empty();onFailureCallback(json_info)}

});

}catch(exception){




if(Ti.API.info("Error while calling progress to check: "+exception.message),"function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}

}

},




GlsPacketMaster.prototype.ReadInfoPeso=function(json_info){

var InfoPeso={};return(

missing(json_info)?(
InfoPeso.Istruzione="",
InfoPeso.Peso="",
InfoPeso):(





InfoPeso.Istruzione=missing(json_info.Istruzioni)?"":json_info.Istruzioni,





InfoPeso.Peso=missing(json_info.PesoCollo)?"":json_info.PesoCollo,


InfoPeso));
},



GlsPacketMaster.prototype.showNoConnessionePackMasterMessage=function(win,onOKCallback){

var viewMenu=getMessageNoConnessionePackMasterForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOKCallback&&
onOKCallback();


},win);

viewMenu.openAsModal();

};


function getMessageNoConnessionePackMasterForm(onOKCallback,container){









function onOpen(){

var soundManager=require("libraries/soundManager/soundManager").createSoundManager();
soundManager.play_600_1000(),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



whiteView.add(labelAttenzione),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE\r\nRILEVAMENTO PESO AUTOMATICO NON EFFETTUABILE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Premere OK per continuare",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK"});






























return okButton.addEventListener("click",onOKCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

}




exports.createPacketMaster=function(){
return new GlsPacketMaster;
};