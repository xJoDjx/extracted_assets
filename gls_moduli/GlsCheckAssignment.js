var









baseUrl,settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,network=require("/gls_moduli/network").createNetworkManager(),moment=require("libraries/moment/moment"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService(),

sped_filename="sped_to_check.json",
multicollo_filename="multicollo_to_check.json",

call_socket_for_test=!0;

function missing(obj){
return obj===void 0||null===obj;
};


function getSocketTestMessage(){var _StringfromCharCode=









String.fromCharCode,spedizione="WW123456789",socket_test_message="",sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");

return socket_test_message=_StringfromCharCode(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><MancDocRodReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+"WW123456789".toUpperCase()+"</Spedizione></MancDocRodReq>"+_StringfromCharCode(3),socket_test_message;
}

function CreateCheckFuoriTuttiReqXml(barcode,codice_autista){var _StringfromCharCode2=




String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode2(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><CheckFuoriTuttiReq><Data>"+moment().format("DD/MM/YY")+"</Data><CodiceAutista>"+objGlsUtil.RiempiZeroSx(codice_autista,4)+"</CodiceAutista><Barcode>"+barcode.toUpperCase()+"</Barcode></CheckFuoriTuttiReq>"+_StringfromCharCode2(3);
};

function get_JsonInfo_Empty(){

var json_info={
status:!1,
codice_autista:"",
data_richiesta:"",
Eccedenza:"",
MancDocRod:"",
DataPreGdo:"",
Sprinter:"",
Scondizionato:"",
ColliLetti:"",
ColliTotali:"",
CodiceAutistaSped:"",
NumSpedizione:"",
Destinatario:"",
LocalitaDestinatario:"",
Foto:"",
FlexDelivery:"",
Risposta:"",



FlagShop:"",
PartnerIDsShop:"",
ParcelShopID:"",
Peso:"",
Lung:"",
Alt:"",
Prof:"",
Pv:"",
Contrassegno:"",
Plus:"",
Assicurazioni:""};



return json_info;
}


var GlsCheckAssignment=function(){var

path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),


dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH);
dir.exists()||
dir.createDirectory();


};


GlsCheckAssignment.prototype.wsCheckConnectivity=function(onSuccessCallback,onFailureCallback){


var XmlMessage=getSocketTestMessage();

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



GlsCheckAssignment.prototype.checkConnectivity=function(onSuccessCallback,onFailureCallback){














var status=!0;


if(Ti.App.Properties.hasProperty("SmartdriverBox"))


Ti.API.info("######################## SMARTDRIVERBOX -  Skip control on sFlagAccessoConSim ");else



if(!0==settingsManager.getValue("sFlagAccessoConSim"))




return void("function"==typeof onFailureCallback&&onFailureCallback());



var ip=Titanium.Platform.address;



if(Ti.API.info("######################## WIFI IP IN GlsCheckAssignment :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip))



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




},


GlsCheckAssignment.prototype.clearAll=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null,

dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename),

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
},




GlsCheckAssignment.prototype.getMulticollo=function(codice_autista,base){

var json=[];


try{

codice_autista=codice_autista.toString().trim();var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}



for(var multicollo=[],counter=0,ln=json.length;counter<ln;counter++){var

aut1=objGlsUtil.padding_left(json[counter].codice_autista.toString().trim(),"0",4),
aut2=objGlsUtil.padding_left(codice_autista,"0",4);

aut1==aut2&&json[counter].base.toString().toLowerCase()==base.toString().toLowerCase()&&
multicollo.push(json[counter]);

}

return multicollo;
},

GlsCheckAssignment.prototype.updateMulticolloStatus=function(codice_autista,base,completed){var

json=[],

file_exists=!1;

codice_autista=codice_autista.toString().trim();

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
file_exists=!0,
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}

if(file_exists){

for(var counter=0,ln=json.length;counter<ln;counter++)
json[counter].codice_autista==codice_autista&&json[counter].base.toString().toLowerCase()==base.toString().toLowerCase()&&(
json[counter].completata=completed);



try{


var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(json)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo in update status: "+exception.message);
}

}

},

GlsCheckAssignment.prototype.isMulticolloStatusCompleted=function(codice_autista,base){

var status=!1;

codice_autista=codice_autista.toString().trim();



for(var multicollo=this.getMulticollo(codice_autista,base),counter=0,ln=multicollo.length;counter<ln;counter++)
if(!0==multicollo[counter].completata){
status=!0;
break;
}


return status;
},

GlsCheckAssignment.prototype.getAllMulticolloNotCompleted=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}



