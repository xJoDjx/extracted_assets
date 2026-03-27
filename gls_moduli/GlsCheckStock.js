var











baseUrl,settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,network=require("/gls_moduli/network").createNetworkManager(),moment=require("libraries/moment/moment"),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),

sped_filename="g_sped_to_check.json",
multicollo_filename="g_multicollo_to_check.json",


giacenze_progress_filename="_g_dati_sem.txt",

giacenze_lista_anomalie_filename="_g_sem_lista_anomalie.json",

call_socket_for_test=!0;

function missing(obj){
return obj===void 0||null===obj;
};

function getDateTimeObject(){var

currentTime=new Date,
hours=currentTime.getHours(),
minutes=currentTime.getMinutes(),
seconds=currentTime.getSeconds(),
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),
milliseconds=currentTime.getMilliseconds();

10>seconds&&(
seconds="0"+seconds),

10>minutes&&(
minutes="0"+minutes),

10>hours&&(
hours="0"+hours),


10>month&&(
month="0"+month),


10>day&&(
day="0"+day);


var dateTime={
year:year,
month:month,
day:day,
hours:hours,
minutes:minutes,
seconds:seconds,
milliseconds:milliseconds};


return dateTime;
};


function getSocketTestMessage(){var _StringfromCharCode=









String.fromCharCode,spedizione="WW123456789",socket_test_message="",sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");

return socket_test_message=_StringfromCharCode(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><MancDocRodReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+"WW123456789".toUpperCase()+"</Spedizione></MancDocRodReq>"+_StringfromCharCode(3),socket_test_message;
}


var GlsCheckStock=function(){var

path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),


dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH);
dir.exists()||
dir.createDirectory();


};


