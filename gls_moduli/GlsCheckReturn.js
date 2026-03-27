var











baseUrl,settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,network=require("/gls_moduli/network").createNetworkManager(),moment=require("libraries/moment/moment"),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsWSSocketBridge=require("/gls_moduli/GlsSocketBridgeWebService").createGlsSocketBridgeWebService(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),

sped_filename="sped_to_check.json",
spedchecked_filename="sped_checked.json",
multicollo_filename="multicollo_to_check.json",

call_socket_for_test=!0,

timeout=1e4;

function formatFloat(value,precision){

var tmp=parseFloat(value.toString().replace(",","."));

return tmp=tmp.toFixed(precision),parseFloat(tmp);
};

function missing(obj){
return obj===void 0||null===obj;
};

function padLeft(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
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

var ActivePath=function(){

return require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator;

};


function getSocketTestMessage(){var _StringfromCharCode=









String.fromCharCode,spedizione="WW123456789",socket_test_message="",sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");

return socket_test_message=_StringfromCharCode(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><MancDocRodReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+"WW123456789".toUpperCase()+"</Spedizione></MancDocRodReq>"+_StringfromCharCode(3),socket_test_message;
}

function CreateCheckFuoriTuttiReqXml(barcode,codice_autista,tipo,letti){var _StringfromCharCode2=







String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale"),Now=getDateTimeObject(),sOra=Now.hours+"-"+Now.minutes;return _StringfromCharCode2(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><CheckRientriReq><Tipo>"+tipo+"</Tipo><Data>"+moment().format("DD/MM/YY")+"</Data><CodiceAutista>"+objGlsUtil.RiempiZeroSx(codice_autista,4)+"</CodiceAutista><Barcode>"+barcode.toUpperCase()+"</Barcode><Ora>"+sOra+"</Ora><Letti>"+letti+"</Letti></CheckRientriReq>"+_StringfromCharCode2(3);
};

function get_JsonInfo_Empty(){

var json_info={
status:!1,
tipo:"",
codice_autista:"",
bloccante:"",
risposta:"",
comunicazione:"",
assegnati:"",
data:"",
ora:""};


return json_info;
}


var GlsCheckReturn=function(){var

path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),


dir=Ti.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH);
dir.exists()||
dir.createDirectory();


};


GlsCheckReturn.prototype.checkConnectivity=function(onSuccessCallback,onFailureCallback){
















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


GlsCheckReturn.prototype.clearAll=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null,

dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename),

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null,



dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename),

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
},




GlsCheckReturn.prototype.getMulticollo=function(codice_autista,base){

var json=[];


try{

codice_autista=codice_autista.toString().trim();var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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

GlsCheckReturn.prototype.updateMulticolloStatus=function(codice_autista,base,completed){var

json=[],

file_exists=!1;

codice_autista=codice_autista.toString().trim();

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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


var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(json)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo in update status: "+exception.message);
}

}

},

GlsCheckReturn.prototype.isMulticolloStatusCompleted=function(codice_autista,base){

var status=!1;

codice_autista=codice_autista.toString().trim();



for(var multicollo=this.getMulticollo(codice_autista,base),counter=0,ln=multicollo.length;counter<ln;counter++)
if(!0==multicollo[counter].completata){
status=!0;
break;
}


return status;
},

GlsCheckReturn.prototype.getAllMulticolloNotCompleted=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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

GlsCheckReturn.prototype.clearAllMulticolloNotCompleted=function(){

var json=[];

try{var


basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(multicollo)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message);

}

},

GlsCheckReturn.prototype.clearAllMulticolloCompleted=function(){

try{var
json=[],

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(multicollo)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message);

}

},

GlsCheckReturn.prototype.clearAllMulticolloCompletedAndAssigned=function(){

try{var
json=[],

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(multicollo)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message);

}

},

GlsCheckReturn.prototype.addMulticollo=function(codice_autista,barcode,base,completed,info){

var status=!0;

try{var

autista=codice_autista.toString().trim(),

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename),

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



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(json)),