for(var multicollo=[],counter=0,ln=json.length;counter<ln;counter++)
!1==json[counter].completata&&
multicollo.push(json[counter]);




return multicollo;
},

GlsCheckAssignment.prototype.clearAllMulticolloNotCompleted=function(){

var json=[];

try{var


basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;
}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}



for(var multicollo=[],counter=0,ln=json.length;counter<ln;counter++)
!0==json[counter].completata&&
multicollo.push(json[counter]);



try{



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(multicollo)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message);

}

},

GlsCheckAssignment.prototype.clearAllMulticolloCompleted=function(){

try{var
json=[],

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;
}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}



for(var multicollo=[],counter=0,ln=json.length;counter<ln;counter++)
!1==json[counter].completata&&
multicollo.push(json[counter]);



try{



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(multicollo)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message);

}

},

GlsCheckAssignment.prototype.clearAllMulticolloCompletedAndAssigned=function(){

try{var
json=[],

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;
}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}



for(var multicollo=[],counter=0,lnA=json.length;counter<lnA;counter++)
if(!1==json[counter].completata)
multicollo.push(json[counter]);else
{var


compl=this.getMulticollo(json[counter].codice_autista,json[counter].base),
ln=compl.length;
if(0<ln){

var totColli=compl[0].fullinfo.ColliTotali;

ln.toString()!=totColli&&
multicollo.push(json[counter]);


}else
multicollo.push(json[counter]);

}


try{



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(multicollo)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message);

}

},

GlsCheckAssignment.prototype.addMulticollo=function(codice_autista,barcode,base,completed,info){

var status=!0;

try{var

autista=codice_autista.toString().trim(),

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename),

json=[];

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

var dataItem={
codice_autista:autista,
base:base,
barcode:barcode,
fullinfo:info,
completata:completed};


json.push(dataItem);



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(json)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message),

status=!1;

}

return status;

},


GlsCheckAssignment.prototype.getAllMulticollo=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading multicollo info: "+exception.message);

}




for(var

drv,info_by_driver=[],drivers=[],counter=0,ln=json.length;counter<ln;counter++)drv=json[counter].codice_autista,
-1===drivers.indexOf(drv,0)&&
drivers.push(drv);



for(var k=0,
lnd=drivers.length;k<lnd;k++){




for(var drv=drivers[k],drv_info=[],h=0,
lnh=json.length;h<lnh;h++)
json[h].codice_autista===drv&&
drv_info.push(json[h]);



info_by_driver.push({
codice_autista:drv,
data:drv_info});


}

return info_by_driver;

},

GlsCheckAssignment.prototype.removeMulticollo=function(codice_autista,base){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length){



for(var new_json=[],counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista!=codice_autista&&json[counter].base!=base&&
new_json.push(json[counter]);






var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(new_json)),

fileToWrite=null;

}

}catch(exception){

Ti.API.info("Error while removing sped info: "+exception.message);

}
},

GlsCheckAssignment.prototype.removeAllMulticollo=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
},







GlsCheckAssignment.prototype.addSpedToCheck=function(codice_autista,barcode){
var status=!0;

try{

codice_autista=codice_autista.toString().trim();var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename),

json=[];

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;







for(var dataItem={codice_autista:codice_autista,barcode:barcode},found=!1,counter=0,ln=json.length;counter<ln;counter++){var

aut1=objGlsUtil.padding_left(json[counter].codice_autista,"0",4),
aut2=objGlsUtil.padding_left(codice_autista,"0",4);

if(aut1==aut2&&json[counter].barcode==barcode){
found=!0;
break;
}
}

if(!1==found){
json.push(dataItem),
Ti.API.info("@@@@@ addSpedToCheck "+JSON.stringify(dataItem));



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);

fileToWrite.write(JSON.stringify(json)),

fileToWrite=null;

}else

Ti.API.info("@@@@@ ALREADY PRESENTE - NOT ADDING sped "+JSON.stringify(dataItem));





}catch(exception){

Ti.API.info("Error while saving sped info for later check: "+exception.message),

status=!1;

}

return status;
},

GlsCheckAssignment.prototype.removeSpedToCheck=function(codice_autista,barcode){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length){



for(var new_json=[],counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista!=codice_autista&&json[counter].barcode!=barcode&&
new_json.push(json[counter]);






var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);

fileToWrite.write(JSON.stringify(new_json)),

fileToWrite=null;

}

}catch(exception){

Ti.API.info("Error while removing sped info: "+exception.message);

}
},



GlsCheckAssignment.prototype.getAllSpedToCheck=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading sped info for later check: "+exception.message);

}

return json;
},