GlsCheckStock.prototype.wsCheckConnectivity=function(onSuccessCallback,onFailureCallback){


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



GlsCheckStock.prototype.checkConnectivity=function(onSuccessCallback,onFailureCallback){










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


GlsCheckStock.prototype.clearAll=function(){var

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




GlsCheckStock.prototype.getMulticollo=function(codice_autista,base){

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

GlsCheckStock.prototype.updateMulticolloStatus=function(codice_autista,base,completed){var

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

GlsCheckStock.prototype.isMulticolloStatusCompleted=function(codice_autista,base){

var status=!1;

codice_autista=codice_autista.toString().trim();



for(var multicollo=this.getMulticollo(codice_autista,base),counter=0,ln=multicollo.length;counter<ln;counter++)
if(!0==multicollo[counter].completata){
status=!0;
break;
}


return status;
},

GlsCheckStock.prototype.getAllMulticolloNotCompleted=function(){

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

GlsCheckStock.prototype.clearAllMulticolloNotCompleted=function(){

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

GlsCheckStock.prototype.clearAllMulticolloCompleted=function(){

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

GlsCheckStock.prototype.clearAllMulticolloCompletedAndAssigned=function(){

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

GlsCheckStock.prototype.addMulticollo=function(codice_autista,barcode,base,completed,info){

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


GlsCheckStock.prototype.getAllMulticollo=function(){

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

GlsCheckStock.prototype.removeMulticollo=function(codice_autista,base){var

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

GlsCheckStock.prototype.removeAllMulticollo=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+multicollo_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
};var






last_xmlDocument,last_xmlstring="";

GlsCheckStock.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode2=
String.fromCharCode;return message.replace(_StringfromCharCode2(2),"").replace(_StringfromCharCode2(3),"").replace("GLS:","");
},

GlsCheckStock.prototype.ReadXMLTagValue=function(xmlString,Tag){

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
};




function CreateCheckGiacenzeReqXml(codice_autista,tipo,barcode,flag_stampa,nome_file,n_righe){var _StringfromCharCode3=







String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale"),Now=getDateTimeObject(),sOra=Now.hours+"-"+Now.minutes;return _StringfromCharCode3(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><CheckGiacenzeReq><Tipo>"+tipo+"</Tipo><Data>"+moment().format("DD/MM/YY")+"</Data><IdTerminale>"+objGlsUtil.RiempiZeroSx(iTerminale,3)+"</IdTerminale><File_Nome>"+nome_file+"</File_Nome><NRighe>"+n_righe+"</NRighe><Barcode>"+barcode+"</Barcode><Ora>"+sOra+"</Ora><FlagStampa>"+flag_stampa+"</FlagStampa></CheckGiacenzeReq>"+_StringfromCharCode3(3);
}

function get_JsonGiacenze_Empty(){

var json_info={
status:!1,
codice_autista:"",
data_richiesta:"",
Bloccante:"",
AutistaAssegnato:"",
Comunicazione:"",
Risposta:[],
anomalie:"",
Errore:""};


return json_info;
}

GlsCheckStock.prototype.barcodeNotFound=function(json_info){

var result=!1;







return"ko"==json_info.Risposta.trim().toLowerCase()&&(result=!0),result;
},

GlsCheckStock.prototype.wsCheckGiacenzeProgressStatus=function(codice_autista,tipo,barcode,flag_stampa,nome_file,n_righe,onSuccessCallback,onFailureCallback){var

dett=this,
XmlMessage=CreateCheckGiacenzeReqXml(codice_autista,tipo,barcode,flag_stampa,nome_file,n_righe);

Ti.API.info("**************  wsCheckGiacenzeProgressStatus test XmlMessage ----->>>> "+XmlMessage);var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),


ResultSocket=GlsWS.ws_ReadSocket("",XmlMessage,18e4);


Ti.API.info("**************  wsCheckGiacenzeProgressStatus ResultSocket ----->>>> "+ResultSocket);

var received=ResultSocket;

if(!(""===received||"ERRORE"===received))







{


var json_info=get_JsonGiacenze_Empty();
json_info.status=!0,
json_info.codice_autista=objGlsUtil.RiempiZeroSx(codice_autista,4),
json_info.data_richiesta=moment().format("DD/MM/YY"),

json_info.Bloccante=dett.ReadXMLTagValue(received,"Bloccante"),
json_info.AutistaAssegnato=dett.ReadXMLTagValue(received,"AutistaAssegnato"),


json_info.AutistaAssegnato=""==json_info.AutistaAssegnato?"0000":

objGlsUtil.RiempiZeroSx(json_info.AutistaAssegnato,4),


json_info.Comunicazione=dett.ReadXMLTagValue(received,"Comunicazione"),
json_info.Errore=dett.ReadXMLTagValue(received,"Errore");


var risposta=dett.ReadXMLTagValue(received,"Risposta");

if("B"==tipo)
json_info.Risposta=risposta;else
{
json_info.Risposta=[];
var anomalie=[];

if(""!=risposta)



for(var

line,rows=risposta.split("$"),counter=0,ln=rows.length;counter<ln;counter++)

if(line=rows[counter],""!=line.trim()){

var columns=line.split("|");

anomalie.push({
sede:columns[0],
numerospedizione:columns[1],
destinatario:columns[2],
tipoerrore:columns[3]});

}



json_info.Risposta=anomalie;
}

"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonGiacenze_Empty();json_info.status=!1,onFailureCallback(json_info)}

},

GlsCheckStock.prototype.checkGiacenzeProgressStatus=function(codice_autista,tipo,barcode,flag_stampa,nome_file,n_righe,onSuccessCallback,onFailureCallback){













var ip=Titanium.Platform.address;


if(Ti.API.info("######################## WIFI IP IN checkGiacenzeProgressStatus :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip)){
if("function"==typeof onFailureCallback){
var json_info=get_JsonGiacenze_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}
return;
}



var message=CreateCheckGiacenzeReqXml(codice_autista,tipo,barcode,flag_stampa,nome_file,n_righe);

Ti.API.info("**************  checkGiacenzeProgressStatus test XmlMessage ----->>>> "+message);

try{var
dett=this,

socketIP=network.GetSocketIp(settingsManager.getValue("sMyServerIPAddress").toString());
Ti.API.info("######################## SOCKETIP IN checkGiacenzeProgressStatus :"+socketIP),
baseUrl="http://"+socketIP+"/",
Ti.API.info("######################## checkGiacenzeProgressStatus Url :"+baseUrl.toString()),


GlsWSSocketBridge.UseSocketBridge(baseUrl.toString(),socketIP,
settingsManager.getValue("sMySocketPort").toString(),message.toString(),settingsManager.getValue("sSede").toString(),
settingsManager.getValue("iTerminale").toString(),
function(result){

var received="";

if(!!missing(result))



















Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for  empty response ########################"),

received="";else if(!missing(result.status)&&"OK"===result.status)Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  OK ########################"),Ti.API.info("######################## result.response = "+result.response),received=result.response;else{var msg=missing(result.description)?" unknown error ":result.description;Ti.API.info("######################## GlsWSSocketBridge.UseSocketBridge  KO for "+msg+"########################"),received=""}


if(""!==received&&"ERRORE"!==received)







{

var json_info=get_JsonGiacenze_Empty();
json_info.status=!0,
json_info.codice_autista=objGlsUtil.RiempiZeroSx(codice_autista,4),
json_info.data_richiesta=moment().format("DD/MM/YY"),

json_info.Bloccante=dett.ReadXMLTagValue(received,"Bloccante"),
json_info.AutistaAssegnato=dett.ReadXMLTagValue(received,"AutistaAssegnato"),


json_info.AutistaAssegnato=""==json_info.AutistaAssegnato?"0000":

objGlsUtil.RiempiZeroSx(json_info.AutistaAssegnato,4),


json_info.Comunicazione=dett.ReadXMLTagValue(received,"Comunicazione"),
json_info.Errore=dett.ReadXMLTagValue(received,"Errore"),
json_info.Risposta=[];

var risposta=dett.ReadXMLTagValue(received,"Risposta");

if("B"==tipo)
json_info.Risposta=risposta;else
{
json_info.Risposta=[];
var anomalie=[];

if(""!=risposta)



for(var

line,rows=risposta.split("$"),counter=0,ln=rows.length;counter<ln;counter++)

if(line=rows[counter],""!=line.trim()){

var columns=line.split("|");

anomalie.push({
sede:columns[0],
numerospedizione:columns[1],
destinatario:columns[2],
tipoerrore:columns[3]});

}



json_info.Risposta=anomalie;
}


"function"==typeof onSuccessCallback&&
onSuccessCallback(json_info);


}else if("function"==typeof onFailureCallback){var json_info=get_JsonGiacenze_Empty();json_info.status=!1,onFailureCallback(json_info)}

},3e5,36e4);

}catch(exception){




if(Ti.API.info("Error while calling progress to check: "+exception.message),"function"==typeof onFailureCallback){
var json_info=get_JsonGiacenze_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}

}

},


GlsCheckStock.prototype.appendiRecordGiacenzeFile=function(sDataFile,sCodiceAutistaSelezionato,flag_stampa){

sCodiceAutistaSelezionato=sCodiceAutistaSelezionato.toString().trim();

var sem_filename=objGlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato,4)+giacenze_progress_filename;

Ti.API.info("@@@@@@@@ sem_filename "+sem_filename),

GlsGeneral.AppendiRecordGiacenze(sDataFile,sCodiceAutistaSelezionato,flag_stampa,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename);

},

GlsCheckStock.prototype.contaRecordGiacenzeFile=function(sCodiceAutistaSelezionato){

sCodiceAutistaSelezionato=sCodiceAutistaSelezionato.toString().trim();var

sem_filename=objGlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato,4)+giacenze_progress_filename,

count=0;

Ti.API.info("@@@@@@@@ sem_filename "+sem_filename);

try{
var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename),
count=fDati.DbTextRecordCount(),
fDati.DbTextClose();

}catch(excp){

}

return count;
},

GlsCheckStock.prototype.contaRecordLettureFile=function(){

var count=0;

try{

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
count=fDati.DbTextRecordCount(),
fDati.DbTextClose();

}catch(excp){

}

return count;
},

GlsCheckStock.prototype.removeGiacenzeFile=function(codice_autista){

codice_autista=codice_autista.toString().trim();var

sem_filename=objGlsUtil.RiempiZeroSx(codice_autista,4)+giacenze_progress_filename,

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;

},

GlsCheckStock.prototype.hasGiacenzeFileForAutista=function(codice_autista){
var result=!1;

codice_autista=codice_autista.toString().trim();var

sem_filename=objGlsUtil.RiempiZeroSx(codice_autista,4)+giacenze_progress_filename,

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename);







return dataFile.exists()&&(result=!0),dataFile=null,result;
},

GlsCheckStock.prototype.removeAllGiacenzeFiles=function(){








for(var


fileName,basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),dir=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH),fileList=dir.getDirectoryListing(),counter=0,ln=fileList.length;counter<ln;counter++)fileName=fileList[counter],

-1<fileName.indexOf(giacenze_progress_filename)&&
Titanium.Filesystem.getFile(basePath,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fileName).exists()&&Titanium.Filesystem.getFile(basePath,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fileName).isFile()&&

Titanium.Filesystem.getFile(basePath,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fileName).deleteFile();





},

GlsCheckStock.prototype.getAllGiacenzeFilesDriver=function(){










for(var


fileName,basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),dir=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH),fileList=dir.getDirectoryListing(),drivers=[],counter=0,ln=fileList.length;counter<ln;counter++)

if(fileName=fileList[counter],-1<fileName.indexOf(giacenze_progress_filename)){
var drv=fileName.replace(giacenze_progress_filename,"");
drivers.push(drv);
}




return drivers;

},

GlsCheckStock.prototype.getGiacenzeFileNameForProgress=function(){

var base_name=GlsGeneral.DownloadFileName();

return"_"+base_name;

},

GlsCheckStock.prototype.getLettureFileNameForProgress=function(){

var base_name=GlsGeneral.DownloadFileName();

return base_name;
},

GlsCheckStock.prototype.sendLettureTXFileToProgress=function(onSuccessCallback,onFailureCallback){

if(0==this.contaRecordLettureFile())





return void("function"==typeof onFailureCallback&&onSuccessCallback("NO_FILE"));var



sem_filename=glsGlobal.TABELLADATI,


remote_filename=this.getLettureFileNameForProgress();


if(!1===objGlsUtil.IsWiFiNetwork())





return void("function"==typeof onFailureCallback&&onFailureCallback("NO_WIFI"));


var server_ip="";


if(GlsGeneral.WriteLog("sPunto : "+settingsManager.getValue("sPunto")),""==settingsManager.getValue("sPunto"))












































!1===settingsManager.getValue("sFlagEmergenza")?
settingsManager.setValue("sMyServerIPAddress",network.MyServerIPAddress(settingsManager.getValue("globalIPAddress"))):

settingsManager.setValue("sMyServerIPAddress",settingsManager.getValue("EmergencyServerIPAddress")),


server_ip=network.GetRealIPServerAddress();else if(Ti.App.Properties.hasProperty("ip_sedepunto"))server_ip=Ti.App.Properties.getString("ip_sedepunto"),GlsGeneral.WriteLog("server_ip da property ip_sedepunto : "+server_ip);else{var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService(),sPunto=settingsManager.getValue("sPunto"),sede=sPunto.substr(0,2);if(GlsGeneral.WriteLog("sede da sPunto : "+sede),server_ip=wsCaller.ws_smartdriverbox_GetServerIp_sync(sede),GlsGeneral.WriteLog("server_ip da ws_smartdriverbox_GetServerIp_sync : "+server_ip),""!=server_ip){var ip=server_ip.split("|");server_ip=ip[0],GlsGeneral.WriteLog("server_ip senza porta da ws_smartdriverbox_GetServerIp_sync : "+server_ip),Ti.App.Properties.setString("ip_sedepunto",server_ip)}}


if(""==server_ip.trim())







return Ti.App.Properties.removeProperty("ip_sedepunto"),void("function"==typeof onFailureCallback&&onFailureCallback("NO_IP"));





if(!1==settingsManager.getValue("sFlagAccessoConSim")){var

ftpClient=require("ch.iconmedia.androidftp"),

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),

sourceFileList=[],
destDirectoryList=[],
destFileList=[],
dirs=[];

dirs.push(remote_filename),
destFileList.push(remote_filename),
sourceFileList.push(Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.DATAPATH+sem_filename).nativePath),
destDirectoryList.push(""),


Ti.API.info("@@@@@@@  SEM TX LETTURE destDirectoryList "+JSON.stringify(destDirectoryList)),
Ti.API.info("@@@@@@@  SEM TX LETTURE destFileList "+JSON.stringify(destFileList)),
Ti.API.info("@@@@@@@  SEM TX LETTURE sourceFileList "+JSON.stringify(sourceFileList)),

Ti.API.info("@@@@@@@  SEM TX LETTURE ServerIPAddress "+server_ip);var

transmitted=!1,
result=ftpClient.UploadFileListAsync(server_ip,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,21,1e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN INVIO FILE LETTURE"),

"function"==typeof onFailureCallback&&
onFailureCallback("NO_FTP");


},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN INVIO FILE LETTURE ");
},function(e){

if("-1"==e.status)
transmitted=!1;else



if(transmitted=!0,!missing(e.filename)&&"function"==typeof e.filename.split){var
parts=e.filename.split("/"),
fName=parts[parts.length-1];
Ti.API.info("------->>>>>>  CANCELLAZIONE IN SEM TX DI "+fName),

objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+fName),
settingsManager.setValue("lNumRecords",0),
GlsGeneral.DataIcon(!1);
}


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),

Ti.API.info("@@@@@@@  IN SEM onFileUploadCompleted callback - transmitted "+transmitted),

!0==transmitted?
"function"==typeof onSuccessCallback&&
onSuccessCallback(remote_filename):


"function"==typeof onFailureCallback&&
onFailureCallback("NO_SEND");


});

}else{



var send_ok=!1;
!0===objGlsFtp.FTPCopyFile(server_ip,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,glsGlobal.DATAPATH+sem_filename,remote_filename)&&(
Ti.API.info("@@@@@@@  IN SEM FTPCopyFile file tx trasmesso "+remote_filename),
send_ok=!0,
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+sem_filename),

settingsManager.setValue("lNumRecords",0),
GlsGeneral.DataIcon(!1)),