fileToWrite=null;

}catch(exception){

Ti.API.info("Error while saving multicollo not completed info: "+exception.message),

status=!1;

}

return status;

},


GlsCheckReturn.prototype.getAllMulticollo=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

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

GlsCheckReturn.prototype.removeMulticollo=function(codice_autista,base){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length){



for(var new_json=[],counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista!=codice_autista&&json[counter].base!=base&&
new_json.push(json[counter]);






var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

fileToWrite.write(JSON.stringify(new_json)),

fileToWrite=null;

}

}catch(exception){

Ti.API.info("Error while removing sped info: "+exception.message);

}
},

GlsCheckReturn.prototype.removeAllMulticollo=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+multicollo_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
},







GlsCheckReturn.prototype.getBorderoFilename=function(codiceAutista,nomeAutista,dataBordero,oraBordero,totSpedizioni,totColli,totPeso,totCAssegni,totPAssegnati,totIncassi,nomeInChiaroMag){



var siglaSede=settingsManager.getValue("sSede");(

missing(totPeso)||""==totPeso)&&(
totPeso=0),(


missing(totCAssegni)||""==totCAssegni)&&(
totCAssegni=0),(


missing(totPAssegnati)||""==totPAssegnati)&&(
totPAssegnati=0),(


missing(totIncassi)||""==totIncassi)&&(
totIncassi=0),


totPeso=parseFloat(totPeso).toFixed(2),
totPeso=totPeso.replace(",",""),
totPeso=totPeso.replace(".",""),

totCAssegni=parseFloat(totCAssegni).toFixed(2),
totCAssegni=totCAssegni.replace(",",""),
totCAssegni=totCAssegni.replace(".",""),

totPAssegnati=parseFloat(totPAssegnati).toFixed(2),
totPAssegnati=totPAssegnati.replace(",",""),
totPAssegnati=totPAssegnati.replace(".",""),

totIncassi=parseFloat(totIncassi).toFixed(2),
totIncassi=totIncassi.replace(",",""),
totIncassi=totIncassi.replace(".","");

var filename="BM_"+siglaSede+"_"+padLeft("0000",codiceAutista)+"_"+nomeAutista.trim().replace(/ /g,"+")+"_"+dataBordero+"_"+oraBordero+"_"+totSpedizioni+
"_"+totColli+"_"+totPeso+"_"+totCAssegni+"_"+totPAssegnati+"_"+totIncassi+"_"+nomeInChiaroMag.trim().replace(/ /g,"+");

return filename;
},


























