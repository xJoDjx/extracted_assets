var settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
network=require("/gls_moduli/network").createNetworkManager(),
moment=require("libraries/moment/moment"),
objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),
androidUtils=require("ch.iconmedia.androidutils"),

objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),

GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),


baseUrl_SVIL="http://jenkins-slave-t.ad.gls-italy.com:5512",

baseUrl_TEST="http://jenkins-slave-t.ad.gls-italy.com:5512",
baseUrl_PROD="https://swd.gls-italy.com",

baseUrl="",

m_timeout=1e4,

debug=!0,

target="hw";

function missing(obj){
return obj===void 0||null===obj;
};

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};








function versionCompare(v1,v2,options){





function isValidPart(x){
return(lexicographical?/^\d+[A-Za-zαß]*$/:/^\d+[A-Za-zαß]?$/).test(x);
}var lexicographical=options&&options.lexicographical||!1,zeroExtend=options&&options.zeroExtend||!0,v1parts=(v1||"0").split("."),v2parts=(v2||"0").split(".");

if(!v1parts.every(isValidPart)||!v2parts.every(isValidPart))
return NaN;


if(zeroExtend){for(;
v1parts.length<v2parts.length;)v1parts.push("0");for(;
v2parts.length<v1parts.length;)v2parts.push("0");
}

lexicographical||(
v1parts=v1parts.map(function(x){
var match=/[A-Za-zαß]/.exec(x);
return+(match?x.replace(match[0],"."+x.charCodeAt(match.index)):x);
}),
v2parts=v2parts.map(function(x){
var match=/[A-Za-zαß]/.exec(x);
return+(match?x.replace(match[0],"."+x.charCodeAt(match.index)):x);
}));


for(var i=0;i<v1parts.length;++i){
if(v2parts.length==i)
return 1;


if(v1parts[i]==v2parts[i])
continue;else return(

v1parts[i]>v2parts[i]?
1:


-1);

}return(

v1parts.length==v2parts.length?



0:-1);
}



var GlsSoftwareDistribution=function(){

var sSede=settingsManager.getValue("sSede").toUpperCase();


baseUrl="Y"==objGlsUtil.Left(sSede,1)?baseUrl_TEST:


baseUrl_PROD,



Ti.App.Properties.hasProperty("SmartdriverBox")&&(
target="sa");


};


GlsSoftwareDistribution.prototype.getRules=function(onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/api/get_rules",

sendData={
idDispositivo:Ti.App.Properties.getString("UDID"),
siglaSede:settingsManager.getValue("sSede").toUpperCase(),
test:Ti.App.Properties.getBool("test_mode",!1),
target:target},


bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,


bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ getRules HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ getRules STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ getRules RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

minPackageVersionInfos=[];
if(!missing(result.minPackageVersion))
for(var counter=0,ln=result.minPackageVersion.length;counter<ln;counter++)
minPackageVersionInfos.push({
idApp:result.minPackageVersion[counter].idApp,
ver:result.minPackageVersion[counter].ver});var




rules={
aggiorna:!1,
chiedi:!1,
obbligatorio:result.obbligatorio,
batteryMin:result.batteryMin,
wifiMin:result.wifiMin,
updateFrom:result.updateFrom,
updateTo:result.updateTo,
maxNumRetries:result.maxNumRetries,
uniqueCode:result.uniqueCode,
minPackageVersion:minPackageVersionInfos},





inRange=!0;
if(""!=rules.updateFrom&&""!=rules.updateTo&&isNumeric(rules.updateFrom)&&isNumeric(rules.updateTo))

try
{var
moment=require("libraries/moment/moment"),

from=parseInt(rules.updateFrom),
to=parseInt(rules.updateTo),

now=moment().clone(),

_hour=now.hour(),

chk={
from:from,
to:to,
_hour:_hour};


_hour>=from&&_hour<=to?(
Ti.API.info("@@@ IN INTERVALLO AGGIORNAMENTO "+JSON.stringify(chk)),

inRange=!0):(

Ti.API.info("@@@ NON IN INTERVALLO AGGIORNAMENTO "+JSON.stringify(chk)),

inRange=!1);


}catch(ex){
inRange=!0;
}else



inRange=!0;


if(!0==inRange)


if(!0==rules.obbligatorio)
rules.aggiorna=!0,
rules.chiedi=!1;else
{
rules.aggiorna=!1,
rules.chiedi=!1,

isNumeric(rules.batteryMin)&&Titanium.Platform.batteryLevel>rules.batteryMin?(
rules.aggiorna=!0,
rules.chiedi=!0):
!isNumeric(rules.batteryMin)&&(
rules.aggiorna=!0,
rules.chiedi=!0);



var currentLevel=Ti.App.Properties.getString("wifiPower");

isNumeric(rules.wifiMin)?

-1==currentLevel||currentLevel>rules.wifiMin?(
rules.aggiorna=!0,
rules.chiedi=!0):(

rules.aggiorna=!1,
rules.chiedi=!1):(




rules.aggiorna=!0,
rules.chiedi=!0);


}



onSuccessCallback&&
onSuccessCallback(rules);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){

debug&&Ti.API.info("*****  error unknown in bnXhr "),

debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));


},