!0==send_ok&&
"function"==typeof onSuccessCallback&&
onSuccessCallback(remote_filename);



}

},

GlsCheckStock.prototype.sendLettureGiacenzeFileToProgress=function(onSuccessCallback,onFailureCallback){

if(0==this.contaRecordLettureFile())




return void("function"==typeof onFailureCallback&&onFailureCallback("NO_FILE"));var



sem_filename=glsGlobal.TABELLADATI,


remote_filename=this.getGiacenzeFileNameForProgress();


if(!1===objGlsUtil.IsWiFiNetwork())





return void("function"==typeof onFailureCallback&&onFailureCallback("NO_WIFI"));


var server_ip="";


if(GlsGeneral.WriteLog("sPunto : "+settingsManager.getValue("sPunto")),""==settingsManager.getValue("sPunto"))












































!1===settingsManager.getValue("sFlagEmergenza")?
settingsManager.setValue("sMyServerIPAddress",network.MyServerIPAddress(settingsManager.getValue("globalIPAddress"))):

settingsManager.setValue("sMyServerIPAddress",settingsManager.getValue("EmergencyServerIPAddress")),


server_ip=network.GetRealIPServerAddress();else if(Ti.App.Properties.hasProperty("ip_sedepunto"))server_ip=Ti.App.Properties.getString("ip_sedepunto"),GlsGeneral.WriteLog("server_ip da property ip_sedepunto : "+server_ip);else{var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService(),sPunto=settingsManager.getValue("sPunto"),sede=sPunto.substr(0,2);if(GlsGeneral.WriteLog("sede da sPunto : "+sede),server_ip=wsCaller.ws_smartdriverbox_GetServerIp_sync(sede),GlsGeneral.WriteLog("server_ip da ws_smartdriverbox_GetServerIp_sync : "+server_ip),""!=server_ip){var ip=server_ip.split("|");server_ip=ip[0],GlsGeneral.WriteLog("server_ip senza porta da ws_smartdriverbox_GetServerIp_sync : "+server_ip),Ti.App.Properties.setString("ip_sedepunto",server_ip)}}


if(""==server_ip.trim())







return Ti.App.Properties.removeProperty("ip_sedepunto"),void("function"==typeof onFailureCallback&&onFailureCallback("NO_IP"));





if(!1==settingsManager.getValue("sFlagAccessoConSim")){var

ftpClient=require("ch.iconmedia.androidftp"),

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),

sourceFileList=[],
destDirectoryList=[],
destFileList=[],
dirs=[];

dirs.push(remote_filename),
destFileList.push(remote_filename),
sourceFileList.push(Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.DATAPATH+sem_filename).nativePath),
destDirectoryList.push(""),


