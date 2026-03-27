var alarmModule=require("bencoding.alarmmanager"),
alarmManager=alarmModule.createAlarmManager(),
objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),

GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),

counter_limit=5;

function missing(obj){
return obj===void 0||null===obj;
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



if(Ti.API.info("###########################    Background Process Manager ---> called  ###########################"),Ti.App.Properties.hasProperty("exit"))
Ti.API.info("##### NO BACKGROUND SERVICE MANAGER FOR MAGAZZINO - exit occuring");else


if(!0===Ti.App.Properties.getBool("byod_release")){


if(!0){

var stopCounter=settingsManager.getValue("stopBYODCounter");(
missing(stopCounter)||""==stopCounter)&&(
stopCounter=counter_limit,
settingsManager.setValue("stopBYODCounter",stopCounter));


var currentCounter=settingsManager.getValue("currentBYODCounter");






if((missing(currentCounter)||""==currentCounter)&&(currentCounter=1,settingsManager.setValue("currentBYODCounter",currentCounter)),Ti.API.info("###########################    Controllo licenza BYOD "+currentCounter+" di "+stopCounter+"  ###########################"),parseInt(currentCounter)<parseInt(stopCounter))++

currentCounter,
settingsManager.setValue("currentBYODCounter",currentCounter);else








if(currentCounter=0,settingsManager.setValue("currentBYODCounter",currentCounter),Ti.App.Properties.hasProperty("SmartdriverBox")){



var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();

wsCaller.ws_pda_ping_async(function(info){


try{































return GlsGeneral.WriteLog("##### BackgroundServiceManager - response from ws_pda_ping_async - "+JSON.stringify(info)),void(null!=info&&null!=info&&""!==info?""===info[0]?(GlsGeneral.WriteLog("NOT OK - ws_pda_ping_async"),Ti.App.Properties.setInt("semaforo",0)):(result=JSON.parse(info[0]),!0==result.ws_Pda_PingResult?(GlsGeneral.WriteLog("OK - ws_pda_ping_async"),Ti.App.Properties.setInt("semaforo",1)):(GlsGeneral.WriteLog("NOT OK - ws_pda_ping_async"),Ti.App.Properties.setInt("semaforo",0))):(GlsGeneral.WriteLog("NOT OK - ws_pda_ping_async"),Ti.App.Properties.setInt("semaforo",0)));

}catch(exc){
GlsGeneral.WriteLog("###########################    EXCEPTION IN ws_pda_ping_async - "+exc.message);

}
});


}else if(Ti.App.Properties.hasProperty("smartdriver_easy")){





Ti.API.info("###########################    esecuzione effettiva controllo stato IMEI Smartdriver EASY  "+currentCounter+" di "+stopCounter+"  ###########################");

var wsCaller=require("/gls_moduli/byod_GlsWebService").createByodGlsWebService();


wsCaller.ws_smartdriverEasy_ControlloStato(
function(result){

Ti.App.Properties.setInt("semaforo",1),

Ti.API.info("@@@@@@@@ BACKGROUND SERVICE MANAGER - SmartdriverEasy INFO CONNESSIONE --> "+result);var

data=result.split("|"),

stato=data[0];

"0"===stato?(

Ti.API.info("########################### SMARTDRIVER EASY IMEI non presente ###########################"),
Ti.App.fireEvent("app:simnotvalid")):
"2"===stato?(

Ti.API.info("########################### SMARTDRIVER EASY IMEI sospesa MANUALMENTE ###########################"),
Ti.App.fireEvent("app:simnotvalid")):
"3"===stato?(

Ti.API.info("########################### SMARTDRIVER EASY IMEI sospesa AUTOMATICAMENTE ###########################"),
Ti.App.fireEvent("app:simnotvalid")):


Ti.API.info("########################### SMARTDRIVER EASY IMEI attiva ###########################");


},function(result){

Ti.App.Properties.setInt("semaforo",0),

Ti.API.info("@@@@@@@@ BACKGROUND SERVICE MANAGER - SmartdriverEasy NO CONNESSIONE");

});


}else;






}








if(GlsGeneral.WriteLog("###########################    Background Process Manager  for Non Honeywell devices  ###########################"),Ti.App.Properties.hasProperty("ASK_User_SIM_perm")||Ti.App.Properties.hasProperty("ASK_User_Server_Em"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user answer  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


if(Ti.App.Properties.hasProperty("skipEyeKnow"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user operation on ritiri or consegne data files  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


{

var settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager();

if(Ti.App.Properties.hasProperty("updating"))
Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for app update process  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


if(Ti.App.Properties.hasProperty("appUpdateMessage"))
Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for app update message answer from user  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else




if(""==settingsManager.getValue("sSede")||""==settingsManager.getValue("iTerminale"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user answer to sSede, iTerminale  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else




if(Ti.App.Properties.hasProperty("verificaSIM"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user Verifica SIM Test  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


{var

androidUtils=require("ch.iconmedia.androidutils"),
systemInfo=androidUtils.getSystemInfo();


GlsGeneral.WriteLog("###########################    Background Process Manager  for Non Honeywell devices --> START   ###########################"),
GlsGeneral.WriteLog("###########################    Background Process Manager - MAGAZZINO - MODELLO "+systemInfo.MODEL+"   ###########################"),
GlsGeneral.WriteLog("###########################    SEDE: "+settingsManager.getValue("sSede")+"   ###########################"),
GlsGeneral.WriteLog("###########################    TERMINALE: "+settingsManager.getValue("iTerminale")+"   ###########################");var


providerFromPhone=androidUtils.getNetworkOperatorName(),
IP=androidUtils.getCellularIpAddress();
GlsGeneral.WriteLog("###########################    MOBILE OPERATOR: "+providerFromPhone+"   ###########################"),
GlsGeneral.WriteLog("###########################    MOBILE IP: "+IP+"   ###########################"),
GlsGeneral.WriteLog("###########################    WIFI IP: "+Ti.Platform.address+"   ###########################");

try{var


dataSpoolerProcessMgr=require("dataSpoolerProcessService"),

updateProcessMgr=require("updateProcessService_BYOD");

"function"==typeof dataSpoolerProcessMgr.dataSpoolerProcessStart&&


dataSpoolerProcessMgr.dataSpoolerProcessStart(function(){return(

Ti.App.Properties.hasProperty("updating")?(
Ti.API.info("###########################    Stopping Background Process Manager, waiting for app update process  ###########################"),
alarmManager.cancelAlarmService(100),void

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0})):void




updateProcessMgr.updateProcessStart(function(){return(

Ti.App.Properties.hasProperty("updating")?(
Ti.API.info("###########################    Stopping Background Process Manager, waiting for app update process  ###########################"),
alarmManager.cancelAlarmService(100),void

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0})):void(




alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0}),


Ti.API.info("###########################    Background Process Manager  END   ###########################")));

}));

});



}catch(excp){

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0}),


Ti.API.info("###########################  MAGAZZINO BOX  Background Process Manager  exception !!!!!!   ###########################");
}

}





}


}else

if(Ti.App.Properties.hasProperty("ASK_User_SIM_perm")||Ti.App.Properties.hasProperty("ASK_User_Server_Em"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user answer  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


if(Ti.App.Properties.hasProperty("skipEyeKnow"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user operation on ritiri or consegne data files  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


{




var settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager();

if(Ti.App.Properties.hasProperty("updating"))
Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for app update process  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


if(Ti.App.Properties.hasProperty("appUpdateMessage"))
Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for app update message answer from user  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else




if(""==settingsManager.getValue("sSede")||""==settingsManager.getValue("iTerminale"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user answer to sSede, iTerminale  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else




if(Ti.App.Properties.hasProperty("verificaSIM"))

Ti.API.info("###########################    Background Process Manager  NOT STARTED, waiting for user Verifica SIM Test  ###########################"),

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0});else


{var

androidUtils=require("ch.iconmedia.androidutils"),
systemInfo=androidUtils.getSystemInfo();

GlsGeneral.WriteLog("###########################    Background Process Manager - MAGAZZINO - MODELLO "+systemInfo.MODEL+"   ###########################"),
GlsGeneral.WriteLog("###########################    Background Process Manager - MAGAZZINO - START   ###########################"),
GlsGeneral.WriteLog("###########################    SEDE: "+settingsManager.getValue("sSede")+"   ###########################"),
GlsGeneral.WriteLog("###########################    TERMINALE: "+settingsManager.getValue("iTerminale")+"   ###########################");var


providerFromPhone=androidUtils.getNetworkOperatorName(),
IP=androidUtils.getCellularIpAddress();
GlsGeneral.WriteLog("###########################    MOBILE OPERATOR: "+providerFromPhone+"   ###########################"),
GlsGeneral.WriteLog("###########################    MOBILE IP: "+IP+"   ###########################"),
GlsGeneral.WriteLog("###########################    WIFI IP: "+Ti.Platform.address+"   ###########################");

try{var
dataSpoolerProcessMgr=require("dataSpoolerProcessService"),

updateProcessMgr=require("updateProcessService");

"function"==typeof dataSpoolerProcessMgr.dataSpoolerProcessStart&&


dataSpoolerProcessMgr.dataSpoolerProcessStart(function(){return(

Ti.App.Properties.hasProperty("updating")?(
Ti.API.info("###########################    Stopping Background Process Manager, waiting for app update process  ###########################"),
alarmManager.cancelAlarmService(100),void

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0})):void




updateProcessMgr.updateProcessStart(function(){return(

Ti.App.Properties.hasProperty("updating")?(
Ti.API.info("###########################    Stopping Background Process Manager, waiting for app update process  ###########################"),
alarmManager.cancelAlarmService(100),void

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0})):void(




alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0}),


Ti.API.info("###########################    Background Process Manager  END   ###########################")));

}));

});



}catch(excp){

alarmManager.cancelAlarmService(100),

alarmManager.addAlarmService({

requestCode:100,
service:Ti.App.id+".BackgroundServiceManagerService",
minute:1,
interval:600000,
forceRestart:!0}),


Ti.API.info("###########################    Background Process Manager  exception !!!!!!   ###########################");
}

}





}