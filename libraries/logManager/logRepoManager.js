var
logManager=function(){

debugInfoEnabled&&
Ti.API.info("Starting to prepare log infrastructure");var

dataPath=basePath+Titanium.Filesystem.separator+App.glsGlobal.DIR_PROGRAMPATH,

data=Ti.Filesystem.getFile(dataPath);

data.exists()||
data.createDirectory();


},

App=require("/lib/setup").App,

basePath=App.getApplicationDataRootFolder(),

logMaxLength=10,
countFileToSend=3,
debugInfoEnabled=App.debugInfoEnabled,
logFile=App.glsGlobal.FILE_LOGFILE_NAME;






logManager.prototype.dispose=function(){


},











logManager.prototype.insertLog=function(logInfo){

var status=!1;

try{var
file=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+logFile),

json=[];

file.exists()&&(
json=JSON.parse(file.read().text)),


file=null,

json.push(logInfo);












var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+logFile);






if(fileToWrite.write(JSON.stringify(json)),App.isAndroid||(fileToWrite.remoteBackup=!1),json.length>logMaxLength){

var newName=new Date().getTime()+"_"+logFile;

fileToWrite.rename(newName);

}

status=!0;

}catch(exception){

debugInfoEnabled&&
Ti.API.info("Error while saving logs: "+exception.message);
}

return status;

},


exports.createLogManager=function(){
return new logManager;
};