Ti.API.info("@@@@@@@  SEM LETTURE destDirectoryList "+JSON.stringify(destDirectoryList)),
Ti.API.info("@@@@@@@  SEM LETTURE destFileList "+JSON.stringify(destFileList)),
Ti.API.info("@@@@@@@  SEM LETTURE sourceFileList "+JSON.stringify(sourceFileList)),

Ti.API.info("@@@@@@@  SEM LETTURE ServerIPAddress "+server_ip);var

transmitted=!1,
result=ftpClient.UploadFileListAsync(server_ip,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,21,1e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN INVIO FILE LETTURE"),

"function"==typeof onFailureCallback&&
onFailureCallback("NO_FTP");


},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN INVIO FILE LETTURE ");
},function(e){


transmitted="-1"!=e.status,




Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),

Ti.API.info("@@@@@@@  IN SEM onFileUploadCompleted callback - transmitted "+transmitted),

!0==transmitted?
"function"==typeof onSuccessCallback&&
onSuccessCallback(remote_filename):


"function"==typeof onFailureCallback&&
onFailureCallback("NO_SEND");


});

}else{



var send_ok=!1;
!0===objGlsFtp.FTPCopyFile(server_ip,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,glsGlobal.DATAPATH+sem_filename,remote_filename)&&(
send_ok=!0),


!0==send_ok&&
"function"==typeof onSuccessCallback&&
onSuccessCallback(remote_filename);



}

},

