var _=require("/lib/components/underscore")._,

App={
Debug:!1,

byod_release:!0,
byod_encryption:!1,
autoUpdateEnabled:!0,

iniSharingEnabled:!0,
debugInfoEnabled:!0,

useTestfairy:!1,
useOnlyPublicApn:!1,

network:require("/gls_moduli/network").createNetworkManager(),
localeManager:require("/libraries/localizationManager/internationalizationManager"),
iniFileManager:require("/gls_moduli/libIniFile").createLibIniFileManager(),
settingsManager:require("libraries/settingsManager/settingsManager").createSettingsManager(),
glsGlobal:require("/gls_globals/GlsGlobal").GlsGlobal,
depotDetailFadeTime:50,
depotDetailInitialOpacity:.3,
coverInitialOpacity:.4,
coverFadeTime:400,
isStringValid:function(value){





var reg=/^[A-Za-z0-9. ]*$/;

return reg.test(value);

},
playSound:function(soundname){var

soundfile=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+soundname,


sound=Ti.Media.createSound({
url:soundfile});



sound.play();

},
isDateOlder:function(date,offset){var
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
},

isHourOlder:function(date,offset){var
result=!1,

datePart=date.substring(6),
timePart=date.substring(0,5),

last=datePart,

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

lastString=last_year+"-"+last_month+"-"+last_day+" "+timePart,

lastStepDateMinutes=60*(1*offset),

lastStr=moment(lastString).add("m",lastStepDateMinutes).format("YYYY-MM-DD HH:mm"),

condition=moment(lastStr).isBefore(nowString);







return result=!!condition,result;
},
strStartsWith:function(str,prefix){
return 0===str.indexOf(prefix);
},
formatFloat:function(value,precision){

var tmp=parseFloat(value.toString().replace(",","."));

return tmp=tmp.toFixed(precision),tmp.replace(".",",");
},
padLeft:function(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
},
isNumeric:function(n){
return!isNaN(parseFloat(n))&&isFinite(n);
},
mainWindow:null,
isOnlyPortraitAllowed:function(){
return!1;
},
isProduction:function(){
return!0;
},
isPreview:function(){
return!0;
},
credential:function(){
var cred={
username:"",
password:""};










return App.isPreview()?(cred.username="service",cred.password="pwd09!"):(cred.username="service",cred.password="pwd09!"),cred;
},
toastNotification:function(message){
var toastNotification=Ti.UI.createNotification({
top:0,
height:40,
width:300,
message:message,
duration:Ti.UI.NOTIFICATION_DURATION_LONG});


toastNotification.show();
},
is_iOS7:function(){
return!("android"!==App.osname&&7>parseFloat(App.version));
},
missing:function(obj){
return obj===void 0||null===obj;
},
pixelsToDPUnits:function(ThePixels){return(
160<App.dpi?
ThePixels/(App.dpi/160):

ThePixels);
},
dpUnitsToPixels:function(TheDPUnits){return(
160<App.dpi?
TheDPUnits*(App.dpi/160):

TheDPUnits);
},
screen:{
height:Ti.Platform.displayCaps.platformHeight,
width:Ti.Platform.displayCaps.platformWidth},

ANIMATION_MODE_FADE:0,
ANIMATION_MODE_SLIDE:1,
menuMode:!1,
analytics:!1,
googleAnalytics:!1,
titaniumAnalytics:!1,
customAnalytics:!1,

googleAnalytics_tracker:"UA-82052385-1",
googleAnalytics_tracker_GLS:"UA-44028029-4",
remoteLog:!1,
isResuming:!1,
isFirstRun:!1,
osname:Ti.Platform.osname,
version:Ti.Platform.version,
dpi:Titanium.Platform.displayCaps.density,
startupLanguage:"",
currentLanguage:"IT"===Ti.Locale.currentLanguage.toUpperCase()?Ti.Locale.currentLanguage.toUpperCase():"EN",
getMonthName:function(month){

if(0>month&&11<month)
return"unknown";


if("IT"===App.currentLanguage){
var months=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];

return months[month];

}

var months=["january","february","march","april","may","june","july","august","september","october","november","december"];

return months[month];



},
getDayName:function(day){

if(0>day&&6<day)
return"unknown";


if("IT"===App.currentLanguage){
var weekdays=["domenica","luned\xEC","marted\xEC","mercoled\xEC","gioved\xEC","venerd\xEC","sabato"];

return weekdays[day];

}

var weekdays=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];

