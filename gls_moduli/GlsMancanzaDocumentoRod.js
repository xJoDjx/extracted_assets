var










baseUrl,settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,network=require("/gls_moduli/network").createNetworkManager(),moment=require("libraries/moment/moment"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService(),settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),


call_socket_for_test=!0;

function missing(obj){
return obj===void 0||null===obj;
};




function getSocketTestMessage(){var _StringfromCharCode=









String.fromCharCode,spedizione="WW123456789",socket_test_message="",sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");

return socket_test_message=_StringfromCharCode(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><MancDocRodReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+"WW123456789".toUpperCase()+"</Spedizione></MancDocRodReq>"+_StringfromCharCode(3),socket_test_message;
}



function CreateMancDocRodXml(spedizione){var _StringfromCharCode2=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode2(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><MancDocRodReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+spedizione.toUpperCase()+"</Spedizione></MancDocRodReq>"+_StringfromCharCode2(3);
};


function get_JsonInfo_Empty(){

var json_info={
status:!1,
MancDocRod:""};


return json_info;
}


var GlsMancanzaDocumentoRod=function(){

};


GlsMancanzaDocumentoRod.prototype.wsCheckConnectivity=function(onSuccessCallback,onFailureCallback){


var XmlMessage=CreateMancDocRodXml("WW123456789");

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




GlsMancanzaDocumentoRod.prototype.checkConnectivity=function(onSuccessCallback,onFailureCallback){













var status=!0;


if(Ti.App.Properties.hasProperty("SmartdriverBox"))


Ti.API.info("######################## SMARTDRIVERBOX -  Skip control on sFlagAccessoConSim ");else



if(!0==settingsManager.getValue("sFlagAccessoConSim"))




return void("function"==typeof onFailureCallback&&onFailureCallback());



var ip=Titanium.Platform.address;



if(Ti.API.info("######################## WIFI IP IN GlsMancanzaDocumentoRod :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip))



return void("function"==typeof onFailureCallback&&onFailureCallback());



if(!1==settingsManager.getValue("BrigdePresence"))



return void("function"==typeof onFailureCallback&&onFailureCallback());


if(!0===call_socket_for_test){var

socket_test_msg=getSocketTestMessage(),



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

GlsMancanzaDocumentoRod.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode3=
String.fromCharCode;return message.replace(_StringfromCharCode3(2),"").replace(_StringfromCharCode3(3),"").replace("GLS:","");
},



GlsMancanzaDocumentoRod.prototype.ReadXMLTagValue=function(xmlString,Tag){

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



GlsMancanzaDocumentoRod.prototype.wscheckProgressStatus=function(spedizione,onSuccessCallback,onFailureCallback){var

dett=this,

XmlMessage=CreateMancDocRodXml(spedizione);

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
json_info.MancDocRod=dett.ReadXMLTagValue(received,"MancDocRod")),


"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonInfo_Empty();onFailureCallback(json_info)}

},



GlsMancanzaDocumentoRod.prototype.checkProgressStatus=function(spedizione,onSuccessCallback,onFailureCallback){













var ip=Titanium.Platform.address;


if(Ti.API.info("######################## WIFI IP IN checkProgressStatus :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip)){
if("function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}
return;
}




var message=CreateMancDocRodXml(spedizione);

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
json_info.MancDocRod=dett.ReadXMLTagValue(received,"MancDocRod")),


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

GlsMancanzaDocumentoRod.prototype.ReadMancanzaDocumentoRod=function(json_info){return(

missing(json_info)?
"":


missing(json_info.MancDocRod)?
"":


json_info.MancDocRod);

},




exports.createMancanzaDocumentoRod=function(){
return new GlsMancanzaDocumentoRod;
};