GlsCheckStock.prototype.sendGiacenzeFileToProgress=function(codice_autista,onSuccessCallback,onFailureCallback){



if(codice_autista=codice_autista.toString().trim(),!1==this.hasGiacenzeFileForAutista(codice_autista))




return void("function"==typeof onFailureCallback&&onFailureCallback("NO_FILE"));var



sem_filename=objGlsUtil.RiempiZeroSx(codice_autista,4)+giacenze_progress_filename,


remote_filename=this.getGiacenzeFileNameForProgress();


if(!1===objGlsUtil.IsWiFiNetwork())





return void("function"==typeof onFailureCallback&&onFailureCallback("NO_WIFI"));


var server_ip="";


if(GlsGeneral.WriteLog("sPunto : "+settingsManager.getValue("sPunto")),""==settingsManager.getValue("sPunto"))












































!1===settingsManager.getValue("sFlagEmergenza")?
settingsManager.setValue("sMyServerIPAddress",network.MyServerIPAddress(settingsManager.getValue("globalIPAddress"))):

settingsManager.setValue("sMyServerIPAddress",settingsManager.getValue("EmergencyServerIPAddress")),


server_ip=network.GetRealIPServerAddress();else if(Ti.App.Properties.hasProperty("ip_sedepunto"))server_ip=Ti.App.Properties.getString("ip_sedepunto"),GlsGeneral.WriteLog("server_ip da property ip_sedepunto : "+server_ip);else{var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService(),sPunto=settingsManager.getValue("sPunto"),sede=sPunto.substr(0,2);if(GlsGeneral.WriteLog("sede da sPunto : "+sede),server_ip=wsCaller.ws_smartdriverbox_GetServerIp_sync(sede),GlsGeneral.WriteLog("server_ip da ws_smartdriverbox_GetServerIp_sync : "+server_ip),""!=server_ip){var ip=server_ip.split("|");server_ip=ip[0],GlsGeneral.WriteLog("server_ip senza porta da ws_smartdriverbox_GetServerIp_sync : "+server_ip),Ti.App.Properties.setString("ip_sedepunto",server_ip)}}


if(""==server_ip.trim())







return Ti.App.Properties.removeProperty("ip_sedepunto"),void("function"==typeof onFailureCallback&&onFailureCallback("NO_IP"));





if(!1==settingsManager.getValue("sFlagAccessoConSim")){var

ftpClient=require("ch.iconmedia.androidftp"),

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),

sourceFileList=[],
destDirectoryList=[],
destFileList=[],
dirs=[];

dirs.push(remote_filename),
destFileList.push(remote_filename),
sourceFileList.push(Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename).nativePath),
destDirectoryList.push(""),


