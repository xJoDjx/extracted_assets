var

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
iniFileManager=require("/gls_moduli/libIniFile").createLibIniFileManager();
iniFileManager.forceInit(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+glsGlobal.INIFILENAME);var


GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
soundManager=require("libraries/soundManager/soundManager").createSoundManager();





function padLeft(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
};

function missing(obj){
return obj===void 0||null===obj;
};

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};

function isDateOlder(date,offset){var
result=!1,

last=date,

parts=last.split("/"),

last_day=parts[0],
last_month=parts[1],
last_year=parts[2];

1==last_day.length&&(
last_day="0"+last_day),


1==last_month.length&&(
last_month="0"+last_month),


2==last_year.length&&(
last_year="20"+last_year);var


moment=require("libraries/moment/moment"),

now=moment().clone(),

_year=now.year(),
_month=now.month()+1,
_day=now.date(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":"+_minute,

lastString=last_year+"-"+last_month+"-"+last_day+" 00:00",

lastStepDateMinutes=60*(24*offset),

lastStr=moment(lastString).add("m",lastStepDateMinutes).format("YYYY-MM-DD HH:mm"),

condition=moment(lastStr).isBefore(nowString);







return result=!!condition,result;
};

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
};


var GlsGeneral=function(){
};




GlsGeneral.prototype.AggiornaDataOra=function(onCompletedCallback){

try{
Ti.API.info("######### CONTROLLO DATA ORA NTP - DA pool.ntp.org"),
WriteLog("######### CONTROLLO DATA ORA NTP - DA pool.ntp.org");

var androidUtils=require("ch.iconmedia.androidutils");



androidUtils.getGLSNtpServerTimeAsync("pool.ntp.org",4e4,function(info){

if(""!==info){

var timeFromGLS=info.result_time;



if(WriteLog("######### timeFromGLS - "+timeFromGLS),0<timeFromGLS){var

datefromtimestamp=new Date(timeFromGLS),

day=datefromtimestamp.getDate(),
month=datefromtimestamp.getMonth()+1,
year=datefromtimestamp.getFullYear(),
hour=datefromtimestamp.getHours(),
minutes=datefromtimestamp.getMinutes(),
seconds=datefromtimestamp.getSeconds();

10>seconds&&(
seconds="0"+seconds),


10>minutes&&(
minutes="0"+minutes),


10>hour&&(
hour="0"+hour),


10>month&&(
month="0"+month),


10>day&&(
day="0"+day);



var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

!1==objlibFileSystem.ExistFile(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp")&&(
!1==objlibFileSystem.ExistDir(glsGlobal.GLS_MAG_AUT_PATH)&&
objlibFileSystem.MakeDir(glsGlobal.GLS_MAG_AUT_PATH),

objlibFileSystem.CreateFile(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"));


var ntpString=day+""+month+""+year+""+hour+""+minutes+""+seconds;

WriteLog("######### ntpString - "+ntpString);

var fDate=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDate.DbTextCreate(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"),
fDate.DbTextAppend(ntpString),
fDate.DbTextClose();

var toSet=new Date;
toSet.setFullYear(parseInt(year,10),parseInt(month,10)-1,parseInt(day,10)),
toSet.setHours(parseInt(hour,10)),
toSet.setMinutes(parseInt(minutes,10)),
toSet.setSeconds(parseInt(seconds,10));var

isotime=toSet.toISOString(),
parts=isotime.split(":"),
timeToSet=parts[0]+":"+parts[1]+"Z";

Ti.App.Properties.setString("isotime",timeToSet),

!0===Ti.App.Properties.getBool("byod_release")&&(
Ti.App.Properties.setString("knox_time",year+"_"+month+"_"+day+"_"+hour+"_"+minutes+"_"+seconds),
WriteLog("###### Memorizzata property knox_time "+Ti.App.Properties.getString("knox_time")),
Ti.API.info("###### Memorizzata property knox_time "+Ti.App.Properties.getString("knox_time"))),


Ti.App.fireEvent("app:settime"),

Ti.API.info("######### CONTROLLO DATA ORA NTP - IMPOSTATA NUOVA ORA"),
WriteLog("######### CONTROLLO DATA ORA NTP - IMPOSTATA NUOVA ORA"),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


}else

Ti.API.info("######### CONTROLLO DATA ORA NTP - NON IMPOSTATO PERCHE' RICEVUTO 0 DA NTP SERVERR"),
WriteLog("######### CONTROLLO DATA ORA NTP - NON IMPOSTATO PERCHE' RICEVUTO 0 DA NTP SERVER"),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);



}else

Ti.API.info("######### CONTROLLO DATA ORA NTP - NON IMPOSTATO PERCHE' NON RICEVUTO NESSUN RISULTATO DA NTP SERVER"),
WriteLog("######### CONTROLLO DATA ORA NTP - NON IMPOSTATO PERCHE' NON RICEVUTO NESSUN RISULTATO DA NTP SERVER"),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);



});

}catch(excp){
Ti.API.info("######### CONTROLLO DATA ORA NTP EXCEPTION: "+excp.message),
WriteLog("######### CONTROLLO DATA ORA NTP EXCEPTION: "+excp.message),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);


}

};