GlsCheckAssignment.prototype.getAllSpedToCheckByDriver=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading sped info for later check: "+exception.message);

}




for(var

drv,info_by_driver=[],drivers=[],counter=0,ln=json.length;counter<ln;counter++)drv=json[counter].codice_autista,
-1===drivers.indexOf(drv,0)&&
drivers.push(drv);



for(var k=0,
lnd=drivers.length;k<lnd;k++){




for(var drv=drivers[k],drv_info=[],h=0,
lnh=json.length;h<lnh;h++)
json[h].codice_autista===drv&&
drv_info.push(json[h]);



info_by_driver.push({
codice_autista:drv,
data:drv_info});


}

return info_by_driver;

},

GlsCheckAssignment.prototype.removeAllSpedToCheck=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sped_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
};var







last_xmlDocument,last_xmlstring="";

GlsCheckAssignment.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode3=
String.fromCharCode;return message.replace(_StringfromCharCode3(2),"").replace(_StringfromCharCode3(3),"").replace("GLS:","");
},

GlsCheckAssignment.prototype.ReadXMLTagValue=function(xmlString,Tag){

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



GlsCheckAssignment.prototype.wscheckProgressStatus=function(codice_autista,barcode,onSuccessCallback,onFailureCallback){var

dett=this,
XmlMessage=CreateCheckFuoriTuttiReqXml(barcode,codice_autista);

Ti.API.info("**************  wscheckProgressStatus test XmlMessage ----->>>> "+XmlMessage);var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

ResultSocket=GlsWS.ws_ReadSocket("",XmlMessage);


Ti.API.info("**************  wscheckProgressStatus ResultSocket ----->>>> "+ResultSocket);

var received=ResultSocket;

if(!(""===received))







{



var json_info=get_JsonInfo_Empty();
json_info.status=!0,
json_info.codice_autista=objGlsUtil.RiempiZeroSx(codice_autista,4),
json_info.data_richiesta=moment().format("DD/MM/YY"),

json_info.Eccedenza=dett.ReadXMLTagValue(received,"Eccedenza"),
json_info.MancDocRod=dett.ReadXMLTagValue(received,"MancDocRoc"),
json_info.DataPreGdo=dett.ReadXMLTagValue(received,"DataPreGdo"),
json_info.Sprinter=dett.ReadXMLTagValue(received,"Sprinter"),
json_info.Scondizionato=dett.ReadXMLTagValue(received,"Scondizionato"),
json_info.ColliLetti=dett.ReadXMLTagValue(received,"ColliLetti"),
json_info.ColliTotali=dett.ReadXMLTagValue(received,"ColliTotali"),
json_info.CodiceAutistaSped=dett.ReadXMLTagValue(received,"CodiceAutistaSped"),

json_info.NumSpedizione=dett.ReadXMLTagValue(received,"NumSpedizione"),
json_info.Destinatario=dett.ReadXMLTagValue(received,"Destinatario"),
json_info.LocalitaDestinatario=dett.ReadXMLTagValue(received,"LocalitaDestinatario"),
json_info.Foto=dett.ReadXMLTagValue(received,"Foto"),

json_info.FlexDelivery=dett.ReadXMLTagValue(received,"FlexDelivery"),


json_info.Risposta=dett.ReadXMLTagValue(received,"Risposta"),



json_info.FlagShop=dett.ReadXMLTagValue(received,"FlagShop"),
json_info.PartnerIDsShop=dett.ReadXMLTagValue(received,"PartnerIDsShop"),
json_info.ParcelShopID=dett.ReadXMLTagValue(received,"ParcelShopID"),
json_info.Peso=dett.ReadXMLTagValue(received,"Peso"),
json_info.Lung=dett.ReadXMLTagValue(received,"Lung"),
json_info.Alt=dett.ReadXMLTagValue(received,"Alt"),
json_info.Prof=dett.ReadXMLTagValue(received,"Prof"),
json_info.Pv=dett.ReadXMLTagValue(received,"Pv"),
json_info.Contrassegno=dett.ReadXMLTagValue(received,"Contrassegno"),
json_info.Plus=dett.ReadXMLTagValue(received,"Plus"),
json_info.Assicurazioni=dett.ReadXMLTagValue(received,"Assicurazioni"),

"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonInfo_Empty();json_info.status=!1,onFailureCallback(json_info)}

},



GlsCheckAssignment.prototype.checkProgressStatus=function(codice_autista,barcode,onSuccessCallback,onFailureCallback){














var ip=Titanium.Platform.address;


if(Ti.API.info("######################## WIFI IP IN checkProgressStatus :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip)){
if("function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}
return;
}



var message=CreateCheckFuoriTuttiReqXml(barcode,codice_autista);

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

json_info.Eccedenza=dett.ReadXMLTagValue(received,"Eccedenza"),
json_info.MancDocRod=dett.ReadXMLTagValue(received,"MancDocRoc"),
json_info.DataPreGdo=dett.ReadXMLTagValue(received,"DataPreGdo"),
json_info.Sprinter=dett.ReadXMLTagValue(received,"Sprinter"),
json_info.Scondizionato=dett.ReadXMLTagValue(received,"Scondizionato"),
json_info.ColliLetti=dett.ReadXMLTagValue(received,"ColliLetti"),
json_info.ColliTotali=dett.ReadXMLTagValue(received,"ColliTotali"),
json_info.CodiceAutistaSped=dett.ReadXMLTagValue(received,"CodiceAutistaSped"),

json_info.NumSpedizione=dett.ReadXMLTagValue(received,"NumSpedizione"),
json_info.Destinatario=dett.ReadXMLTagValue(received,"Destinatario"),
json_info.LocalitaDestinatario=dett.ReadXMLTagValue(received,"LocalitaDestinatario"),
json_info.Foto=dett.ReadXMLTagValue(received,"Foto"),

json_info.FlexDelivery=dett.ReadXMLTagValue(received,"FlexDelivery"),


json_info.Risposta=dett.ReadXMLTagValue(received,"Risposta"),


json_info.FlagShop=dett.ReadXMLTagValue(received,"FlagShop"),
json_info.PartnerIDsShop=dett.ReadXMLTagValue(received,"PartnerIDsShop"),
json_info.ParcelShopID=dett.ReadXMLTagValue(received,"ParcelShopID"),
json_info.Peso=dett.ReadXMLTagValue(received,"Peso"),
json_info.Lung=dett.ReadXMLTagValue(received,"Lung"),
json_info.Alt=dett.ReadXMLTagValue(received,"Alt"),
json_info.Prof=dett.ReadXMLTagValue(received,"Prof"),
json_info.Pv=dett.ReadXMLTagValue(received,"Pv"),
json_info.Contrassegno=dett.ReadXMLTagValue(received,"Contrassegno"),
json_info.Plus=dett.ReadXMLTagValue(received,"Plus"),
json_info.Assicurazioni=dett.ReadXMLTagValue(received,"Assicurazioni"),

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


GlsCheckAssignment.prototype.isReclamoTop=function(json_info){return!

missing(json_info)&&!



missing(json_info.Eccedenza)&&!(



"R"!==json_info.Eccedenza.toString().toUpperCase());





},

GlsCheckAssignment.prototype.getMessaggioReclamoTop=function(json_info){

if(missing(json_info))
return"";


if(missing(json_info.Risposta))
return"";


var parts=json_info.Risposta.split("|");return(

1<parts.length?
parts[1]:

"");


},











GlsCheckAssignment.prototype.isShop=function(json_info){return!

missing(json_info)&&!



missing(json_info.FlagShop)&&!(



"S"!==json_info.FlagShop.toString().toUpperCase());





},

GlsCheckAssignment.prototype.getPartnerIDsShop=function(json_info){return!

missing(json_info)&&(



missing(json_info.PartnerIDsShop)?
"":


json_info.PartnerIDsShop.toString().trim());
},

GlsCheckAssignment.prototype.getParcelShopID=function(json_info){return!

missing(json_info)&&(



missing(json_info.ParcelShopID)?
"":


json_info.ParcelShopID.toString().trim());
},

GlsCheckAssignment.prototype.getColliLetti=function(json_info){return!

missing(json_info)&&(



missing(json_info.ColliLetti)?
"1":


""==json_info.ColliLetti.toString().trim()?
"1":


json_info.ColliLetti.toString().trim());
},

GlsCheckAssignment.prototype.getPeso=function(json_info){return!

missing(json_info)&&(



missing(json_info.Peso)?
"0":


""==json_info.Peso.toString().trim()?
"0":


json_info.Peso.toString().trim());
},

GlsCheckAssignment.prototype.getLung=function(json_info){return!

missing(json_info)&&(



missing(json_info.Lung)?
"0":


""==json_info.Lung.toString().trim()?
"0":


json_info.Lung.toString().trim());
},

GlsCheckAssignment.prototype.getAlt=function(json_info){return!

missing(json_info)&&(



missing(json_info.Alt)?
"0":


""==json_info.Alt.toString().trim()?
"0":


json_info.Alt.toString().trim());
},

GlsCheckAssignment.prototype.getProf=function(json_info){return!

missing(json_info)&&(



missing(json_info.Prof)?
"0":


""==json_info.Prof.toString().trim()?
"0":


json_info.Prof.toString().trim());
},

GlsCheckAssignment.prototype.getPv=function(json_info){return!

missing(json_info)&&(



missing(json_info.Pv)?
"0":


""==json_info.Pv.toString().trim()?
"0":


json_info.Pv.toString().trim());
},

GlsCheckAssignment.prototype.isContrassegno=function(json_info){return!

missing(json_info)&&!



missing(json_info.Contrassegno)&&!(



"S"!==json_info.Contrassegno.toString().toUpperCase()&&"Y"!==json_info.Contrassegno.toString().toUpperCase());





},

GlsCheckAssignment.prototype.isPlus=function(json_info){return!

missing(json_info)&&!



missing(json_info.Plus)&&!(



"S"!==json_info.Plus.toString().toUpperCase()&&"Y"!==json_info.Plus.toString().toUpperCase());





},

GlsCheckAssignment.prototype.getAssicurazioni=function(json_info){return!

missing(json_info)&&(



missing(json_info.Assicurazioni)?
"":


json_info.Assicurazioni.toString().trim());
},

GlsCheckAssignment.prototype.getAssicurazioniAsArray=function(json_info){
var empty_list=[];

if(missing(json_info))
return empty_list;


if(missing(json_info.Assicurazioni))
return empty_list;


if(""==json_info.Assicurazioni.trim())
return empty_list;


var assicurazioni_list=json_info.Assicurazioni.split(",");

return assicurazioni_list;

},





GlsCheckAssignment.prototype.isFlexDelivery=function(json_info){return!

missing(json_info)&&!



missing(json_info.FlexDelivery)&&!(



"S"!==json_info.FlexDelivery.toString().toUpperCase());





},


GlsCheckAssignment.prototype.isEccedenzaFoto=function(json_info){return!

missing(json_info)&&!



missing(json_info.Foto)&&!(



"S"!==json_info.Foto.toString().toUpperCase());





},

GlsCheckAssignment.prototype.isEccedenza=function(json_info){return!

missing(json_info)&&!



missing(json_info.Eccedenza)&&!(



"S"!==json_info.Eccedenza.toString().toUpperCase());





},

GlsCheckAssignment.prototype.isRodMissing=function(json_info){return!

missing(json_info)&&!



missing(json_info.MancDocRod)&&!(



"S"!==json_info.MancDocRod.toString().toUpperCase());




},

GlsCheckAssignment.prototype.isGDOOk=function(json_info){

if(missing(json_info))
return!0;


if(missing(json_info.DataPreGdo)||""==json_info.DataPreGdo)
return!0;



var d=moment(json_info.DataPreGdo,"DD/MM/YY");



if(null==d||!d.isValid())

return!1;


var now=moment();return!!(

d.isBefore(now)||d.isSame(now));








},

GlsCheckAssignment.prototype.isScondizionato=function(json_info){return!

missing(json_info)&&!



missing(json_info.Scondizionato)&&!(



"S"!==json_info.Scondizionato.toString().toUpperCase());





},

GlsCheckAssignment.prototype.isAlreadyAssignedToDriver=function(json_info){return!

missing(json_info)&&!



missing(json_info.CodiceAutistaSped)&&



""!==json_info.CodiceAutistaSped&&"0"!==json_info.CodiceAutistaSped.toString()&&



json_info.codice_autista.toString()!=json_info.CodiceAutistaSped.toString();





},

GlsCheckAssignment.prototype.isMulticollo=function(json_info){return!

missing(json_info)&&!



missing(json_info.ColliTotali)&&!!(



missing(json_info.ColliTotali)||0!=json_info.ColliTotali&&1!=json_info.ColliTotali);





},

GlsCheckAssignment.prototype.isMulticolloCompleted=function(json_info){return!!

missing(json_info)||!!(



missing(json_info.ColliLetti)||missing(json_info.ColliTotali))||!(



missing(json_info.ColliTotali)||1!=json_info.ColliTotali)||!!(



missing(json_info.ColliTotali)||missing(json_info.ColliLetti)||json_info.ColliTotali==json_info.ColliLetti);





},

GlsCheckAssignment.prototype.getSprinterToNotify=function(json_info){

var empty_list=[];

if(missing(json_info))
return empty_list;


if(missing(json_info.Sprinter))
return empty_list;


if(""==json_info.Sprinter.trim())
return empty_list;


var sprinter_list=json_info.Sprinter.split(",");

return sprinter_list;


},


exports.createGlsCheckAssignment=function(){
return new GlsCheckAssignment;
};