GlsCheckReturn.prototype.writeProgressFile=function(m_codiceAutista,nomeAutista,currentDate,currentTime,nomeInChiaroMag,borderoFilename){var _StringfromCharCode3=


























String.fromCharCode,status=!1;try{var sped_lette=this.getAllSpedCheckedForDriver(m_codiceAutista),m_siglaSede=settingsManager.getValue("sSede"),m_iTerminale=settingsManager.getValue("iTerminale"),pad="000";m_iTerminale=pad.substring(0,pad.length-m_iTerminale.length)+m_iTerminale;var m_MacAddress=settingsManager.getValue("strMacAddress"),m_dataBordero=currentDate,m_timeBordero=currentTime,m_NomeAutista=nomeAutista,m_FlagBordero="0",m_flagRientro="1";pad="0000",m_codiceAutista=pad.substring(0,pad.length-m_codiceAutista.length)+m_codiceAutista;var row_start=m_siglaSede+_StringfromCharCode3(172)+m_iTerminale+_StringfromCharCode3(172)+m_MacAddress+_StringfromCharCode3(172)+m_dataBordero+_StringfromCharCode3(172)+
m_timeBordero+_StringfromCharCode3(172)+m_codiceAutista+_StringfromCharCode3(172)+m_NomeAutista+_StringfromCharCode3(172)+nomeInChiaroMag+_StringfromCharCode3(172)+m_FlagBordero+_StringfromCharCode3(172)+m_flagRientro,



fListaConsegne=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),

ListaConsegne="BMAGA.txt",
fl=Ti.Filesystem.getFile(ActivePath()+glsGlobal.DATAPATH+ListaConsegne);
if(fl.exists())
try{
fl.deleteFile();
}catch(excp){
Ti.API.info("#### ERROR IN fl.deleteFile(); writeProgressFile "+excp.message);
}


fListaConsegne.DbTextCreate(glsGlobal.DATAPATH+ListaConsegne);
for(var counter=0,ln=sped_lette.length;counter<ln;counter++){var

sped=sped_lette[counter],

informazioni=sped_lette[counter].info.informazioni,

parts=informazioni.split("|"),

colli=parts[1],
pesoreale=parts[2],
pesovolume=parts[3],
cassegni=parts[4],
passegnati=parts[5],
incasso=parts[6],

m_sedeMittente=sped.barcode.substr(0,2),

m_nSped=sped.barcode,
m_destinatario="",
m_localita="",
m_colli=colli,
m_pesoreale=pesoreale,
m_pesovolume=pesovolume,
m_cA=cassegni,
m_pAss=passegnati,
m_tIncasso=incasso,

item=row_start+_StringfromCharCode3(172)+m_sedeMittente+_StringfromCharCode3(172)+m_nSped+_StringfromCharCode3(172)+m_destinatario+_StringfromCharCode3(172)+
m_localita+_StringfromCharCode3(172)+m_colli+_StringfromCharCode3(172)+m_pesoreale+_StringfromCharCode3(172)+m_pesovolume+_StringfromCharCode3(172)+
m_cA+_StringfromCharCode3(172)+m_pAss+_StringfromCharCode3(172)+m_tIncasso;

fListaConsegne.DbTextAppend(item);

}

fListaConsegne.DbTextClose(),



fl=Ti.Filesystem.getFile(ActivePath()+glsGlobal.DATAPATH+ListaConsegne),

fl.rename("X_"+borderoFilename),

fl=Ti.Filesystem.getFile(ActivePath()+glsGlobal.DATAPATH+"X_"+borderoFilename),

fl.exists()?(
status=!0,
Ti.API.info("#### OK IN writeProgressFile rientri file written in "+ActivePath()+glsGlobal.DATAPATH+"X_"+borderoFilename),
GlsGeneral.WriteLog("OK - CREAZIONE FILE RIENTRI "+borderoFilename)):(

status=!1,
Ti.API.info("#### KO IN writeProgressFile rientri file NOT written in "+ActivePath()+glsGlobal.DATAPATH+"X_"+borderoFilename),
GlsGeneral.WriteLog("KO - CREAZIONE FILE RIENTRI "+borderoFilename));


}catch(xc){
Ti.API.info("#### ERROR IN writeProgressFile rientri "+xc.message),
GlsGeneral.WriteLog("OK - ERRORE CREAZIONE FILE RIENTRI "+xc.message);
}

return status;
},