function IsValidDateNtp(){

try{



if(Ti.API.info("######### START IS VALID DATE"),!1===objlibFileSystem.ExistFile(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"))
return!1;


Ti.API.info("######### IS VALID DATE - LastDateNtp ESISTE!");var

app="",
sData="",

fData=require("/gls_moduli/libTextDataBase").createlibTextDataBase();








if(fData.DbTextOpenOnly(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"),app=fData.DbTextFirst(),Ti.API.info("######### IS VALID DATE - LastDateNtp: "+app),fData.DbTextCloseOnly(),14!=app.length)
return!1;



if(!1===isNumeric(app))
return!1;var

day=GlsUtil.Left(app,2),
month=GlsUtil.Mid(app,3,2),
year=GlsUtil.Mid(app,5,4),
hour=GlsUtil.Mid(app,9,2),
minute=GlsUtil.Mid(app,11,2),

moment=require("libraries/moment/moment"),

now=moment().clone(),

_day=now.date(),
_month=now.month()+1,
_year=now.year(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":00",
lastString=year+"-"+month+"-"+day+" "+hour+":00";return(

Ti.API.info("OK - ORARIO ANDROID = "+nowString),
Ti.API.info("OK - ORARIO FILE NTP SERVER = "+lastString),

Ti.API.info("######### IS VALID DATE - INIZIO CONTROLLI "),

Ti.API.info("######### IS VALID DATE - CONTROLLO IS VALID"),
!1!==moment(lastString).isValid())&&(!(


Ti.API.info("######### IS VALID DATE - CONTROLLO SAME"),!
moment(lastString).isSame(nowString))||(


Ti.API.info("######### IS VALID DATE - CONTROLLO IS BEFORE"),!!
moment(lastString).isBefore(nowString)));





}catch(exception){
Ti.API.info("######### CONTROLLO VALIDITA' DATA ORA EXCEPTION: "+exception.message);
}

return!1;

};


GlsGeneral.prototype.IsOldNtp=function(){

Ti.API.info("@@@@@ --->>> CONTROLLO MODIFICATO - IsOldNtp");

try{
if(!1===objlibFileSystem.ExistFile(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"))
return!0;


this.WriteLog("######### IS OLD NTP - LastDateNtp ESISTE!");var

app="",

fData=require("/gls_moduli/libTextDataBase").createlibTextDataBase();








if(fData.DbTextOpenOnly(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"),app=fData.DbTextFirst(),Ti.API.info("######### IS OLD NTP - LastDateNtp: "+app),fData.DbTextCloseOnly(),14!=app.length)
return!0;


if(!1===isNumeric(app))
return!0;var

day=GlsUtil.Left(app,2),
month=GlsUtil.Mid(app,3,2),
year=GlsUtil.Mid(app,5,4),
hour=GlsUtil.Mid(app,9,2),
minute=GlsUtil.Mid(app,11,2),

now=moment().clone(),

_day=now.date(),
_month=now.month()+1,
_year=now.year(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":"+_minute,
lastString=year+"-"+month+"-"+day+" "+hour+":"+minute,

nowDate=new Date(nowString),
lastNtpDate=new Date(lastString);



if(day!=_day)

return this.WriteLog("######### IS OLD NTP - LastDateNtp GIORNI DIFFERENTI, AGGIORNO DATA/ORA"),!0;


if(month!=_month)

return this.WriteLog("######### IS OLD NTP - LastDateNtp MESI DIFFERENTI, AGGIORNO DATA/ORA"),!0;


if(year!=_year)

return this.WriteLog("######### IS OLD NTP - LastDateNtp ANNI DIFFERENTI, AGGIORNO DATA/ORA"),!0;





var difference=(nowDate.getTime()-lastNtpDate.getTime())/3600000;return(

2>difference?(
this.WriteLog("######### IS OLD NTP - LastDateNtp MINORE di 2 ore, NON FACCIO NIENTE"),!1):(


this.WriteLog("######### IS OLD NTP - LastDateNtp MAGGIORE di 2 ore, AGGIORNO DATA/ORA"),!0));



}catch(exception){


return Ti.API.info("######### IS OLD NTP ERROR: "+exception.message),this.WriteLog("######### IS OLD NTP ERROR: "+exception.message),!0;
}

},


GlsGeneral.prototype.IsOldNtp_OLD=function(){

try{
if(!1===objlibFileSystem.ExistFile(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"))
return!0;


this.WriteLog("######### IS OLD NTP - LastDateNtp ESISTE!");var

app="",

fData=require("/gls_moduli/libTextDataBase").createlibTextDataBase();








if(fData.DbTextOpenOnly(glsGlobal.GLS_MAG_AUT_PATH+"LastDateNtp"),app=fData.DbTextFirst(),Ti.API.info("######### IS OLD NTP - LastDateNtp: "+app),fData.DbTextCloseOnly(),14!=app.length)
return!0;


if(!1===isNumeric(app))
return!0;var

day=GlsUtil.Left(app,2),
month=GlsUtil.Mid(app,3,2),
year=GlsUtil.Mid(app,5,4),
hour=GlsUtil.Mid(app,9,2),
minute=GlsUtil.Mid(app,11,2),

now=moment().clone(),

_day=now.date(),
_month=now.month()+1,
_year=now.year(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":"+_minute,
lastString=year+"-"+month+"-"+day+" "+hour+":"+minute,

nowDate=new Date(nowString),
lastNtpDate=new Date(lastString),


difference=(nowDate.getTime()-lastNtpDate.getTime())/3600000;return(

2>difference?(
this.WriteLog("######### IS OLD NTP - LastDateNtp MINORE di 2 ore, NON FACCIO NIENTE"),!1):(


this.WriteLog("######### IS OLD NTP - LastDateNtp MAGGIORE di 2 ore, AGGIORNO DATA/ORA"),!0));



}catch(exception){


return Ti.API.info("######### IS OLD NTP ERROR: "+exception.message),this.WriteLog("######### IS OLD NTP ERROR: "+exception.message),!0;
}

},


GlsGeneral.prototype.IsValidDateSmartDriver=function(){


return!0;









var result=!0;

try{

if(!1===objlibFileSystem.ExistFile(glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra"))
return!0;var


app="",
sData="",

fData=require("/gls_moduli/libTextDataBase").createlibTextDataBase();





if(fData.DbTextOpenOnly(glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra"),app=fData.DbTextFirst(),fData.DbTextCloseOnly(),10!=app.length)
return!0;


if(!1===isNumeric(app))
return!0;var

day=GlsUtil.Left(app,2),
month=GlsUtil.Mid(app,3,2),
year="20"+GlsUtil.Mid(app,5,2),

hour=GlsUtil.Mid(app,7,2),
minute=GlsUtil.Right(app,2),

moment=require("libraries/moment/moment"),

now=moment().clone(),

currentTime=new Date,
_hours=currentTime.getHours(),
_minutes=currentTime.getMinutes(),
_month=currentTime.getMonth()+1,
_day=currentTime.getDate(),
_year=currentTime.getFullYear();

10>_minutes&&(
_minutes="0"+_minutes),

10>_hours&&(
_hours="0"+_hours),


10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day);var


nowString=_year+"-"+_month+"-"+_day+" "+_hours+":"+_minutes,

lastString=year+"-"+month+"-"+day+" "+hour+":"+minute,

lastStepDateMinutes=60,
startStepDateMinutes=-1*lastStepDateMinutes,

date=moment(nowString).format("YYYY-MM-DD HH:mm"),
received=moment(lastString).format("YYYY-MM-DD HH:mm"),

startDate=moment(lastString).add("m",startStepDateMinutes).format("YYYY-MM-DD HH:mm"),
endDate=moment(lastString).add("m",lastStepDateMinutes).format("YYYY-MM-DD HH:mm");

Ti.API.info("OK - ORARIO ANDROID = "+date),
Ti.API.info("OK - ORARIO RICEVUTO = "+received),
Ti.API.info("OK - RANGE SMARTDRIVER GLS : Da "+startDate+" A "+endDate);

var difference=moment.duration(moment(lastString).diff(moment(nowString))).valueOf();

Ti.API.info("OK - MAGAZZINOBOX DIFFERENZA (ms) = "+difference);

var condition=!(moment(date).isBefore(startDate)||moment(date).isAfter(endDate));

return condition;

}catch(exception){

}

return!0;

},


GlsGeneral.prototype.IsValidDate=function(){

var ntpValid=IsValidDateNtp();

if(!0==ntpValid)
return!0;


var result=!0;

try{

if(!1===objlibFileSystem.ExistFile(glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra"))
return!0;var


app="",
sData="",

fData=require("/gls_moduli/libTextDataBase").createlibTextDataBase();





if(fData.DbTextOpenOnly(glsGlobal.GLS_MAG_AUT_PATH+"SymbolDataOra"),app=fData.DbTextFirst(),fData.DbTextCloseOnly(),10!=app.length)
return!0;


if(!1===isNumeric(app))
return!0;var

day=GlsUtil.Left(app,2),
month=GlsUtil.Mid(app,3,2),
year="20"+GlsUtil.Mid(app,5,2),

hour=GlsUtil.Mid(app,7,2),
minute=GlsUtil.Right(app,2),

moment=require("libraries/moment/moment"),

now=moment().clone(),

_year=now.year(),
_month=now.month()+1,
_day=now.date(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":00",
lastString=year+"-"+month+"-"+day+" "+hour+":00";




if(Ti.API.info("OK - ORARIO ANDROID = "+nowString),Ti.API.info("OK - ORARIO FILE GLS = "+lastString),!1===moment(lastString).isValid())
return!0;

if(moment(lastString).isSame(nowString))
return!0;

var condition=moment(lastString).isBefore(nowString);

result=condition;

}catch(exception){

}

return result;

},

GlsGeneral.prototype.showMessageDataOraNonCorretta=function(){

var message="Data/ora di sistema non corretta. ";












return!0===Ti.App.Properties.getBool("byod_release")?Ti.App.Properties.hasProperty("SmartdriverBox")?message+=glsGlobal.MESSAGGIO_ERRORE_DATA_ORA_BOX:Ti.App.Properties.hasProperty("smartdriver_easy")&&(message+=glsGlobal.MESSAGGIO_ERRORE_DATA_ORA_EASY):message+=glsGlobal.MESSAGGIO_ERRORE_DATA_ORA_HONEYWELL,message;

},

GlsGeneral.prototype.showMissTime=function(){

var message="Aggiornamento automatico Data/ora non avvenuto! ";












return!0===Ti.App.Properties.getBool("byod_release")?Ti.App.Properties.hasProperty("SmartdriverBox")?message+=glsGlobal.MESSAGGIO_ERRORE_DATA_ORA_BOX:Ti.App.Properties.hasProperty("smartdriver_easy")&&(message+=glsGlobal.MESSAGGIO_ERRORE_DATA_ORA_EASY):message+=glsGlobal.MESSAGGIO_ERRORE_DATA_ORA_HONEYWELL,message;

},





GlsGeneral.prototype.ChkNullStr=function(valore){
var result=valore;









return null===valore&&(result=""),void 0===valore&&(result=""),result;
},

GlsGeneral.prototype.UnSetThreadSemaphore=function(){
settingsManager.setValue("FileAccessThreadActivity",!1);
},

GlsGeneral.prototype.SetThreadSemaphore=function(flag,onSemaphoreCallback,onNoSemaphoreCallback){var
intervalId,
m_FileAccessMasterActivity=settingsManager.getValue("FileAccessMasterActivity"),
loopNumber=1,
stopNumber=100;
!0===flag?

!0===m_FileAccessMasterActivity?

intervalID=setInterval(function(){++

loopNumber,

m_FileAccessMasterActivity=settingsManager.getValue("FileAccessMasterActivity"),

!1===m_FileAccessMasterActivity&&(
settingsManager.setValue("FileAccessThreadActivity",flag),
clearInterval(intervalID),
"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback()),



loopNumber>stopNumber&&(
clearInterval(intervalID),
"function"==typeof onNoSemaphoreCallback&&
onNoSemaphoreCallback());




},250):(



settingsManager.setValue("FileAccessThreadActivity",flag),
"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback()):(




settingsManager.setValue("FileAccessThreadActivity",flag),
"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback());



},

GlsGeneral.prototype.UnSetMasterSemaphore=function(){
settingsManager.setValue("FileAccessMasterActivity",!1);
},

GlsGeneral.prototype.SetMasterSemaphore=function(flag,onSemaphoreCallback,onNoSemaphoreCallback){var
intervalId,
m_FileAccessThreadActivity=settingsManager.getValue("FileAccessThreadActivity"),
loopNumber=1,
stopNumber=100;
!0===flag?

!0===m_FileAccessThreadActivity?

intervalID=setInterval(function(){++

loopNumber,

m_FileAccessThreadActivity=settingsManager.getValue("FileAccessThreadActivity"),

!1===m_FileAccessThreadActivity&&(
settingsManager.setValue("FileAccessMasterActivity",flag),
clearInterval(intervalID),
"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback()),



loopNumber>stopNumber&&(
clearInterval(intervalID),
"function"==typeof onNoSemaphoreCallback&&
onNoSemaphoreCallback());




},250):(


settingsManager.setValue("FileAccessMasterActivity",flag),
"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback()):(




settingsManager.setValue("FileAccessMasterActivity",flag),
"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback());



},

GlsGeneral.prototype.DataIcon=function(bTurnOn){



settingsManager.setValue("bDataOn",bTurnOn);

},

GlsGeneral.prototype.ScriviRecordAutisti=function(sDataFile,lRecord){




var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextWrite(sDataFile,lRecord),
fDati.DbTextClose(),

this.DataIcon(!0);
},

GlsGeneral.prototype.ScriviRecordAutistiTemp=function(sDataFile,lRecord){




var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATITEMP),
fDati.DbTextWrite(sDataFile,lRecord),
fDati.DbTextClose();

},

GlsGeneral.prototype.AppendiRecordAutisti=function(sDataFile){





var lNumRecords=settingsManager.getValue("lNumRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords),
this.DataIcon(!0);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose();
},

GlsGeneral.prototype.AppendiRecordAutistiTemp=function(sDataFile){





var fDatiTemp=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDatiTemp.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATITEMP),
fDatiTemp.DbTextAppend(sDataFile),
fDatiTemp.DbTextClose();
};


function WriteLog(lstrMessage){

try{var
lstrMyDate="",
lstrMyTime="",
lstrLogMessage="",
Now=getDateTimeObject();


lstrMyDate=Now.day+"/"+Now.month+"/"+Now.year,
lstrMyTime=Now.hours+":"+Now.minutes+":"+Now.seconds,
lstrLogMessage=lstrMyDate+" "+lstrMyTime+" "+lstrMessage;

var log=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_LOGFILE);
log.exists()&&(
log.write(lstrLogMessage+"\r\n",!0),
Ti.API.info("###################### WRITELOG "+lstrLogMessage+" ######################"));


}catch(exception){
Ti.API.info("###################### WRITELOG exception ####################"),
objlibFileSystem.CopyFile(glsGlobal.FILE_LOGFILE,glsGlobal.FILE_BADLOGFILE),
objlibFileSystem.DeleteFile(glsGlobal.FILE_LOGFILE);
}

};


GlsGeneral.prototype.getLogFileName=function(){var

logFileName="",

UDID=Ti.App.Properties.getString("UDID","noudid");


logFileName="com.glsitaly.glsautisti"==Ti.App.id?"logfile-"+UDID+"_"+padLeft("0000",settingsManager.getValue("iAutista")):
"com.glsitaly.glsmagazzino"==Ti.App.id?
"maglogfile-"+UDID+"_"+padLeft("000",settingsManager.getValue("iTerminale")):
"com.glsitaly.glscsm"==Ti.App.id?
"csmlogfile-"+UDID+"_"+padLeft("000",settingsManager.getValue("iTerminale")):
"com.glsitaly.glsviaggi"==Ti.App.id?
"viaggilogfile-"+UDID+"_"+padLeft("000",settingsManager.getValue("iTerminale")):

"applogfile-"+UDID+"_"+padLeft("000",settingsManager.getValue("iTerminale"));var


Now=getDateTimeObject(),


lstrMyDate="";
lstrMyDate=lstrMyDate.concat(Now.day,Now.month,Now.year);
var lstrMyTime="";





return lstrMyTime=lstrMyTime.concat(Now.hours,Now.minutes,Now.seconds),logFileName=logFileName+"_"+lstrMyDate+".txt",logFileName;
},


GlsGeneral.prototype.WriteLog=function(lstrMessage){
WriteLog(lstrMessage);
},

GlsGeneral.prototype.RemoveOldLogEntries=function(Days){var
fLogRead=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
lstrLogEntry="",
lstrEntryDate="",



logF=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_LOGFILE);
logF.exists()||
logF.write("");




try{
objlibFileSystem.DeleteFile(glsGlobal.FILE_TMPLOGFILE);
var tmplog=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_TMPLOGFILE);for(

fLogRead.DbTextOpenOnly(glsGlobal.FILE_LOGFILE),
lstrLogEntry=fLogRead.DbTextFirst();

""!=lstrLogEntry.trim();)


lstrEntryDate=GlsUtil.Left(lstrLogEntry,10),

!1==isDateOlder(lstrEntryDate,Days)&&
tmplog.write(lstrLogEntry+"\r\n",!0),


lstrLogEntry=fLogRead.DbTextNext();

objlibFileSystem.CopyFile(glsGlobal.FILE_TMPLOGFILE,glsGlobal.FILE_LOGFILE);

}catch(exception){

}


var size=objlibFileSystem.FileSize(glsGlobal.FILE_LOGFILE);
size>512000&&
objlibFileSystem.DeleteFile(glsGlobal.FILE_LOGFILE);


},

GlsGeneral.prototype.DownloadFileName=function(){var


sDestinationFile="tx",

iProgressivo=parseInt(settingsManager.getValue("iProgressivo"),10),

Now=getDateTimeObject();






























return sDestinationFile+=Now.day,sDestinationFile+=Now.month,sDestinationFile+=GlsUtil.RiempiZeroSx(settingsManager.getValue("iTerminale"),3),sDestinationFile+=settingsManager.getValue("strMacAddress"),sDestinationFile=sDestinationFile+"."+GlsUtil.RiempiZeroSx(iProgressivo,3)+"_"+Now.hours+Now.minutes+Now.seconds+Now.milliseconds,iProgressivo+=1,1e3===iProgressivo&&(iProgressivo=1),settingsManager.setValue("iProgressivo",iProgressivo),iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEPROGRESSIVO,iProgressivo),sDestinationFile;

},

GlsGeneral.prototype.DownloadFileNameGP=function(){

return"bdxint."+GlsUtil.RiempiZeroSx(settingsManager.getValue("iTerminale"),3);

},

GlsGeneral.prototype.DownloadFileNameScond=function(){var
sDestinationFile="scond",
ProgramType=settingsManager.getValue("ProgramType"),
iProgressivo=parseInt(settingsManager.getValue("iProgressivo"),10),
Now=getDateTimeObject();



























return sDestinationFile+=Now.day,sDestinationFile+=Now.month,sDestinationFile+=GlsUtil.RiempiZeroSx(settingsManager.getValue("iTerminale"),3),ProgramType!=glsGlobal.TagProgramType.AUTISTI&&(sDestinationFile+=settingsManager.getValue("strMacAddress")),sDestinationFile+=GlsUtil.RiempiZeroSx(iProgressivo,3),iProgressivo+=1,1e3===iProgressivo&&(iProgressivo=1),settingsManager.setValue("iProgressivo",iProgressivo),iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEPROGRESSIVO,iProgressivo),sDestinationFile;

},

GlsGeneral.prototype.DownloadFileNameGP=function(){

return"bdxint."+GlsUtil.RiempiZeroSx(settingsManager.getValue("iTerminale"),3);

},

GlsGeneral.prototype.SendVersionFileToServer=function(LocalSede,LocalAutista){var

GlsFtpAddress=settingsManager.getValue("GlsFtpAddress"),
ftpObj=require("/gls_moduli/ftp").createFtpManager();

if(!1==ftpObj.ConnectFtp(GlsFtpAddress,glsGlobal.FTP_UTENTE,glsGlobal.FTP_PASSWORD))


return ftpObj.DeAllocateFtpObj(),void(ftpObj=null);



var TmpCasellaFtp=LocalSede+"/"+LocalAutista;


if(!1==ftpObj.ChangeDirFtp(TmpCasellaFtp))



return ftpObj.CloseFtp(),ftpObj.DeAllocateFtpObj(),void(ftpObj=null);var


sSede=settingsManager.getValue("sSede"),
iAutista=settingsManager.getValue("iAutista"),
iTerminale=settingsManager.getValue("iTerminale"),
fsLocalfile=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
VersionFileName="versione_"+LocalSede+LocalAutista,
ver=glsGlobal._VERSION_;

VersionFileName+=".txt",
fsLocalfile.DbTextCreate(glsGlobal.DATAPATH+VersionFileName),
fsLocalfile.DbTextAppend("Versione installata: "+glsGlobal._VERSION_),
fsLocalfile.DbTextAppend("Numero terminale:  "+padLeft("000",iTerminale)),
fsLocalfile.DbTextAppend("Ricezione dinamica 5 min. <-> 1 min. : attiva."),
fsLocalfile.DbTextAppend("Abilitazione al trasferimento firme EyeKnow : attiva."),
fsLocalfile.DbTextClose(),

ftpObj.SendFileFtp(glsGlobal.DATAPATH+VersionFileName,VersionFileName),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+VersionFileName),

ftpObj.CloseFtp(),
ftpObj.DeAllocateFtpObj(),
ftpObj=null;
},

GlsGeneral.prototype.LeggiDatiAut=function(sRecord){

var res={
TipoCons:"",
sCodice:"",
sCodCaus:"",
sDataOra:"",


TipoCons:GlsUtil.Left(sRecord,1),
sCodice:GlsUtil.Mid(sRecord,2,11),
sCodCaus:GlsUtil.Mid(sRecord,13,32).trim(),
sDataOra:this.FormatDataOra(GlsUtil.Mid(sRecord,45,10))};
return res;
},

GlsGeneral.prototype.LeggiAutista=function(sRecord){


var res={
sCodice:"",
sDescrizione:""};










return 20<=sRecord.length?(res.sCodice=GlsUtil.Mid(sRecord,1,4),res.sDescrizione=GlsUtil.Mid(sRecord,5,16)):(res.sCodice="",res.sDescrizione=""),res;
},

GlsGeneral.prototype.LeggiLinea=function(sRecord){


var res={
sCodice:"",
sPartenza:"",
sArrivo:"",
sTipoLin:""};














return 12<=sRecord.length?(res.sCodice=GlsUtil.Mid(sRecord,1,4),res.sPartenza=GlsUtil.Mid(sRecord,5,3),res.sArrivo=GlsUtil.Mid(sRecord,8,3),res.sTipoLin=GlsUtil.Mid(sRecord,11,2)):(res.sCodice="",res.sPartenza="",res.sArrivo="",res.sTipoLin=""),res;
},

GlsGeneral.prototype.LeggiDati=function(sRecord){


var res={
sTipo:"",
sCodice:"",
sCodAut:"",
sStartLin:""};














return 26<=sRecord.length?(res.sTipo=GlsUtil.Mid(sRecord,1,1),res.sCodice=GlsUtil.Mid(sRecord,2,18),res.sCodAut=GlsUtil.Mid(sRecord,20,4),res.sStartLin=GlsUtil.Mid(sRecord,24,3)):(res.sTipo="",res.sCodice="",res.sCodAut="",res.sStartLin=""),res;
},



GlsGeneral.prototype.FormatCodice=function(sCodice){
if(sCodice.length>=glsGlobal.LENGTH_BARCODE_2D){
var GlsInfo2DBarcode=require("/gls_moduli/GlsInfo2DBarcode").createGlsInfo2DBarcode();
sCodice=GlsInfo2DBarcode.IsGls2D(sCodice);
}
return sCodice;
},



GlsGeneral.prototype.CheckCodiceIdCollo=function(sCodice){

var result="";return(

18===sCodice.trim().length&&"GLS"==GlsUtil.Right(sCodice.trim(),3)?(
result=sCodice,
result):


15===sCodice.trim().length&&"GLS"==GlsUtil.Right(sCodice.trim(),3)?(
result="000"+sCodice,
result):



result);

},

GlsGeneral.prototype.CheckCodice=function(sCodice){













switch(missing(sCodice)&&(sCodice=""),sCodice=sCodice.replace(/(\r\n|\n|\r)/gm,""),sCodice.length){

case 7:
case 8:
case 9:



for(var i=1;i<=sCodice.length;i++)return(
!1==this.IsCharNumeric(GlsUtil.Mid(sCodice,i,1))?

"":

sCodice);


break;

case 16:

sCodice=GlsUtil.Mid(sCodice,1,16)+"  ";
break;

case 17:

sCodice=GlsUtil.Mid(sCodice,1,17)+" ";
break;

case 18:

break;

default:
if(sCodice.length>=glsGlobal.LENGTH_BARCODE_2D){


var GlsInfo2DBarcode=require("/gls_moduli/GlsInfo2DBarcode").createGlsInfo2DBarcode();



if(sCodice=GlsInfo2DBarcode.IsGls2D(sCodice),sCodice=sCodice.trim(),""==sCodice)

return"";

}else

return"";}




if(GlsUtil.Left(sCodice,1).toLowerCase()===GlsUtil.Left(sCodice,1).toUpperCase())
return"";



for(var i=3;14>=i;i++)

if(!1==this.IsCharNumeric(GlsUtil.Mid(sCodice,i,1)))
return"";return(





GlsUtil.Mid(sCodice,15,1).toLowerCase()===GlsUtil.Mid(sCodice,15,1).toUpperCase()?
"":


sCodice);
},



GlsGeneral.prototype.IsGls2D=function(sCodice){






if(Ti.API.info("****** Barcode 2D: "+sCodice),"!*"!=GlsUtil.Mid(sCodice,1,2))

return Ti.API.info("****** Barcode 2D SENZA IDENTIFICATORE GLS !!"),"";



var barcode=GlsUtil.Mid(sCodice,5,18);

return Ti.API.info("****** Barcode estratto da barcode 2D: "+barcode),barcode;

},


GlsGeneral.prototype.IsCharNumeric=function(sNum){

switch(sNum){
case"0":
break;
case"1":
break;
case"2":
break;
case"3":
break;
case"4":
break;
case"5":
break;
case"6":
break;
case"7":
break;
case"8":
break;
case"9":
break;
default:
return!1;}

return!0;
},

GlsGeneral.prototype.AppendiRecordScondAssegnazioneAutista=function(SelectTipoDanno,sCodice,sCodiceAutista,SelectPesoScond,RilevamentoPesoAutomatico,ImpossibileRicondizionare,Note,sCodiceAutistaSelezionato){



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato,5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ",

Now=getDateTimeObject(),
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sdataFile="S"+sCodice+sCodiceAutista+"***"+sDataOra;
sdataFile=sdataFile+"     "+alt+pro+progColli+totColli,


sdataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ",

sdataFile+=SelectTipoDanno,
sdataFile+=GlsUtil.Left(GlsUtil.RiempiZeroSx(SelectPesoScond,5),5),
sdataFile+=RilevamentoPesoAutomatico,
sdataFile+=ImpossibileRicondizionare,
sdataFile+=GlsUtil.Left(GlsUtil.FillBlankLeft(Note,40),40);var




tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sdataFile=sdataFile+" "+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sdataFile+=sCodiceAutistaSelezionato;var



lNumRecords=settingsManager.getValue("lNumRecords"),
lMaxRecords=settingsManager.getValue("lMaxRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords),

this.DataIcon(!0);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sdataFile),
fDati.DbTextClose(),
















this.WriteLog("OK - Salvataggio in file per trasmissione : "+sdataFile);

},

GlsGeneral.prototype.AppendiRecordScond=function(SelectTipoDanno,sCodice,sCodiceAutista,SelectPesoScond,RilevamentoPesoAutomatico,ImpossibileRicondizionare,Note,sCodiceAutistaSelezionato){



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato,5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ",

Now=getDateTimeObject(),
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sdataFile="S"+sCodice+sCodiceAutista+"***"+sDataOra;
sdataFile=sdataFile+"     "+alt+pro+progColli+totColli,


sdataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ",

sdataFile+=SelectTipoDanno,
sdataFile+=GlsUtil.Left(GlsUtil.RiempiZeroSx(SelectPesoScond,5),5),
sdataFile+=RilevamentoPesoAutomatico,
sdataFile+=ImpossibileRicondizionare,
sdataFile+=GlsUtil.Left(GlsUtil.FillBlankLeft(Note,40),40);var




tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sdataFile=sdataFile+" "+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sdataFile+=sCodiceAutistaSelezionato;var



lNumRecords=settingsManager.getValue("lNumRecords"),
lMaxRecords=settingsManager.getValue("lMaxRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords),

this.DataIcon(!0);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sdataFile),
fDati.DbTextClose(),


lNumRecords>=lMaxRecords&&(

!0==objlibFileSystem.CopyFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATI,glsGlobal.DATAPATH+this.DownloadFileName())&&(
settingsManager.setValue("ReadyTrxFile",!0),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATI)),


lNumRecords=0,
settingsManager.setValue("lNumRecords",lNumRecords)),


this.WriteLog("OK - Salvataggio in file per trasmissione : "+sdataFile);

},


GlsGeneral.prototype.CreaFileXTrasmissione=function(){

!0==objlibFileSystem.CopyFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATI,glsGlobal.DATAPATH+this.DownloadFileName())&&(
settingsManager.setValue("ReadyTrxFile",!0),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATI));


var lNumRecords=0;
settingsManager.setValue("lNumRecords",0);

},

GlsGeneral.prototype.AppendiRecordGiacenze=function(sDataFile,sCodiceAutistaSelezionato,flag_stampa,file_to_write){



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato.toString().trim(),5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";var




tipologiaDanno="    ",

peso="     ",

modoRilevazionePeso=" ",

flagImpossibilitaRicondizionamento=" ",

note="                                        ",

tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sDataFile=sDataFile+"    "+peso+modoRilevazionePeso+flagImpossibilitaRicondizionamento+note+tipologia,
sDataFile=sDataFile+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sDataFile+=sCodiceAutistaSelezionato,

sDataFile+=flag_stampa;



var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(file_to_write),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose(),

this.WriteLog("OK - Salvataggio in file giacenze per trasmissione : "+sDataFile);

},

GlsGeneral.prototype.AppendiRecordAssegnazioneGiacenzaAutista=function(sDataFile,sCodiceAutistaSelezionato,flag_stampa){

soundManager.play_1500_200(),



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato.toString().trim(),5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";var




tipologiaDanno="    ",

peso="     ",

modoRilevazionePeso=" ",

flagImpossibilitaRicondizionamento=" ",

note="                                        ",

tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sDataFile=sDataFile+"    "+peso+modoRilevazionePeso+flagImpossibilitaRicondizionamento+note+tipologia,
sDataFile=sDataFile+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sDataFile+=sCodiceAutistaSelezionato,

sDataFile+=flag_stampa;var



lNumRecords=settingsManager.getValue("lNumRecords"),
lMaxRecords=settingsManager.getValue("lMaxRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords),

this.DataIcon(!0);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose(),



this.WriteLog("OK - Salvataggio in file per trasmissione : "+sDataFile),
soundManager.play_1500_200();
},


GlsGeneral.prototype.AppendiRecordSemaforo=function(sDataFile,sCodiceAutistaSelezionato,file_to_write){



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato.toString().trim(),5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";var




tipologiaDanno="    ",

peso="     ",

modoRilevazionePeso=" ",

flagImpossibilitaRicondizionamento=" ",

note="                                        ",

tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sDataFile=sDataFile+"    "+peso+modoRilevazionePeso+flagImpossibilitaRicondizionamento+note+tipologia,
sDataFile=sDataFile+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sDataFile+=sCodiceAutistaSelezionato,

sDataFile+="  ";



var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(file_to_write),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose(),

this.WriteLog("OK - Salvataggio in file semaforo per trasmissione : "+sDataFile);

},

GlsGeneral.prototype.AppendiRecordAssegnazioneAutista=function(sDataFile,sCodiceAutistaSelezionato){

soundManager.play_1500_200(),



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato.toString().trim(),5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";var




tipologiaDanno="    ",

peso="     ",

modoRilevazionePeso=" ",

flagImpossibilitaRicondizionamento=" ",

note="                                        ",

tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sDataFile=sDataFile+"    "+peso+modoRilevazionePeso+flagImpossibilitaRicondizionamento+note+tipologia,
sDataFile=sDataFile+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sDataFile+=sCodiceAutistaSelezionato,


sDataFile+="  ";var



lNumRecords=settingsManager.getValue("lNumRecords"),
lMaxRecords=settingsManager.getValue("lMaxRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords),

this.DataIcon(!0);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose(),

















this.WriteLog("OK - Salvataggio in file per trasmissione : "+sDataFile),
soundManager.play_1500_200();
},


GlsGeneral.prototype.AppendiRecord=function(sDataFile,sCodiceAutistaSelezionato){

soundManager.play_1500_200(),



sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato.toString().trim(),5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";var




tipologiaDanno="    ",

peso="     ",

modoRilevazionePeso=" ",

flagImpossibilitaRicondizionamento=" ",

note="                                        ",

tipologia=" ",

barcodeMancante=" ",

siglaDestinazione="    ",

siglaProvenienza="    ",

dataOraEstesa="            ";

sDataFile=sDataFile+"    "+peso+modoRilevazionePeso+flagImpossibilitaRicondizionamento+note+tipologia,
sDataFile=sDataFile+barcodeMancante+siglaDestinazione+siglaProvenienza+dataOraEstesa,

sDataFile+=sCodiceAutistaSelezionato,


sDataFile+="  ";var



lNumRecords=settingsManager.getValue("lNumRecords"),
lMaxRecords=settingsManager.getValue("lMaxRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords),

this.DataIcon(!0);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose(),


lNumRecords>=lMaxRecords&&(

!0==objlibFileSystem.CopyFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATI,glsGlobal.DATAPATH+this.DownloadFileName())&&(
settingsManager.setValue("ReadyTrxFile",!0),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATI)),


lNumRecords=0,
settingsManager.setValue("lNumRecords",lNumRecords)),


this.WriteLog("OK - Salvataggio in file per trasmissione : "+sDataFile),
soundManager.play_1500_200();
},

GlsGeneral.prototype.AppendiRecordDistinta=function(sDataFile,sCodiceAutistaSelezionato){




sCodiceAutistaSelezionato=missing(sCodiceAutistaSelezionato)?"     ":

GlsUtil.RiempiZeroSx(sCodiceAutistaSelezionato,5);var


lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ",

sDataFile+=sCodiceAutistaSelezionato,


sDataFile+="  ";

var lNumRecords=settingsManager.getValue("lNumRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose();
},

GlsGeneral.prototype.AppendiRecordGP=function(sDataFile){var

lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";

var lNumRecordsGP=settingsManager.getValue("lNumRecordsGP");
lNumRecordsGP+=1,
settingsManager.setValue("lNumRecordsGP",lNumRecordsGP);

var fDatiGP=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDatiGP.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATIGP),
fDatiGP.DbTextAppend(sDataFile),
fDatiGP.DbTextClose();
},

GlsGeneral.prototype.FormatDataOra=function(dataora){

return GlsUtil.Mid(dataora,7,2)+":"+GlsUtil.Mid(dataora,9,2)+" "+GlsUtil.Mid(dataora,5,2)+"/"+GlsUtil.Mid(dataora,3,2)+"/"+GlsUtil.Mid(dataora,1,2);
},

GlsGeneral.prototype.IsCheckDigitOK=function(sped){var

tmpvar=0,
chkDigit=0,

res=!1;

chkDigit=parseInt(GlsUtil.Mid(sped,12,1),10);

for(var index=1;11>=index;index++)




tmpvar+=0==index%2?parseInt(GlsUtil.Mid(sped,index,1),10):3*parseInt(GlsUtil.Mid(sped,index,1),10);














return++tmpvar,tmpvar%=10,tmpvar=10-tmpvar,10<=tmpvar&&(tmpvar=0),tmpvar==chkDigit&&(res=!0),res;
},


GlsGeneral.prototype.DownloadFileNamexDatiMag=function(){var


sDestinationFile="tx",

iProgressivo=parseInt(settingsManager.getValue("iProgressivo"),10),

Now=getDateTimeObject();

























return sDestinationFile+=Now.day,sDestinationFile+=Now.month,sDestinationFile+=GlsUtil.RiempiZeroSx(settingsManager.getValue("iTerminale"),3),sDestinationFile+=settingsManager.getValue("strMacAddress"),sDestinationFile=sDestinationFile+"."+GlsUtil.RiempiZeroSx(iProgressivo,3)+"_"+Now.hours+Now.minutes+Now.seconds+Now.milliseconds,iProgressivo+=1,1e3===iProgressivo&&(iProgressivo=1),settingsManager.setValue("iProgressivo",iProgressivo),iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEPROGRESSIVO,iProgressivo),sDestinationFile;

},

GlsGeneral.prototype.AppendiRecordxMag=function(sDataFile){var

lun="     ",
alt="     ",
pro="     ",
progColli="  ",
totColli="  ";

sDataFile=sDataFile+"     "+alt+pro+progColli+totColli,


sDataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ";

var lNumRecordsMag=settingsManager.getValue("lNumRecordsMag");
lNumRecordsMag+=1,
settingsManager.setValue("lNumRecordsMag",lNumRecordsMag),

this.DataIcon(!0);
var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.MAG_TABELLADATI),
fDati.DbTextAppend(sDataFile),
fDati.DbTextClose(),

this.WriteLog("OK - Salvataggio in file per trasmissione : "+sDataFile);
},


GlsGeneral.prototype.DeleteTabelle=function(){






for(var


fileName,App=require("/lib/setup").App,basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),dir=Titanium.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.DATAPATH),fileList=dir.getDirectoryListing(),counter=0,ln=fileList.length;counter<ln;counter++)fileName=fileList[counter],

Titanium.Filesystem.getFile(basePath,glsGlobal.DATAPATH+fileName).exists()&&Titanium.Filesystem.getFile(basePath,glsGlobal.DATAPATH+fileName).isFile()&&
App.strStartsWith(fileName,"tab")&&(
Titanium.Filesystem.getFile(basePath,glsGlobal.DATAPATH+fileName).deleteFile(),
WriteLog("#### OK - Delete file "+fileName));



};



function isKeyOldExpired(typeKey){

var result=!1;

try{var

dir_cert=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppDataCert()),

expiration_key_old=Ti.Filesystem.getFile(dir_cert.nativePath,typeKey);

if(!expiration_key_old.exists())
return!1;



var dateExpiration=expiration_key_old.read().text;

if(""==dateExpiration)
return!1;



if(10!=dateExpiration.length)
return!1;


if(!1===isNumeric(dateExpiration))
return!1;var

day=GlsUtil.Left(dateExpiration,2),
month=GlsUtil.Mid(dateExpiration,3,2),
year="20"+GlsUtil.Mid(dateExpiration,5,2),

moment=require("libraries/moment/moment"),

now=moment().clone(),

_year=now.year(),
_month=now.month()+1,
_day=now.date(),

nowString=_year+"-"+_month+"-"+_day,
keyExpiredString=year+"-"+month+"-"+day;




if(Ti.API.info("OK - DATA ANDROID = "+nowString),Ti.API.info("OK - DATA FILE SCADENZA CERTIFICATO = "+keyExpiredString),!1===moment(keyExpiredString).isValid())
return!1;

if(moment(keyExpiredString).isSame(nowString))
return!0;

var condition=moment(nowString).isAfter(keyExpiredString);

result=condition;

}catch(exception){

}

return result;
}

GlsGeneral.prototype.getPathCertWs=function(){

var cert=null;


cert=isKeyOldExpired(glsGlobal.KEY_WS_OLD_EXPIRATION)?glsGlobal.CERT_WS_new:

glsGlobal.CERT_WS_old;


var key=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppDataCert(),cert);

if(key.exists())

return WriteLog("### 1 getPathCertWs: "+key.nativePath),key.nativePath;

var key2=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH,cert);return(

key2.exists()?(
WriteLog("### 2 getPathCertWs: "+key2.nativePath),
key2.nativePath):(

WriteLog("### 3 getPathCertWs: sectigo2022.cer"),
"sectigo2022.cer"));



},



GlsGeneral.prototype.getFrameDistinta=function(lblFrameDistinta){
if(7==lblFrameDistinta.length)
return"00000000000"+lblFrameDistinta;return(
8==lblFrameDistinta.length?
"0000000000"+lblFrameDistinta:
9==lblFrameDistinta.length?
"000000000"+lblFrameDistinta:void 0);

},


exports.createGlsGeneral=function(){
return new GlsGeneral;
};