var IntentManager=function(){

},

App=require("/lib/setup").App,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();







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



IntentManager.prototype.startAutoinstall=function(){
var intent=Ti.Android.createBroadcastIntent({


action:"com.honeywell.autoinstall.intent.action.INSTALL"});



try{
Ti.API.info("@@@@@@@@@@@@@@@ SENDING broadcast for startAutoinstall  @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),
App.UI.navController.getCurrentWindowRef().getActivity().sendBroadcast(intent),
Ti.API.info("@@@@@@@@@@@@@@@ SENT broadcast for startAutoinstall  @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM startAutoinstall  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},



IntentManager.prototype.IsUniqueIDDashboard=function(){var

androidUtils=require("ch.iconmedia.androidutils"),
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
dashboard_version=PackageInfo.VERSION_NAME,

compare_status=versionCompare(dashboard_version,"1.8.2");return!!(

0<compare_status);




},


IntentManager.prototype.getDeviceUniqueID=function(onResultCallback,win){var

androidUtils=require("ch.iconmedia.androidutils"),
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
dashboard_version=PackageInfo.VERSION_NAME,

compare_status=versionCompare(dashboard_version,"1.8.2");



if(Ti.API.info("@@@@@@@@@@@@@@@ DASHBOARD VERSION "+dashboard_version+" AND compare status "+compare_status),0>compare_status)



return Ti.API.info("@@@@@@@@@@@@@@@ NO UNIQUE ID IN CURRENT DASHBOARD VERSION "),void onResultCallback("");


var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","get_device_unique_id");

try{

var window=null;



window=App.missing(win)?App.UI.navController.getCurrentWindowRef():win,


Ti.API.info("@@@@@@@@@@@@@@@ CALLING getDeviceUniqueID @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),


window.getActivity().startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getDeviceUniqueID @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.debug(e);
}
},







IntentManager.prototype.setWiFiAutoFrequency=function(){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","wifi_set_frequency_band_auto_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setWiFiAutoFrequency  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setWiFi5GHzFrequency=function(){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","wifi_set_frequency_band_5ghz_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setWiFi5GHzFrequency  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setWiFi2GHzFrequency=function(){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","wifi_set_frequency_band_2ghz_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setWiFi2GHzFrequency  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},





IntentManager.prototype.setRestartApp=function(){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","relaunch_autisti");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setRestartApp  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setTerminalId=function(terminalID){

try{

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_terminal_id_set"),
intent.putExtra("terminalId",terminalID),

Ti.Android.rootActivity.startActivity(intent);

}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setTerminalId  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setEmergencyFtpSet=function(host,port,dir,username,password){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_emergency_ftp_set"),
intent.putExtra("host",host),
intent.putExtra("port",port),
intent.putExtra("remoteDir",dir),
intent.putExtra("username",username),
intent.putExtra("password",password);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setEmergencyFtpSet  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setEmergencyFtpReset=function(){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_emergency_ftp_reset");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setEmergencyFTPReset  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setPropertyByActivity=function(act,property_value){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CALL setPropertyByActivity - poperty:"+property_value),

intent.putExtra("method","settings_set_property"),
intent.putExtra("property",property_value);

try{
act.startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setProperty  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.setProperty=function(property_value){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


GlsGeneral.WriteLog("----------->>>>>>> @@@@@@@ CALL setProperty - poperty:"+property_value),

intent.putExtra("method","settings_set_property"),
intent.putExtra("property",property_value);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setProperty  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.IsNtpDashboard=function(){var

androidUtils=require("ch.iconmedia.androidutils"),
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
dashboard_version=PackageInfo.VERSION_NAME,

compare_status=versionCompare(dashboard_version,"1.7.1");return!!(

0<compare_status);




},

IntentManager.prototype.getTestMode=function(onResultCallback,win){var

androidUtils=require("ch.iconmedia.androidutils"),
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
dashboard_version=PackageInfo.VERSION_NAME,

compare_status=versionCompare(dashboard_version,"1.5.7");



if(Ti.API.info("@@@@@@@@@@@@@@@ DASHBOARD VERSION "+dashboard_version+" AND compare status "+compare_status),0>compare_status)



return Ti.API.info("@@@@@@@@@@@@@@@ NO TEST MODE IN CURRENT DASHBOARD VERSION "),void onResultCallback(!1);


var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","get_test_mode");

try{

var window=null;



window=App.missing(win)?App.UI.navController.getCurrentWindowRef():win,


Ti.API.info("@@@@@@@@@@@@@@@ CALLING getTestMode @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),


window.getActivity().startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getTestMode @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getBooleanExtra("result",!1);

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.getPropertyByActivity=function(act,onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_get_property");

try{
Ti.API.info("### PRIMA DI getPropertyByActivity"),
act.startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getPropertyByActivity @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.info("### EXCEPTION IN getPropertyByActivity "+JSON.stringify(e));
}

},

IntentManager.prototype.getProperty=function(win,onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_get_property");

try{

win.getActivity().startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getProperty @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.setSamsungDateAndTime=function(year,month,day,hour,minute,second){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_datetime_set"),
intent.putExtra("year",year),
intent.putExtra("month",month),
intent.putExtra("day",day),
intent.putExtra("hour",hour),
intent.putExtra("minute",minute),
intent.putExtra("second",second);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);
}

},


IntentManager.prototype.getSamsungDeviceSerialNumberByActivity=function(act,onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","get_samsung_device_serial");

try{
Ti.API.info("### PRIMA DI getSamsungDeviceSerialNumberByActivity"),
act.startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getSamsungDeviceSerialNumberByActivity @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.info("### EXCEPTION IN getSamsungDeviceSerialNumberByActivity "+JSON.stringify(e)),
onResultCallback(null);
}

},


IntentManager.prototype.getSamsungSIMSerialNumberByActivity=function(act,onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","get_samsung_sim_serial");

try{
Ti.API.info("### PRIMA DI getSamsungSIMSerialNumberByActivity"),
act.startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getSamsungSIMSerialNumberByActivity @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.info("### EXCEPTION IN getSamsungSIMSerialNumberByActivity "+JSON.stringify(e));
}

},


IntentManager.prototype.setEmergencyUrl=function(emergencyUrl){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_emergency_catalog_baseurl_set"),
intent.putExtra("emergencyUrl",emergencyUrl);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM setEmergencyUrl  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},

IntentManager.prototype.resetEmergencyUrl=function(){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_emergency_catalog_baseurl_reset");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM resetEmergencyUrl  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

}

},






IntentManager.prototype.checkForUpdate=function(packageName,baseUrl,onResultCallback){var

result={
displayName:"",
packageName:"",
packageVersion:"",
currentlyInstalledPackageVersion:"",
absoluteApkUrl:"",
catalogItemAction:"",
updateAvailable:!1},


intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardCatalogHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","catalogItemForPackageName"),
intent.putExtra("packageName",packageName),
intent.putExtra("baseUrl",baseUrl),

Ti.API.info("@@@@@@@@@@@@@@@ CALLING  catalogItemForPackageName with baseUrl "+baseUrl+"@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

try{

App.UI.navController.getCurrentWindowRef().getActivity().startActivityForResult(intent,function(response){

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM catalogItemForPackageName @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");



try{

response.intent&&(

result.displayName=response.intent.getStringExtra("displayName"),
result.packageName=response.intent.getStringExtra("packageName"),
result.packageVersion=response.intent.getStringExtra("packageVersion"),
result.currentlyInstalledPackageVersion=response.intent.getStringExtra("currentlyInstalledPackageVersion"),
result.absoluteApkUrl=response.intent.getStringExtra("absoluteApkUrl"),
result.catalogItemAction=response.intent.getStringExtra("catalogItemAction"),(

"INSTALL"==result.catalogItemAction||"UPDATE"==result.catalogItemAction)&&
result.packageVersion>result.currentlyInstalledPackageVersion&&(
result.updateAvailable=!0));




}catch(excp){

Ti.API.debug(excp);
}

"function"==typeof onResultCallback&&
onResultCallback(result);


});

}catch(e){

Ti.API.debug(e);
}

},

IntentManager.prototype.checkForUpdateBackground=function(win,packageName,baseUrl,onResultCallback){var

result={
displayName:"",
packageName:"",
packageVersion:"",
currentlyInstalledPackageVersion:"",
absoluteApkUrl:"",
catalogItemAction:"",
updateAvailable:!1},


intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardCatalogHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","catalogItemForPackageName"),
intent.putExtra("packageName",packageName),
intent.putExtra("baseUrl",baseUrl),

Ti.API.info("@@@@@@@@@@@@@@@ CALLING  catalogItemForPackageName with baseUrl "+baseUrl+"@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

try{

win.getActivity().startActivityForResult(intent,function(response){

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM catalogItemForPackageName @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");



try{

response.intent&&(

result.displayName=response.intent.getStringExtra("displayName"),
result.packageName=response.intent.getStringExtra("packageName"),
result.packageVersion=response.intent.getStringExtra("packageVersion"),
result.currentlyInstalledPackageVersion=response.intent.getStringExtra("currentlyInstalledPackageVersion"),
result.absoluteApkUrl=response.intent.getStringExtra("absoluteApkUrl"),
result.catalogItemAction=response.intent.getStringExtra("catalogItemAction"),(

"INSTALL"==result.catalogItemAction||"UPDATE"==result.catalogItemAction)&&
result.packageVersion>result.currentlyInstalledPackageVersion&&(
result.updateAvailable=!0));




}catch(excp){

Ti.API.debug(excp);
}

"function"==typeof onResultCallback&&
onResultCallback(result);


});

}catch(e){

Ti.API.debug(e);
}

},



IntentManager.prototype.startProvisionInstall=function(packageNameList){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","provision"),
intent.putExtra("packageNameListCsv",packageNameList),

Ti.API.info("@@@@@@@@@@@@@@@ ASKING PROVISION FOR package list "+packageNameList+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

try{

App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.requestUpdate=function(absoluteApkUrl,packageName,onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardCatalogHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","downloadApkWithAbsoluteApkUrl"),
intent.putExtra("absoluteApkUrl",absoluteApkUrl),
intent.putExtra("packageName",packageName);

try{

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM downloadApkWithAbsoluteApkUrl with url "+absoluteApkUrl+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),

App.UI.navController.getCurrentWindowRef().getActivity().startActivityForResult(intent,function(response){

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM downloadApkWithAbsoluteApkUrl @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),

"function"==typeof onResultCallback&&
onResultCallback(response);


});

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.requestUpdateBackground=function(win,absoluteApkUrl,packageName,onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardCatalogHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","downloadApkWithAbsoluteApkUrl"),
intent.putExtra("absoluteApkUrl",absoluteApkUrl),
intent.putExtra("packageName",packageName);

try{

Ti.API.info("@@@@@@@@@@@@@@@ ASKING FOR downloadApkWithAbsoluteApkUrl with url "+absoluteApkUrl+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),

win.getActivity().startActivityForResult(intent,function(response){

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM downloadApkWithAbsoluteApkUrl @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),

response&&
Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),

"function"==typeof onResultCallback&&
onResultCallback(response);


});

}catch(e){
Ti.API.info("@@@@@@@@@@@@@@@ EXCEPTION FROM requestUpdateBackground  "+e.message+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),

"function"==typeof onResultCallback&&
onResultCallback(response);

}

},

IntentManager.prototype.startRollback=function(packageNameList,onResultCallback){var

androidUtils=require("ch.iconmedia.androidutils"),
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
dashboard_version=PackageInfo.VERSION_NAME,

compare_status=versionCompare(dashboard_version,"1.8.2");



if(Ti.API.info("@@@@@@@@@@@@@@@ DASHBOARD VERSION "+dashboard_version+" AND compare status "+compare_status),0>compare_status)



return Ti.API.info("@@@@@@@@@@@@@@@ NO ROLLBACK IN CURRENT DASHBOARD VERSION "),void onResultCallback("");


var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","rollback"),
intent.putExtra("packageNameListCsv",packageNameList),

Ti.API.info("@@@@@@@@@@@@@@@ ASKING ROLLBACK FOR package list "+packageNameList+" @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@");

try{


App.UI.navController.getCurrentWindowRef().getActivity().startActivityForResult(intent,function(response){

if(response.intent){

var result=response.intent.getStringExtra("result");

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM rollback "+result+"    @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),


"function"==typeof onResultCallback&&
onResultCallback(result);


}else

Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM rollback empty    @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),

"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.debug(e);
}
},



IntentManager.prototype.importWiFiConfig=function(){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","config_wifi_gls_xml");

try{

App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.setWiFiConnection=function(ssidName){var

wifi_method="wifi_create_gls_",

new_dashboard=!1;















































if("glssedewlan2"===ssidName?(wifi_method+="wpa2_sede_api",new_dashboard=!0):"glscswlan2"===ssidName?(wifi_method+="wpa2_cdm_api",new_dashboard=!0):"glsitalywlan2"===ssidName?(wifi_method+="wpa2_italy_api",new_dashboard=!0):"glscspluswlan2"===ssidName?(wifi_method+="wpa2_csplus_api",new_dashboard=!0):"apwsymbol3090"===ssidName?wifi_method+="wpa_apwsymbol3090_api":"apwsymbol3090cs"===ssidName?wifi_method+="wpa_apwsymbol3090cs_api":"apwsymbol3090it"===ssidName?wifi_method+="wpa_apwsymbol3090it_api":"apwsymbol3090itW"===ssidName?wifi_method+="wep_apwsymbol3090itW_api":"apwsymbol3090itWCSM"===ssidName?wifi_method+="wep_apwsymbol3090itWCSM_api":"apwsymbol3090itWGLS"===ssidName?wifi_method+="wep_apwsymbol3090itWGLS_api":"apwsymbol3090itWTEST"===ssidName?wifi_method+="wep_apwsymbol3090itWTEST_api":"apwsymbol3090csplus"===ssidName?wifi_method+="wpa_apwsymbol3090csplus_api":void 0,!0===new_dashboard){var


androidUtils=require("ch.iconmedia.androidutils"),
PackageInfo=androidUtils.getPackageInfo("com.glsitaly.dashboard"),
dashboard_version=PackageInfo.VERSION_NAME,

compare_status=versionCompare(dashboard_version,"1.5.8");



if(Ti.API.info("@@@@@@@@@@@@@@@ DASHBOARD VERSION "+dashboard_version+" AND compare status "+compare_status),0>compare_status)

return void Ti.API.info("@@@@@@@@@@@@@@@ NO WPA2 WIFI CONNECTION IN CURRENT DASHBOARD VERSION ");


}

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method",wifi_method);

try{

App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.getConnectionStats=function(onResultCallback,win){var

result={
connectedSSID:"",
networkOperatorName:"",
wifiSignalLevelPercent:"",
lteSignalLevelPercent:""},


androidUtils=require("ch.iconmedia.androidutils");



















return result.connectedSSID=androidUtils.getActiveWiFiSSID(),result.networkOperatorName=androidUtils.getNetworkOperatorName(),""==result.networkOperatorName&&(result.networkOperatorName=androidUtils.getSIMOperatorName()),result.wifiSignalLevelPercent=androidUtils.getActiveWiFiSignalLevel(),result.lteSignalLevelPercent=androidUtils.getSIMSignalPower(),App.missing(result.connectedSSID)||(result.connectedSSID=result.connectedSSID.replace(/"/g,"")),Ti.API.info("@@@@ CONNECTIONSTATS \t"+JSON.stringify(result)),void("function"==typeof onResultCallback&&onResultCallback(result));





















































},

IntentManager.prototype.setFlightModeOn=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","flightmode_on_xml");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.signalExitForActivity=function(activity){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_goto_autisti_on_reboot_off");

try{
activity.startActivity(intent);
}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.signalExit=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","settings_goto_autisti_on_reboot_off");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.setFlightModeOff=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","flightmode_off_xml");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.setWiFiOn=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","wifi_on_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.setWiFiOff=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","wifi_off_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.setBTOn=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","bluetooth_on_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.setBTOff=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","bluetooth_off_api");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}

},

IntentManager.prototype.rebootService=function(onResultCallback){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.serviceapp",
className:"com.glsitaly.serviceapp.GlsServiceAppIntentService",
action:"com.glsitaly.serviceapp.action.REBOOT"});


try{
Ti.Android.startService(intent);

}catch(e){
Ti.API.debug(e);
}
},

IntentManager.prototype.reboot=function(onResultCallback){
var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","reboot_sa");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);

}
},

IntentManager.prototype.setDateAndTimeService=function(isoDateTime){var

intent=Ti.Android.createIntent({
packageName:"com.glsitaly.serviceapp",
className:"com.glsitaly.serviceapp.GlsServiceAppIntentService",
action:"com.glsitaly.serviceapp.action.SET_CLOCK"}),


isotime=isoDateTime;


intent.putExtra("com.glsitaly.serviceapp.action.SET_CLOCK.extra.ISOTIME",isotime);

try{
Ti.Android.startService(intent);
}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.setDateAndTime=function(isoDateTime){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","setclock_sa"),
intent.putExtra("isotime",isoDateTime);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.changeAPN=function(apn,onChangeCallback){

if(App.missing(apn)||""==apn)





return void("function"==typeof onChangeCallback&&onChangeCallback());


if(!0===App.byod_release)





return void("function"==typeof onChangeCallback&&onChangeCallback());


var apn_method="";


"tim_priv"===apn?
apn_method=!0===App.useOnlyPublicApn?"config_apn_tim_pub_xml":"config_apn_tim_priv_xml":

"tim_pub"===apn?
apn_method="config_apn_tim_pub_xml":

"voda_priv"===apn?
apn_method=!0===App.useOnlyPublicApn?"config_apn_voda_pub_xml":"config_apn_voda_priv_xml":

"voda_pub"===apn?
apn_method="config_apn_voda_pub_xml":

"wind_priv"===apn?
apn_method=!0===App.useOnlyPublicApn?"config_apn_wind_pub_xml":"config_apn_wind_priv_xml":

"wind_pub"===apn?
apn_method="config_apn_wind_pub_xml":void 0;




Ti.API.info("#########  --> into changeAPN to "+apn_method);

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method",apn_method);

try{

App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);

}catch(e){
Ti.API.debug(e);
}

"function"==typeof onChangeCallback&&
onChangeCallback();


},

IntentManager.prototype.mobileDataOnService=function(){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.serviceapp",
className:"com.glsitaly.serviceapp.GlsServiceAppIntentService",
action:"com.glsitaly.serviceapp.action.ACTION_MOBILE_DATA_ENABLE"});


try{
Ti.Android.startService(intent);

}catch(e){
Ti.API.debug(e);
}
},

IntentManager.prototype.mobileDataOffService=function(){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.serviceapp",
className:"com.glsitaly.serviceapp.GlsServiceAppIntentService",
action:"com.glsitaly.serviceapp.action.ACTION_MOBILE_DATA_DISABLE"});


try{
Ti.Android.startService(intent);

}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.mobileDataOn=function(){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","mobile_data_on_sa");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);
}
},

IntentManager.prototype.mobileDataOff=function(){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","mobile_data_off_sa");

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);
}

},

IntentManager.prototype.launchApp=function(m_package){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","perform_launch_app"),
intent.putExtra("package",m_package);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);
}

},


IntentManager.prototype.resetApp=function(m_package){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","perform_reset_app"),
intent.putExtra("package",m_package);

try{
App.UI.navController.getCurrentWindowRef().getActivity().startActivity(intent);
}catch(e){
Ti.API.debug(e);
}

},



IntentManager.prototype.getMacAddressKnox=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","get_macaddress_knox");

try{

Ti.API.info("### PRIMA DI getPropertyByActivity");

var window=App.UI.navController.getCurrentWindowRef();

window.getActivity().startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getPropertyByActivity @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.info("### EXCEPTION IN getPropertyByActivity "+JSON.stringify(e));
}

},

IntentManager.prototype.getMacAddressBluetooth=function(onResultCallback){

var intent=Ti.Android.createIntent({
packageName:"com.glsitaly.dashboard",
className:"com.glsitaly.dashboard.activity.GlsDashboardHiddenActivity",
action:"android.intent.action.MAIN"});


intent.putExtra("method","get_macaddress_bluetooth");

try{

Ti.API.info("### PRIMA DI getPropertyByActivity");

var window=App.UI.navController.getCurrentWindowRef();

window.getActivity().startActivityForResult(intent,function(response){






if(Ti.API.info("@@@@@@@@@@@@@@@ RESPONSE FROM getPropertyByActivity @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@"),response&&Ti.API.info("@@@@@@@ --> "+JSON.stringify(response)),response.intent){

var result=response.intent.getStringExtra("result");

"function"==typeof onResultCallback&&
onResultCallback(result);


}else
"function"==typeof onResultCallback&&
onResultCallback("");



});

}catch(e){
Ti.API.info("### EXCEPTION IN getPropertyByActivity "+JSON.stringify(e));
}

},


exports.createIntentManager=function(){
return new IntentManager;
};