GlsCheckReturn.prototype.sendProgressFile=function(FtpAddress,utente,pwd,borderoFilename){var _StringfromCharCode4=
























String.fromCharCode,result=!1,strJSON="";try{var fsLocalfile=require("/gls_moduli/libTextDataBase").createlibTextDataBase();fsLocalfile.DbTextOpenOnly(glsGlobal.DATAPATH+borderoFilename);var strRead="",strArray=[],info_progress=[];if(strRead=fsLocalfile.DbTextFirst(),""===strRead)return fsLocalfile.DbTextCloseOnly(),Ti.API.info("@@@@ empty file, nothing to send  for "+borderoFilename),result=!0,result;for(;""!=strRead.trim();)strArray=strRead.split(_StringfromCharCode4(172)),

info_progress.push({
sd:strArray[0],
te:strArray[1],
mc:strArray[2],
db:strArray[3],
tb:strArray[4],
au:strArray[5],
nu:strArray[6],

mz:strArray[7],

fb:strArray[8],

fr:strArray[9],

sm:strArray[10],
ns:strArray[11],
de:strArray[12],
lo:strArray[13],
co:strArray[14],
pr:strArray[15],
pv:strArray[16],
ca:strArray[17],
pa:strArray[18],
it:strArray[19]}),



strRead=fsLocalfile.DbTextNext();


fsLocalfile.DbTextCloseOnly(),

strJSON=JSON.stringify(info_progress);var

dataToSend=Ti.Utils.base64encode(strJSON).toString(),

EmergenzaControllata="NO",
MacAddress=settingsManager.getValue("strMacAddress"),

baseUrlW=require("/gls_moduli/GlsBaseUrl").getBaseUrl(),

urlToCall=baseUrlW+"/GlsRestServiceImpl.svc/ws_FTPCopyBdFile",

androidws=require("ch.iconmedia.androidws"),
isProduction=Ti.App.Properties.getBool("is_production"),


sendData={
strMacAddress:MacAddress,
FtpAddress:FtpAddress,
utente:utente,
pwd:pwd,
Localfile:dataToSend,
RemoteFile:borderoFilename,
EmergencyControlled:EmergenzaControllata,
smartdriver:!1};return(

Ti.API.info("@@@ Trasmitting bordero file "+JSON.stringify(sendData)),


result=!1===isProduction?androidws.sendHttpPostRequest(urlToCall,JSON.stringify(sendData),timeout,timeout):

androidws.sendHttpsPostRequest(urlToCall,JSON.stringify(sendData),timeout,timeout,GlsGeneral.getPathCertWs()),


""!==result)&&(


result=JSON.parse(result),

""!==result&&


result.ws_FTPCopyBdFileResult);

}catch(excp){
result=!1,
Ti.API.info("@@@ EXCEPTION while trasmitting rientri file "+borderoFilename+" EXCEPTION "+excp.message);
}

return result;
},







GlsCheckReturn.prototype.getSpedCheckedInfoForDriver=function(codice_autista){var

totals={
totspedizioni:0,
totcolli:0,
totpeso:0,
totcassegni:0,
totpassegnati:0,
totincassi:0},


spedList=this.getAllSpedCheckedForDriver(codice_autista);

totals.totspedizioni=spedList.length;

for(var counter=0,ln=spedList.length;counter<ln;counter++){var

informazioni=spedList[counter].info.informazioni,

parts=informazioni.split("|"),

colli=""===parts[1].trim()?0:parseInt(parts[1],10),
pesoreale=""===parts[2].trim()?0:formatFloat(parts[2],2),
pesovolume=parts[3],
cassegni=""===parts[4].trim()?0:formatFloat(parts[4],2),
passegnati=""===parts[5].trim()?0:formatFloat(parts[5],2),
incasso=""===parts[6].trim()?0:formatFloat(parts[6],2);

totals.totcolli+=colli,
totals.totpeso+=pesoreale,
totals.totcassegni+=cassegni,
totals.totpassegnati+=passegnati,
totals.totincassi+=incasso;

}






return totals.totpeso=totals.totpeso.toFixed(2),totals.totcassegni=totals.totcassegni.toFixed(2),totals.totpassegnati=totals.totpassegnati.toFixed(2),totals.totincassi=totals.totincassi.toFixed(2),totals;
},


GlsCheckReturn.prototype.addSpedChecked=function(codice_autista,barcode,info,informazioni){
var status=!0;

try{

codice_autista=codice_autista.toString().trim();var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename),

json=[];

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;









for(var dataItem={codice_autista:codice_autista,barcode:barcode,informazioni:informazioni,info:info},found=!1,counter=0,ln=json.length;counter<ln;counter++){var

aut1=objGlsUtil.padding_left(json[counter].codice_autista,"0",4),
aut2=objGlsUtil.padding_left(codice_autista,"0",4);

if(aut1==aut2&&json[counter].barcode==barcode){
found=!0;
break;
}
}

if(!1==found){



var found_multicollo=!1;
if(""!=informazioni.trim())

for(var counterM=0,lnM=json.length;counterM<lnM;counterM++){var

aut1M=objGlsUtil.padding_left(json[counterM].codice_autista,"0",4),
aut2M=objGlsUtil.padding_left(codice_autista,"0",4);

if(aut1M==aut2M&&json[counterM].informazioni==informazioni){
found_multicollo=!0;
break;
}
}


if(!1==found_multicollo){

json.push(dataItem),
Ti.API.info("@@@@@ addSpedChecked "+JSON.stringify(dataItem));



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

fileToWrite.write(JSON.stringify(json)),

fileToWrite=null;

}else
Ti.API.info("@@@@@ MULTICOLLO ALREADY PRESENTE - NOT ADDING checked sped "+JSON.stringify(dataItem));


}else

Ti.API.info("@@@@@ ALREADY PRESENTE - NOT ADDING checked sped "+JSON.stringify(dataItem));





}catch(exception){

Ti.API.info("Error while saving sped info checked: "+exception.message),

status=!1;

}

