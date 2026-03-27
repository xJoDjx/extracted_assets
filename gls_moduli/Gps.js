var

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

function missing(obj){
return obj===void 0||null===obj;
};

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};

function sleep(milliseconds){

for(var start=new Date().getTime(),i=0;1e7>i&&!(
new Date().getTime()-start>milliseconds);i++);



}

function getDateTimeObject(){

var currentTime=new Date;

if(Ti.App.Properties.hasProperty("byod")){var

currentTimeInMS=new Date().getTime(),
difference=Ti.App.Properties.getInt("byod_time_offset_ms",0);

currentTime=new Date(currentTimeInMS+difference);

}else
currentTime=new Date;var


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
};var

gpsManager=function(){

},

FILEGPS=glsGlobal.FILEGPS,

FILEGPSRITIRI=glsGlobal.FILEGPSRITIRI;


gpsManager.prototype.AddInfoGpsFile=function(TipoAcquisizione,Riferimento){
try{

missing(Riferimento)&&(
Riferimento="");var


infostr="",

libTextDatabase=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

TipoAcquisizione===
glsGlobal.TagTipoAquisizione.AUTO?
infostr="A|":TipoAcquisizione===

glsGlobal.TagTipoAquisizione.CONSEGNA?
infostr="C|":TipoAcquisizione===

glsGlobal.TagTipoAquisizione.NONCONSEGNA?
infostr="NC|":TipoAcquisizione===

glsGlobal.TagTipoAquisizione.RITIRO?
infostr="R|":TipoAcquisizione===

glsGlobal.TagTipoAquisizione.NAP?
infostr="NR|":void 0;



infostr=infostr+Riferimento.trim().toUpperCase()+"|",
infostr=infostr+settingsManager.getValue("gpsLatitude")+"|",
infostr=infostr+settingsManager.getValue("gpsLongitude")+"|",
infostr=infostr+settingsManager.getValue("gpsAltitude")+"|";
var Now=getDateTimeObject();
infostr=infostr+Now.year+Now.month+Now.day+Now.hours+Now.minutes+Now.seconds,



libTextDatabase.DbTextOpenOrCreate(glsGlobal.DATAPATH+FILEGPS),
libTextDatabase.DbTextAppend(infostr),
libTextDatabase.DbTextClose(),(



TipoAcquisizione==glsGlobal.TagTipoAquisizione.NAP||TipoAcquisizione==glsGlobal.TagTipoAquisizione.RITIRO)&&(

libTextDatabase.DbTextOpenOrCreate(glsGlobal.DATAPATH+FILEGPSRITIRI),
libTextDatabase.DbTextAppend(infostr),
libTextDatabase.DbTextClose());


}catch(exception){
Ti.API.info("################# AddInfoGpsFile EXCEPTION "+exception.message);
}

},

gpsManager.prototype.UnSetMasterThreadSemaphoreGps=function(){
settingsManager.setValue("GpsFileAccessMasterActivity",!1);
},

gpsManager.prototype.SetEyeKnowThreadSemaphoreGps=function(flag,onSemaphoreCallback,onNoSemaphoreCallback){var

intervalId,
m_GpsFileAccessMasterActivity=settingsManager.getValue("GpsFileAccessMasterActivity"),
m_GpsFileAccessGPSActivity=settingsManager.getValue("GpsFileAccessGPSActivity"),
loopNumber=1,
stopNumber=100;












































return!0===flag?!0===m_GpsFileAccessMasterActivity||!0===m_GpsFileAccessGPSActivity?intervalID=setInterval(function(){++loopNumber,m_GpsFileAccessMasterActivity=settingsManager.getValue("GpsFileAccessMasterActivity"),m_GpsFileAccessGPSActivity=settingsManager.getValue("GpsFileAccessGPSActivity"),!1===m_GpsFileAccessMasterActivity&&!1===m_GpsFileAccessGPSActivity&&(settingsManager.setValue("GpsFileAccessMasterActivity",flag),clearInterval(intervalID),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()),loopNumber>stopNumber&&(clearInterval(intervalID),"function"==typeof onNoSemaphoreCallback&&onNoSemaphoreCallback())},100):(settingsManager.setValue("GpsFileAccessMasterActivity",flag),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()):(settingsManager.setValue("GpsFileAccessMasterActivity",flag),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()),flag;
},

gpsManager.prototype.SetMasterThreadSemaphoreGps=function(flag,onSemaphoreCallback,onNoSemaphoreCallback){var

intervalId,
m_GpsFileAccessEyeKnowActivity=settingsManager.getValue("GpsFileAccessEyeKnowActivity"),
m_GpsFileAccessGPSActivity=settingsManager.getValue("GpsFileAccessGPSActivity"),
loopNumber=1,
stopNumber=100;












































return!0===flag?!0===m_GpsFileAccessEyeKnowActivity||!0===m_GpsFileAccessGPSActivity?intervalID=setInterval(function(){++loopNumber,m_GpsFileAccessEyeKnowActivity=settingsManager.getValue("GpsFileAccessEyeKnowActivity"),m_GpsFileAccessGPSActivity=settingsManager.getValue("GpsFileAccessGPSActivity"),!1===m_GpsFileAccessEyeKnowActivity&&!1===m_GpsFileAccessGPSActivity&&(settingsManager.setValue("GpsFileAccessMasterActivity",flag),clearInterval(intervalID),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()),loopNumber>stopNumber&&(clearInterval(intervalID),"function"==typeof onNoSemaphoreCallback&&onNoSemaphoreCallback())},100):(settingsManager.setValue("GpsFileAccessMasterActivity",flag),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()):(settingsManager.setValue("GpsFileAccessMasterActivity",flag),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()),flag;

},