return weekdays[day];


},
enableDelay:100,
rotationEnabled:!1,
userID:Ti.Platform.username,
manufacturer:Ti.Platform.manufacturer.toLowerCase(),
model:Ti.Platform.model.toLowerCase(),
getAndroidAppData:function(){









try{
if("android"!==App.osname.toLowerCase())
throw"Function available only on Android!";


if("honeywell"==App.manufacturer&&("ct50"==App.model||"ct60"==App.model)){



var appData=Ti.App.Properties.getString("appData","");

if(""==appData||""!=appData&&!Ti.Filesystem.getFile(appData).exists()){var

basePath="",

pt="file:///storage";

if(Ti.Filesystem.getFile(pt).exists()){var


sdcardName="IPSM",

sdcard=Ti.Filesystem.getFile(pt+Ti.Filesystem.separator+"IPSM").nativePath,

newDir=Ti.Filesystem.getFile(sdcard+Ti.Filesystem.separator+"Android/data/"+Titanium.App.id);










return newDir.exists()||newDir.createDirectory(),basePath=sdcard+Ti.Filesystem.separator+"Android/data/"+Titanium.App.id,Ti.App.Properties.setString("appData",basePath),basePath;
}

alert("Contattare il supporto: memoria IPSM NON TROVATA");


}else


return appData;


}

var appData=Ti.App.Properties.getString("appData");

if(!appData){

if(Ti.Filesystem.isExternalStoragePresent()){

var hasStoragePermissions=Ti.Filesystem.hasStoragePermissions();

if(!0===hasStoragePermissions){

appData=Ti.Filesystem.externalStorageDirectory;

var fd=Ti.Filesystem.getFile(appData);













return fd.exists()?App.debugInfoEnabled&&Ti.API.info(appData+" already exists!"):fd.createDirectory(),appData=fd.nativePath,Ti.App.Properties.setString("appData",appData),appData;

}
var fd=Ti.Filesystem.getFile(Titanium.Filesystem.applicationDataDirectory);





return appData=fd.nativePath,Ti.App.Properties.setString("appData",appData),appData;



}

return Ti.API.info("Device doesn't support external storage or external storage device is not mounted!"),Titanium.Filesystem.applicationDataDirectory;

}


return App.debugInfoEnabled&&Ti.API.info("No need to set appData property. current appData (properties) = "+appData),appData;

}catch(exc){

return Ti.API.error("Exception in: "+exc),null;
}
},

getAndroidSdCardAppData:function(){

try{

if("android"!==App.osname.toLowerCase())
throw"Function available only on Android!";


if("honeywell"==App.manufacturer&&("ct50"==App.model||"ct60"==App.model)){var



basePath="",

pt="file:///storage";

if(Ti.Filesystem.getFile(pt).exists()){






for(var list=Ti.Filesystem.getFile(pt).getDirectoryListing(),sdcardName="",dolphinInternals=["IPSM","self","emulated","sdcard1"],counter=0,
ln=list.length;counter<ln;counter++)

if(-1==dolphinInternals.indexOf(list[counter])){
sdcardName=list[counter];
break;
}



if(""==sdcardName)




return Ti.API.error("Contattare il supporto: SDCARD NON TROVATA"),Ti.API.info("##########################################################  \tContattare il supporto: SDCARD NON TROVATA     ##########################################################"),"";var


sdcard=Ti.Filesystem.getFile(pt+Ti.Filesystem.separator+sdcardName).nativePath,

newDir=Ti.Filesystem.getFile(sdcard+Ti.Filesystem.separator+"Android/data/"+Titanium.App.id);







return newDir.exists()||newDir.createDirectory(),basePath=sdcard+Ti.Filesystem.separator+"Android/data/"+Titanium.App.id,basePath;



}


return alert("Contattare il supporto: SDCARD NON TROVATA"),"";

}

}catch(exc){

return Ti.API.error("Exception in: "+exc),"";
}
},