return status;
},

GlsCheckReturn.prototype.isSpedChecked=function(codice_autista,barcode){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length)

for(var counter=0,
ln=json.length;counter<ln;counter++)

if(json[counter].codice_autista==codice_autista&&json[counter].barcode==barcode){
result=!0;
break;
}





}catch(exception){

Ti.API.info("Error while looking for sped info: "+exception.message);

}


return result;

},

GlsCheckReturn.prototype.removeSpedChecked=function(codice_autista,barcode){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length){



for(var new_json=[],counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista!=codice_autista&&json[counter].barcode!=barcode&&
new_json.push(json[counter]);






var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

fileToWrite.write(JSON.stringify(new_json)),

fileToWrite=null;

}

}catch(exception){

Ti.API.info("Error while removing sped info: "+exception.message);

}
},

GlsCheckReturn.prototype.removeSpedCheckedForDriver=function(codice_autista){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length){



for(var new_json=[],counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista!=codice_autista&&
new_json.push(json[counter]);






var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

fileToWrite.write(JSON.stringify(new_json)),

fileToWrite=null;

}

}catch(exception){

Ti.API.info("Error while removing sped info: "+exception.message);

}
},

GlsCheckReturn.prototype.getAllSpedCheckedForDriver=function(codice_autista){var

result=!1,
json=[],
new_json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length)

for(var counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista==codice_autista&&
new_json.push(json[counter]);






}catch(exception){

Ti.API.info("Error while retrieving sped info for driver: "+exception.message);

}

return new_json;
},


GlsCheckReturn.prototype.getAllSpedChecked=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading all sped checked: "+exception.message);

}

return json;
},


GlsCheckReturn.prototype.getAllSpedCheckedByDriver=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading sped checked: "+exception.message);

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


GlsCheckReturn.prototype.removeAllSpedChecked=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
},


GlsCheckReturn.prototype.getAllDriver=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+spedchecked_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading sped checked: "+exception.message);

}



for(var

drv,drivers=[],counter=0,ln=json.length;counter<ln;counter++)drv=json[counter].codice_autista,
-1===drivers.indexOf(drv,0)&&
drivers.push(drv);




return drivers;


},






GlsCheckReturn.prototype.addSpedToCheck=function(codice_autista,barcode){
var status=!0;

try{

codice_autista=codice_autista.toString().trim();var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename),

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



var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);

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

GlsCheckReturn.prototype.removeSpedToCheck=function(codice_autista,barcode){var

result=!1,
json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);







if(dataFile.exists()&&(json=JSON.parse(dataFile.read().text)),dataFile=null,0<json.length){



for(var new_json=[],counter=0,
ln=json.length;counter<ln;counter++)

json[counter].codice_autista!=codice_autista&&json[counter].barcode!=barcode&&
new_json.push(json[counter]);






var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);

fileToWrite.write(JSON.stringify(new_json)),

fileToWrite=null;

}

}catch(exception){

Ti.API.info("Error while removing sped info: "+exception.message);

}
},



GlsCheckReturn.prototype.getAllSpedToCheck=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text)),


dataFile=null;

}catch(exception){

Ti.API.info("Error while reading sped info for later check: "+exception.message);

}

