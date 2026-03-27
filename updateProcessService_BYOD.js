var


GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
intentMgr=require("/gls_moduli/intentManager").createIntentManager(),
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
iniFileManager=require("/gls_moduli/libIniFile").createLibIniFileManager();
iniFileManager.forceInit(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+glsGlobal.INIFILENAME);var

network=require("/gls_moduli/network").createNetworkManager(),

statoConn=0,
stopCounter=0,


counter_limit=20;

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

function missing(obj){
return obj===void 0||null===obj;
};

function updateProcessStart(){

try{

if(Ti.App.Properties.hasProperty("updatingRicezioneProgramma"))

return void Ti.API.info("###########################    Stopping Update Process Service, waiting for user update manual check  ###########################");


if(Ti.App.Properties.hasProperty("updating"))

return void Ti.API.info("###########################    Stopping Update Process Service, waiting for app update process  ###########################");


Ti.API.info("###########################    updateProcessService   START   ###########################");

var stopCounter=settingsManager.getValue("stopUpdateCounter");(
missing(stopCounter)||""==stopCounter)&&(
stopCounter=counter_limit,
settingsManager.setValue("stopUpdateCounter",stopCounter));


var currentCounter=settingsManager.getValue("currentUpdateCounter");





if((missing(currentCounter)||""==currentCounter)&&(currentCounter=1,settingsManager.setValue("currentUpdateCounter",currentCounter)),parseInt(currentCounter)<parseInt(stopCounter))











return++currentCounter,settingsManager.setValue("currentUpdateCounter",currentCounter),Ti.API.info("###########################    updateProcessService   "+currentCounter+" di "+stopCounter+"  ###########################"),void("function"==typeof onCompletedCallback&&(Ti.API.info("###########################    updateProcessService   END   ###########################"),onCompletedCallback()));


Ti.API.info("###########################    esecuzione effettiva updateProcessService   "+currentCounter+" di "+stopCounter+"  ###########################"),


currentCounter=0,
settingsManager.setValue("currentUpdateCounter",currentCounter);var



lastDate=iniFileManager.readString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEDATACHKUPDATE),

now=getDateTimeObject(),

today="";




if(today=today.concat(now.year.toString(),now.month.toString(),now.day.toString(),now.hours.toString()),lastDate==today)








return Ti.API.info("###########################    updateProcessService controllo gi\xE0 eseguito per data  "+today+"\t ###########################"),void("function"==typeof onCompletedCallback&&(Ti.API.info("###########################    updateProcessService   END   ###########################"),onCompletedCallback()));







if("0.0.0.0"!=Ti.Platform.address&&!0===GlsUtil.IsWiFiNetwork()){var





packageName=Titanium.App.id,
baseUrl="";



if(!0==settingsManager.getValue("sFlagAccessoConSim")||!0==settingsManager.getValue("sFlagEmergenza"))

baseUrl="http://"+settingsManager.getValue("EmergencyServerIPAddress")+"/glsmobile_swd/";else

{

var ip=network.MyServerIPAddress(settingsManager.getValue("globalIPAddress"));

if("0.0.0.2"==ip)






return Ti.API.info("###########################   updateProcessService  PALMARE NON IN RETE   ###########################"),void("function"==typeof onCompletedCallback&&(Ti.API.info("###########################    updateProcessService   END   ###########################"),onCompletedCallback()));


baseUrl="http://"+network.MyServerIPAddress(settingsManager.getValue("globalIPAddress"))+"/glsmobile_swd/";


}var

packages_to_check=[],
packages_to_update=[],
packages_url_to_update=[];

packages_to_check.push(Titanium.App.id),
packages_to_check.push("com.glsitaly.glsautisti"),
packages_to_check.push("com.glsitaly.dashboard");var

counter=0,
currentApp_update=!1;

intentMgr.checkForUpdate(packages_to_check[0],baseUrl,function(response){

!0===response.updateAvailable?(
Ti.API.info("########## UPDATEPROCESS GLS UPDATE AVAILABLE FOR "+packages_to_check[0]),
packages_to_update.push(response.packageName),
packages_url_to_update.push(response.absoluteApkUrl),
packages_to_check[0]==packageName&&(
currentApp_update=!0)):


Ti.API.info("########## UPDATEPROCESS GLS UPDATE NOT AVAILABLE FOR "+packages_to_check[0]),


intentMgr.checkForUpdate(packages_to_check[1],baseUrl,function(response){

!0===response.updateAvailable?(
Ti.API.info("########## UPDATEPROCESS GLS UPDATE AVAILABLE FOR "+packages_to_check[1]),
packages_to_update.push(response.packageName),
packages_url_to_update.push(response.absoluteApkUrl),
packages_to_check[1]==packageName&&(
currentApp_update=!0)):


Ti.API.info("########## UPDATEPROCESS GLS UPDATE NOT AVAILABLE FOR "+packages_to_check[1]),


intentMgr.checkForUpdate(packages_to_check[2],baseUrl,function(response){














if(!0===response.updateAvailable?(Ti.API.info("########## UPDATEPROCESS GLS UPDATE AVAILABLE FOR "+packages_to_check[2]),packages_to_update.push(response.packageName),packages_url_to_update.push(response.absoluteApkUrl),packages_to_check[2]==packageName&&(currentApp_update=!0)):Ti.API.info("########## UPDATEPROCESS GLS UPDATE NOT AVAILABLE FOR "+packages_to_check[2]),0<packages_to_update.length){var

packageListCsv="",

autistiAppPackageName="com.glsitaly.glsautisti",
dashboardPackageName="com.glsitaly.dashboard";

-1<packages_to_update.indexOf(Titanium.App.id)&&(
""==packageListCsv?
packageListCsv=Titanium.App.id:

packageListCsv=packageListCsv+","+Titanium.App.id),



-1<packages_to_update.indexOf(autistiAppPackageName)&&(
""==packageListCsv?
packageListCsv=autistiAppPackageName:

packageListCsv=packageListCsv+","+autistiAppPackageName),



-1<packages_to_update.indexOf(dashboardPackageName)&&(
""==packageListCsv?
packageListCsv=dashboardPackageName:

packageListCsv=packageListCsv+","+dashboardPackageName);var




now=getDateTimeObject(),

today="";

today=today.concat(now.year.toString(),now.month.toString(),now.day.toString(),now.hours.toString()),


settingsManager.setValue("DataUltimoChkUpdate",today),
iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILEDATACHKUPDATE,today),



Ti.App.fireEvent("app:updateavailable",{
packages:packages_to_update,
packagesUrl:packages_url_to_update,
packageList:packageListCsv,
currentAppToUpdate:currentApp_update}),


Ti.API.info("########## UPDATEPROCESS GLS UPDATE AVAILABLE");

}else


Ti.API.info("########## UPDATEPROCESS GLS UPDATE NOT AVAILABLE");


"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    updateProcessService   END   ###########################"),
onCompletedCallback());


});

});

});


}else

Ti.API.info("###########################    updateProcessService   non in rete Wifi GLS  ###########################"),

"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    updateProcessService   END   ###########################"),
onCompletedCallback());




}catch(exception){
Ti.API.info("###########################    updateProcessService   exception  ###########################"),

"function"==typeof onCompletedCallback&&(
Ti.API.info("###########################    updateProcessService   END   ###########################"),
onCompletedCallback());

}

};

var onCompletedCallback=null;
exports.updateProcessStart=function(onFinished){return(

Ti.App.Properties.hasProperty("updating")?void
Ti.API.info("###########################    Stopping Update Process Service, waiting for app update process  ###########################"):void(



!0===Ti.App.Properties.getBool("autoUpdateEnabled")?(
onCompletedCallback=onFinished,

setTimeout(updateProcessStart,500)):(

onCompletedCallback=onFinished,
Ti.API.info("###########################    updateProcessService   disabled   ###########################"),

"function"==typeof onCompletedCallback&&
onCompletedCallback())));



};