Ti.API.info("@@@@@@@  SEM destDirectoryList "+JSON.stringify(destDirectoryList)),
Ti.API.info("@@@@@@@  SEM destFileList "+JSON.stringify(destFileList)),
Ti.API.info("@@@@@@@  SEM sourceFileList "+JSON.stringify(sourceFileList)),

Ti.API.info("@@@@@@@  SEM ServerIPAddress "+server_ip);var

transmitted=!1,
result=ftpClient.UploadFileListAsync(server_ip,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,21,1e4,sourceFileList,destDirectoryList,destFileList,function(e){

Ti.API.info("------->>>>>> ERRORE DI CONNESSIONE IN INVIO FILE GIACENZE per autista "+codice_autista),

"function"==typeof onFailureCallback&&
onFailureCallback("NO_FTP");


},function(e){

Ti.API.info("------->>>>>>  CONNESSIONE ESEGUITA CON SUCCESSO IN INVIO FILE GIACENZE per autista "+codice_autista);
},function(e){

if("-1"==e.status)
transmitted=!1;else



if(transmitted=!0,!missing(e.filename)&&"function"==typeof e.filename.split){var
parts=e.filename.split("/"),
fName=parts[parts.length-1];
Ti.API.info("------->>>>>>  CANCELLAZIONE IN SEM DI "+fName),

objlibFileSystem.DeleteFile(glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fName);
}


Ti.API.info("------->>>>>>  Upload eseguito con stato "+e.status+" di "+e.filename+" "+(parseInt(e.fileProgress,10)+1)+" / "+e.fileNumber);

},function(e){

Ti.API.info("------->>>>>>  UPLOAD COMPLETATO "+e.fileNumber+" / "+e.fileNumber),

Ti.API.info("@@@@@@@  IN SEM onFileUploadCompleted callback - transmitted "+transmitted),

!0==transmitted?
"function"==typeof onSuccessCallback&&
onSuccessCallback(remote_filename):


"function"==typeof onFailureCallback&&
onFailureCallback("NO_SEND");


});

}else{



var send_ok=!1;
!0===objGlsFtp.FTPCopyFile(server_ip,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename,remote_filename)&&(
send_ok=!0,
objlibFileSystem.DeleteFile(glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename)),



!0==send_ok&&
"function"==typeof onSuccessCallback&&
onSuccessCallback(remote_filename);



}

},


