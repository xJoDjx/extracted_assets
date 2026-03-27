var







baseUrl,settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,network=require("/gls_moduli/network").createNetworkManager(),moment=require("libraries/moment/moment"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService();

function missing(obj){
return obj===void 0||null===obj;
};


function CreateCheckFlexDeliveryReqXml(barcode,codice_autista){var _StringfromCharCode=




String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><CheckFDSReq><Data>"+moment().format("DD/MM/YY")+"</Data><CodiceAutista>"+objGlsUtil.RiempiZeroSx(codice_autista,4)+"</CodiceAutista><Barcode>"+barcode.toUpperCase()+"</Barcode></CheckFDSReq>"+_StringfromCharCode(3);
};

function get_JsonInfo_Empty(){

var json_info={
status:!1,
codice_autista:"",
data_richiesta:"",
TipoRisposta:"",
Bloccante:"",
Risposta:"",
CodiceAssegnato:""};


return json_info;
}var


















last_xmlDocument,GlsCheckFlexDelivery=function(){var path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH);dir.exists()||dir.createDirectory()},last_xmlstring="";

GlsCheckFlexDelivery.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode2=
String.fromCharCode;return message.replace(_StringfromCharCode2(2),"").replace(_StringfromCharCode2(3),"").replace("GLS:","");
},

GlsCheckFlexDelivery.prototype.ReadXMLTagValue=function(xmlString,Tag){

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


GlsCheckFlexDelivery.prototype.wscheckProgressStatus=function(codice_autista,barcode,onSuccessCallback,onFailureCallback){var

dett=this,
XmlMessage=CreateCheckFlexDeliveryReqXml(barcode,codice_autista);

Ti.API.info("**************  wscheckFlexdelivery test XmlMessage ----->>>> "+XmlMessage);var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

ResultSocket=GlsWS.ws_ReadSocket("",XmlMessage);


Ti.API.info("**************  wscheckFlexdelivery ResultSocket ----->>>> "+ResultSocket);

var received=ResultSocket;

if(!(""===received||"ERRORE"==received))







{



var json_info=get_JsonInfo_Empty();
json_info.status=!0,
json_info.codice_autista=objGlsUtil.RiempiZeroSx(codice_autista,4),
json_info.data_richiesta=moment().format("DD/MM/YY"),

json_info.TipoRisposta=dett.ReadXMLTagValue(received,"TipoRisposta"),
json_info.Bloccante=dett.ReadXMLTagValue(received,"Bloccante"),
json_info.Risposta=dett.ReadXMLTagValue(received,"Risposta"),
json_info.CodiceAssegnato=dett.ReadXMLTagValue(received,"CodiceAssegnato"),

"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonInfo_Empty();json_info.status=!1,onFailureCallback(json_info)}

},


GlsCheckFlexDelivery.prototype.checkProgressStatus=function(codice_autista,barcode,onSuccessCallback,onFailureCallback){













var ip=Titanium.Platform.address;


if(Ti.API.info("######################## WIFI IP IN checkProgressStatus :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip)){
if("function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}
return;
}



var message=CreateCheckFlexDeliveryReqXml(barcode,codice_autista);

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
json_info.status=!0,
json_info.codice_autista=objGlsUtil.RiempiZeroSx(codice_autista,4),
json_info.data_richiesta=moment().format("DD/MM/YY"),

json_info.TipoRisposta=dett.ReadXMLTagValue(received,"TipoRisposta"),
json_info.Bloccante=dett.ReadXMLTagValue(received,"Bloccante"),
json_info.Risposta=dett.ReadXMLTagValue(received,"Risposta"),
json_info.CodiceAssegnato=dett.ReadXMLTagValue(received,"CodiceAssegnato"),

"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonInfo_Empty();json_info.status=!1,onFailureCallback(json_info)}

});

}catch(exception){




if(Ti.API.info("Error while calling progress to check: "+exception.message),"function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}

}

},



exports.createGlsCheckFlexDelivery=function(){
return new GlsCheckFlexDelivery;
};