getAndroidINIAppData:function(){









try{
if("android"!==App.osname.toLowerCase())
throw"Function available only on Android!";


if("honeywell"==App.manufacturer&&("ct50"==App.model||"ct60"==App.model)){



var appINIData=Ti.App.Properties.getString("appINIData","");

if(""==appINIData||""!=appINIData&&!Ti.Filesystem.getFile(appINIData).exists()){var

basePath="",

pt="file:///storage";

if(Ti.Filesystem.getFile(pt).exists()){





for(var list=Ti.Filesystem.getFile(pt).getDirectoryListing(),sdcardName="",dolphinInternals=["IPSM","self","emulated"],counter=0,
ln=list.length;counter<ln;counter++)

if(-1==dolphinInternals.indexOf(list[counter])){
sdcardName=list[counter];
break;
}



if(""==sdcardName){







if(Ti.API.error("Contattare il supporto: SDCARD NON TROVATA"),!Ti.Filesystem.hasStoragePermissions()){

var fd=Ti.Filesystem.getFile(Titanium.Filesystem.applicationDataDirectory);

return fd.nativePath;

}

if(Ti.Filesystem.isExternalStoragePresent())

return Ti.Filesystem.externalStorageDirectory;



}else{var

sdcard=Ti.Filesystem.getFile(pt+Ti.Filesystem.separator+sdcardName).nativePath,

newDir=Ti.Filesystem.getFile(sdcard+Ti.Filesystem.separator+"GlsIni");











return newDir.exists()||newDir.createDirectory(),basePath=sdcard+Ti.Filesystem.separator+"GlsIni",Ti.App.Properties.setString("appINIData",basePath),basePath;

}

}else

alert("Contattare il supporto: SDCARD NON TROVATA");


}else



return appINIData;



}

var appINIData=Ti.App.Properties.getString("appINIData");

if(!appINIData){

if(Ti.Filesystem.isExternalStoragePresent()){

var hasStoragePermissions=Ti.Filesystem.hasStoragePermissions();

if(!0===hasStoragePermissions){

appINIData=Ti.Filesystem.externalStorageDirectory;

var fd=Ti.Filesystem.getFile(appINIData);













return fd.exists()?App.debugInfoEnabled&&Ti.API.info(appINIData+" already exists!"):fd.createDirectory(),appINIData=fd.nativePath,Ti.App.Properties.setString("appINIData",appINIData),appINIData;

}
var fd=Ti.Filesystem.getFile(Titanium.Filesystem.applicationDataDirectory);





return appINIData=fd.nativePath,Ti.App.Properties.setString("appINIData",appINIData),appINIData;



}

return Ti.API.info("Device doesn't support external storage or external storage device is not mounted!"),Titanium.Filesystem.applicationDataDirectory;

}


return App.debugInfoEnabled&&Ti.API.info("No need to set appINIData property. current appINIData (properties) = "+appINIData),appINIData;

}catch(exc){

return Ti.API.error("Exception in: "+exc),null;
}
},

getApplicationDataRootFolder:function(){return(
"android"==App.osname.toLowerCase()?
App.getAndroidappINIData():

Titanium.Filesystem.applicationCacheDirectory);

},
checkTablet:function(){

var platform=App.osname;return!(


"ipad"!==platform)||

"android"!==platform&&void 0;


},
createBaseControllerWindow:function(){var

vs=App.version.split("."),
major=parseInt(vs[0]),

self=null;





































































return"android"===Titanium.Platform.osname.toLowerCase()?(self=Ti.UI.createWindow({top:0,left:0,right:0,top:0,bottom:0,title:"",fullscreen:!0,modal:!1,exitOnClose:!1,backgroundColor:"black",statusBarStyle:0,keepScreenOn:!1}),self.addEventListener("androidvolup",function(e){return e.cancelBubble=!0,!1}),self.addEventListener("androidvoldown",function(e){return e.cancelBubble=!0,!1})):(self=Ti.UI.createWindow({top:0,left:0,right:0,top:0,bottom:0,fullscreen:"android"!==Titanium.Platform.osname.toLowerCase()&&!1,modal:"android"!==Titanium.Platform.osname.toLowerCase()&&!1,exitOnClose:!1,navBarHidden:!0,tabBarHidden:!0,backgroundColor:"black",statusBarStyle:"android"===App.osname?0:7>major?Titanium.UI.iPhone.StatusBar.DEFAULT:Titanium.UI.iOS.StatusBar.LIGHT_CONTENT}),App.checkTablet()?App.isPortrait()?self.width=Ti.Platform.displayCaps.platformWidth:self.width=Ti.Platform.displayCaps.platformHeight:self.orientationModes=[Ti.UI.PORTRAIT]),App.isAndroid&&(self.windowSoftInputMode=Ti.UI.Android.SOFT_INPUT_ADJUST_PAN),self;
},
isAndroidHttpsActive:!0,
getBaseUrl:function(){return(

App.isProduction()?

"https://webeyeknow.gls-italy.com:485/CT50":



"http://10.58.4.213");



},
isOnline:function(){
return Ti.Network.online;
},
formatDateTime:function(dateTimeObject){

var sep="/";return(

void 0===dateTimeObject.year||void 0===dateTimeObject.month||void 0===dateTimeObject.day||void 0===dateTimeObject.hours||void 0===dateTimeObject.minutes?
"":

dateTimeObject.day+"/"+dateTimeObject.month+"/"+dateTimeObject.year+" "+dateTimeObject.hours+":"+dateTimeObject.minutes);

},
getDateFromUnixTimestamp:function(timestamp){var
moment=require("libraries/moment/moment"),

dt=moment.unix(timestamp),

_year=dt.utc().year(),
_month=dt.utc().month()+1,
_day=dt.utc().date(),
_hour=dt.utc().hour(),
_minute=dt.utc().minute(),
_seconds=dt.utc().second();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute),