gpsManager.prototype.UnSetGPSThreadSemaphoreGps=function(){
settingsManager.setValue("GpsFileAccessGPSActivity",!1);
},

gpsManager.prototype.SetGPSThreadSemaphoreGps=function(flag,onSemaphoreCallback,onNoSemaphoreCallback){var

intervalId,
m_GpsFileAccessEyeKnowActivity=settingsManager.getValue("GpsFileAccessEyeKnowActivity"),
m_GpsFileAccessMasterActivity=settingsManager.getValue("GpsFileAccessMasterActivity"),
loopNumber=1,
stopNumber=100;












































return!0===flag?!0===m_GpsFileAccessEyeKnowActivity||!0===m_GpsFileAccessMasterActivity?intervalID=setInterval(function(){++loopNumber,m_GpsFileAccessEyeKnowActivity=settingsManager.getValue("GpsFileAccessEyeKnowActivity"),m_GpsFileAccessMasterActivity=settingsManager.getValue("GpsFileAccessMasterActivity"),!1===m_GpsFileAccessEyeKnowActivity&&!1===m_GpsFileAccessMasterActivity&&(settingsManager.setValue("GpsFileAccessGPSActivity",flag),clearInterval(intervalID),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()),loopNumber>stopNumber&&(clearInterval(intervalID),"function"==typeof onNoSemaphoreCallback&&onNoSemaphoreCallback())},100):(settingsManager.setValue("GpsFileAccessGPSActivity",flag),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()):(settingsManager.setValue("GpsFileAccessGPSActivity",flag),"function"==typeof onSemaphoreCallback&&onSemaphoreCallback()),flag;

},

gpsManager.prototype.GetInfoGpsRitiro=function(ritiro){var

result={
Lat:"0.0",
Lng:"0.0",
Alt:"0"},


lRecord=0,
sRecord="",
tmpNumRitiro="",

libTextDatabase=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(
libTextDatabase.DbTextOpenOnly(glsGlobal.DATAPATH+FILEGPSRITIRI),

sRecord=libTextDatabase.DbTextFirst();

""!=sRecord.trim();){

var parts=sRecord.split("|");



if(tmpNumRitiro=parts[1].trim(),tmpNumRitiro==ritiro.trim()){
result.Lat=parts[2],
result.Lng=parts[3],
result.Alt=parts[4];
break;
}

sRecord=libTextDatabase.DbTextNext();

}



return libTextDatabase.DbTextCloseOnly(),result;

},

gpsManager.prototype.LoadInfoGpsFile=function(){

if(!1==objlibFileSystem.ExistFile(glsGlobal.DATAPATH+glsGlobal.FILEGPS))
return"";var


sSede=settingsManager.getValue("sSede"),
iAutista=settingsManager.getValue("iAutista"),
strRead="",
strArray=[],

strXML="<Info>";
strXML=strXML+"<Sede>"+sSede.trim().toUpperCase()+"</Sede>",
strXML=strXML+"<Autista>"+GlsUtil.RiempiZeroSx(iAutista,4)+"</Autista>";

var fsLocalfile=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fsLocalfile.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.FILEGPS),strRead=fsLocalfile.DbTextFirst(),""===strRead)

return fsLocalfile.DbTextCloseOnly(),"";for(;



""!=strRead.trim();)

strArray=strRead.split("|"),

strXML+="<Gps>",
strXML=strXML+"<TipoAcquisizione>"+strArray[0].toUpperCase()+"</TipoAcquisizione>",
strXML=strXML+"<Riferimento>"+strArray[1].toUpperCase()+"</Riferimento>",
strXML=strXML+"<Latitudine>"+strArray[2]+"</Latitudine>",
strXML=strXML+"<Longitudine>"+strArray[3]+"</Longitudine>",
strXML=strXML+"<Altitudine>"+strArray[4]+"</Altitudine>",
strXML=strXML+"<DataOra>"+strArray[5]+"</DataOra>",
strXML+="</Gps>",
strRead=fsLocalfile.DbTextNext();






return fsLocalfile.DbTextCloseOnly(),strXML+="</Info>",strXML;
},

gpsManager.prototype.SendGpsInfo=function(){






var strGps=this.LoadInfoGpsFile();

if(""===strGps.trim())

return void GlsGeneral.WriteLog("OK - Dati Gps non presenti.");var



GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),
resultIWS=GlsWS.ws_AddInfoGps(strGps.trim());

!0===resultIWS?(

GlsGeneral.WriteLog("OK - Invio Dati Gps."),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.FILEGPS)):



GlsGeneral.WriteLog("NOT OK - Invio Dati Gps");

},

exports.createGpsManager=function(){
return new gpsManager;
};