return json;
},


GlsCheckReturn.prototype.getAllSpedToCheckByDriver=function(){

var json=[];

try{var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);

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

GlsCheckReturn.prototype.removeAllSpedToCheck=function(){var

basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.CHECKRIENTRI_DATAPATH+sped_filename);

dataFile.exists()&&
dataFile.deleteFile(),


dataFile=null;
};var







last_xmlDocument,last_xmlstring="";

GlsCheckReturn.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode5=
String.fromCharCode;return message.replace(_StringfromCharCode5(2),"").replace(_StringfromCharCode5(3),"").replace("GLS:","");
},

GlsCheckReturn.prototype.ReadXMLTagValue=function(xmlString,Tag){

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


GlsCheckReturn.prototype.wsCheckProgressStatusReturn=function(codice_autista,barcode,tipo,letti,onSuccessCallback,onFailureCallback){var

dett=this,
json_info=get_JsonInfo_Empty(),

XmlMessage=CreateCheckFuoriTuttiReqXml(barcode,codice_autista,tipo,letti);

Ti.API.info("**************  CreateCheckFuoriTuttiReqXml XmlMessage ----->>>> "+XmlMessage);var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

ResultSocket=GlsWS.ws_ReadSocket("",XmlMessage);

Ti.API.info("**************  wsCheckProgressStatusReturn ResultSocket ----->>>> "+ResultSocket);

var received=ResultSocket;return(

""==received?(
json_info.status=!1,void
onFailureCallback(json_info)):void(



json_info.status=!0,
json_info.tipo=tipo,
json_info.codice_autista=codice_autista,

json_info.bloccante=dett.ReadXMLTagValue(received,"Bloccante"),
json_info.risposta=dett.ReadXMLTagValue(received,"Risposta"),
json_info.comunicazione=dett.ReadXMLTagValue(received,"Comunicazione"),
json_info.informazioni=dett.ReadXMLTagValue(received,"Informazioni"),
json_info.assegnati=dett.ReadXMLTagValue(received,"Assegnati"),

onSuccessCallback(json_info)));


},


GlsCheckReturn.prototype.barcodeNotFound=function(json_info){

var result=!1;











return"ko"==json_info.risposta.trim().toLowerCase()&&(result=!0),result;
},


GlsCheckReturn.prototype.checkProgressStatusReturn=function(codice_autista,barcode,tipo,letti,onSuccessCallback,onFailureCallback){















var ip=Titanium.Platform.address;


if(Ti.API.info("######################## WIFI IP IN checkProgressStatusReturn :"+ip),!1===objGlsUtil.IsWiFiNetworkByIP(ip)){
if("function"==typeof onFailureCallback){
var json_info=get_JsonInfo_Empty();
json_info.status=!1,
onFailureCallback(json_info);
}
return;
}



var message=CreateCheckFuoriTuttiReqXml(barcode,codice_autista,tipo,letti);

Ti.API.info("**************  CreateCheckFuoriTuttiReqXml XmlMessage ----->>>> "+message);

try{var
dett=this,

socketIP=network.GetSocketIp(settingsManager.getValue("sMyServerIPAddress").toString());
Ti.API.info("######################## SOCKETIP IN checkProgressStatusReturn :"+socketIP),
baseUrl="http://"+socketIP+"/",
Ti.API.info("######################## checkProgressStatusReturn Url :"+baseUrl.toString()),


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
json_info.tipo=tipo,
json_info.codice_autista=codice_autista,

json_info.bloccante=dett.ReadXMLTagValue(received,"Bloccante"),
json_info.risposta=dett.ReadXMLTagValue(received,"Risposta"),
json_info.comunicazione=dett.ReadXMLTagValue(received,"Comunicazione"),
json_info.informazioni=dett.ReadXMLTagValue(received,"Informazioni"),
json_info.assegnati=dett.ReadXMLTagValue(received,"Assegnati"),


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



exports.createGlsCheckReturn=function(){
return new GlsCheckReturn;
};