10>_seconds&&(
_seconds="0"+_seconds);


var dateString=_year+"-"+_month+"-"+_day+" "+_hour+":"+_minute+":"+_seconds;

return dateString;
},
getDateTimeObject:function(){var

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
},
getDate:function(){var
currentTime=new Date,
hours=currentTime.getHours(),
minutes=currentTime.getMinutes(),
seconds=currentTime.getSeconds(),
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),
milliseconds=currentTime.getMilliseconds();



















return 10>month&&(month="0"+month),10>day&&(day="0"+day),10>seconds&&(seconds="0"+seconds),10>minutes&&(minutes="0"+minutes),10>hours&&(hours="0"+hours),day+"/"+month+"/"+year+" - "+hours+"."+minutes;


},
getDateAAAAMMDD:function(){var
currentTime=new Date,
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear();









return 10>month&&(month="0"+month),10>day&&(day="0"+day),year+month+day;

},
getDateTime:function(separator){var

sep=separator||"-",

currentTime=new Date,
hours=currentTime.getHours(),
minutes=currentTime.getMinutes(),
seconds=currentTime.getSeconds(),
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),
milliseconds=currentTime.getMilliseconds();


















return 10>seconds&&(seconds="0"+seconds),10>minutes&&(minutes="0"+minutes),10>hours&&(hours="0"+hours),10>month&&(month="0"+month),10>day&&(day="0"+day),year+sep+month+sep+day+" "+hours+":"+minutes+":"+seconds;

},
getDateNoTime:function(separator){var

sep=separator||"-",

currentTime=new Date,
hours=currentTime.getHours(),
minutes=currentTime.getMinutes(),
seconds=currentTime.getSeconds(),
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),
milliseconds=currentTime.getMilliseconds();


















return 10>seconds&&(seconds="0"+seconds),10>minutes&&(minutes="0"+minutes),10>hours&&(hours="0"+hours),10>month&&(month="0"+month),10>day&&(day="0"+day),year+sep+month+sep+day+" 00:00:00";

},
isPortrait:function(){
return App.isOnlyPortraitAllowed()||Ti.Platform.displayCaps.platformHeight>Ti.Platform.displayCaps.platformWidth;
},
isiOS:"ios"===Ti.Platform.name.toLowerCase()||"iphone os"===Ti.Platform.name.toLowerCase()||"iphone"===Ti.Platform.osname.toLowerCase()||"ipad"===Ti.Platform.osname.toLowerCase(),
isiPhone:"iPhone OS"===Ti.Platform.name||"iphone"===Ti.Platform.osname,
isiPhone5:568==Ti.Platform.displayCaps.platformHeight,
isiPhone6:667==Ti.Platform.displayCaps.platformHeight,
isiPhone6Plus:736==Ti.Platform.displayCaps.platformHeight,
isAndroid:"android"===Ti.Platform.name,
UI:{
extend:function(obj){
_(this).extend(obj);
}},

DB:{
extend:function(obj){
_(this).extend(obj);
}},

createController:function(filename,win,opts){
var c=require(filename).controller;
return new c(win,filename,opts);
},
createModel:function(filename,db){
var c=require(filename).model;
return new c(db);
}};


module.exports.App=App;