debug&&Ti.API.info("@@@@@@@  get_rules sendData is "+JSON.stringify(sendData)),

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));

},

GlsSoftwareDistribution.prototype.getMinVersion=function(onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/api/get_min_version",

sendData={
idDispositivo:Ti.App.Properties.getString("UDID"),
siglaSede:settingsManager.getValue("sSede").toUpperCase(),
idApp:Ti.App.id,
test:Ti.App.Properties.getBool("test_mode",!1),
target:target},


bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,


bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ getMinVersion HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ getMinVersion STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ getMinVersion RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

rules={
minVersion:result.minVersion,
min_ok:!0};


if(!missing(result.minVersion)){


var compare_status=versionCompare(Ti.App.version,result.minVersion);


rules.min_ok=!(compare_status!=NaN)||!!(

0<=compare_status);




}

onSuccessCallback&&
onSuccessCallback(rules);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){

debug&&Ti.API.info("*****  error unknown in bnXhr "),

debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));


},

debug&&Ti.API.info("@@@@@@@ getMinVersion URL TO CALL IS "+urlToCall),
debug&&Ti.API.info("@@@@@@@  getMinVersion sendData is "+JSON.stringify(sendData)),

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));

},

GlsSoftwareDistribution.prototype.confirmUpdate=function(onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/api/confirm_update",

sendData={
idDispositivo:Ti.App.Properties.getString("UDID"),
siglaSede:settingsManager.getValue("sSede").toUpperCase(),
test:Ti.App.Properties.getBool("test_mode",!1),
target:target},


bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,


bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ confirmUpdate HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ confirmUpdate STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ confirmUpdate RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

rules={
status:result.status};



onSuccessCallback&&
onSuccessCallback(rules);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){

debug&&Ti.API.info("*****  error unknown in bnXhr "),

debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));


},

debug&&Ti.API.info("@@@@@@@ confirmUpdate URL TO CALL IS "+urlToCall),
debug&&Ti.API.info("@@@@@@@  confirmUpdate sendData is "+JSON.stringify(sendData)),

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));

},

GlsSoftwareDistribution.prototype.hasRollback=function(onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/api/has_rollback",

sendData={
idDispositivo:Ti.App.Properties.getString("UDID"),
siglaSede:settingsManager.getValue("sSede").toUpperCase(),
test:Ti.App.Properties.getBool("test_mode",!1),
target:target},


bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,


bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ hasRollback HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ hasRollback STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ hasRollback RESPONSE IS "+this.responseText);





for(var result=JSON.parse(this.responseText),packageVersionInfos=[],counter=0,ln=result.packageVersion.length;counter<ln;counter++)
packageVersionInfos.push({
idApp:result.packageVersion[counter].idApp,
ver:result.packageVersion[counter].ver});



var rules={
packageVersion:packageVersionInfos};


onSuccessCallback&&
onSuccessCallback(rules);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){

debug&&Ti.API.info("*****  error unknown in bnXhr "),

debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));


},

debug&&Ti.API.info("@@@@@@@ hasRollback URL TO CALL IS "+urlToCall),
debug&&Ti.API.info("@@@@@@@  hasRollback sendData is "+JSON.stringify(sendData)),

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));

},

GlsSoftwareDistribution.prototype.confirmRollback=function(packages,onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/api/confirm_rollback",

sendData={
idDispositivo:Ti.App.Properties.getString("UDID"),
siglaSede:settingsManager.getValue("sSede").toUpperCase(),
packages:packages,
target:target},


bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,


bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ confirmRollback HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ confirmRollback STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ confirmRollback RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

rules={
status:result.status};


onSuccessCallback&&
onSuccessCallback(rules);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){

debug&&Ti.API.info("*****  error unknown in bnXhr "),

debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));


},