GlsCheckStock.prototype.saveListaAnomalie=function(codice_autista,lista_anomalie){
codice_autista=codice_autista.toString().trim();var

sem_filename=objGlsUtil.RiempiZeroSx(codice_autista,4)+giacenze_lista_anomalie_filename,

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename),

json=JSON.stringify(lista_anomalie);
dataFile.write(json,!1),

dataFile=null;


},

GlsCheckStock.prototype.getListaAnomalie=function(codice_autista){
codice_autista=codice_autista.toString().trim();var
sem_filename=objGlsUtil.RiempiZeroSx(codice_autista,4)+giacenze_lista_anomalie_filename,

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename),
json=[];






return dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,json;

},

GlsCheckStock.prototype.removeListaAnomalie=function(codice_autista){
codice_autista=codice_autista.toString().trim();var
sem_filename=objGlsUtil.RiempiZeroSx(codice_autista,4)+giacenze_lista_anomalie_filename,

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH+sem_filename),
json=[];







return dataFile.exists()&&dataFile.deleteFile(),dataFile=null,json;
},

GlsCheckStock.prototype.removeAllListaAnomalie=function(){








for(var


fileName,basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),dir=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKASSEGNAZIONI_DATAPATH),fileList=dir.getDirectoryListing(),counter=0,ln=fileList.length;counter<ln;counter++)fileName=fileList[counter],

-1<fileName.indexOf(giacenze_lista_anomalie_filename)&&
Titanium.Filesystem.getFile(basePath,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fileName).exists()&&Titanium.Filesystem.getFile(basePath,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fileName).isFile()&&

Titanium.Filesystem.getFile(basePath,glsGlobal.CHECKASSEGNAZIONI_DATAPATH+fileName).deleteFile();





},







exports.createGlsCheckStock=function(){
return new GlsCheckStock;
};