debug&&Ti.API.info("@@@@@@@ confirmRollback URL TO CALL IS "+urlToCall),
debug&&Ti.API.info("@@@@@@@  confirmRollback sendData is "+JSON.stringify(sendData)),

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));

},

GlsSoftwareDistribution.prototype.sendInventory=function(onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/api/send_inventory",

versione_firmware="",
modello="",
marca="",
versione_android="",
versione_commones="",

versione_autista="",
versione_magazzino="",
versione_csm="",
versione_viaggi="",
versione_dashboard="",
versione_secondScreen="",
versione_knox="";

try{
SystemInfo=androidUtils.getSystemInfo(),
versione_firmware=SystemInfo.VERSION_INCREMENTAL,
modello=SystemInfo.MODEL,
marca=SystemInfo.BRAND,
versione_android=SystemInfo.VERSION_RELEASE;
}catch(exception){
}

try{
PackageInfo=androidUtils.getPackageInfo("com.honeywell.tools.ezconfig"),
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_commones=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.glsautisti"),
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_autista=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.glsmagazzino"),
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_magazzino=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.glscsm"),
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_csm=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.glsviaggi"),
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_viaggi=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_dashboard=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
var PackageInfo=androidUtils.getPackageInfo("com.samsung.android.knox.containeragent");
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_knox=PackageInfo.VERSION_NAME);

}catch(exception){
}

try{
var PackageInfo=androidUtils.getPackageInfo("de.thecode.gls.secondscreen");
null!=PackageInfo&&"OK"==PackageInfo.PACKAGE_FOUND&&(
versione_secondScreen=PackageInfo.VERSION_NAME);

}catch(exception){
}var

sendData={
idDispositivo:Ti.App.Properties.getString("UDID"),
siglaSede:settingsManager.getValue("sSede").toUpperCase(),
codiceAutista:missing(settingsManager.getValue("iAutista"))||0==settingsManager.getValue("iAutista")?"":settingsManager.getValue("iAutista"),
numeroTerminale:settingsManager.getValue("iTerminale"),
numeroSerie:objDeviceInfo.getDeviceSerialNumber(),
macaddress:objDeviceInfo.getMacAddress().replace(/:/g,""),
numeroSerieSim:objDeviceInfo.getSIMSerialNumber(),
ipWifi:settingsManager.getValue("globalIPAddress"),
ipCellulare:androidUtils.getCellularIpAddress(),
wifiSsid:settingsManager.getValue("wifiLabel"),
simProvider:settingsManager.getValue("networkOperatorName"),
emergency:!0==settingsManager.getValue("sFlagEmergenza")?"S":"N",
shop:"Checked"===settingsManager.getValue("sFlagGlsShop")?"S":"N",
simPermanente:!0==settingsManager.getValue("sFlagAccessoConSim")?"S":"N",
marca:marca,
modello:modello,
serverEyeknow:settingsManager.getValue("sMyServerIPAddress"),
serverLms:settingsManager.getValue("GlsLmsAddress"),

startEyeknow:"",
stopEyeknow:"",

versioneAndroid:versione_android,
versioneFirmware:versione_firmware,
versioneKernel:versione_firmware,
versioneCommones:versione_commones,
versioneAppAutista:versione_autista,
versioneAppMagazzino:versione_magazzino,
versioneAppCsm:versione_csm,
versioneAppViaggi:versione_viaggi,
versioneDashboard:versione_dashboard,
versioneSecondscreen:versione_secondScreen,
versioneKnox:versione_knox},


bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,


bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ sendInventory HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ sendInventory STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ sendInventory RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

rules={
status:result.status};


onSuccessCallback&&
onSuccessCallback(rules);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){

debug&&Ti.API.info("*****  error unknown in bnXhr "),

debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));


},

debug&&Ti.API.info("@@@@@@@ sendInventory URL TO CALL IS "+urlToCall),
debug&&Ti.API.info("@@@@@@@  sendInventory sendData is "+JSON.stringify(sendData)),

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));

},


exports.createGlsSoftwareDistribution=function(){
return new GlsSoftwareDistribution;
};