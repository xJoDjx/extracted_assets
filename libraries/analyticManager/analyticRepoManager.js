var
analyticManager=function(){




if(debugInfoEnabled&&Ti.API.info("Starting to prepare analytic infrastructure"),!0===custom_analytics){var
dataPath=basePath+Titanium.Filesystem.separator+"data",

data=Ti.Filesystem.getFile(dataPath);

data.exists()||
data.createDirectory();

}





!0===App.googleAnalytics&&""!==App.googleAnalytics_tracker&&(

ga=require("ti.ga"),

ga.setDebug(!1),


ga.setDispatchInterval(15),

tracker=ga.createTracker({
trackingId:App.googleAnalytics_tracker,
useSecure:!0,
debug:!1}),


tracker.startSession()),




!0===App.titaniumAnalytics;



},

App=require("/lib/setup").App,

ga=null,
tracker=null,

basePath=App.getApplicationDataRootFolder(),

tracingMaxLength=10,
countFileToSend=3,
debugInfoEnabled=App.debugInfoEnabled,
analyticFile="analytic.json",

custom_analytics=App.customAnalytics,
google_analytics=App.googleAnalytics,
titanium_analytics=App.titaniumAnalytics;



function sendToServer(analytics,fileList,baseUrl,username,password){

if(!1!==custom_analytics){var



cookieManager=require("libraries/apiCommands/authCookie"),
analyticUploader=require("libraries/apiCommands/uploadAnalytics"),
dev_id=require("libraries/deviceID/deviceIDManager").getDeviceID();

cookieManager.obtainAuthCookie(baseUrl,username,password,function(response){var

authCookie=response.cookie,
sessionToken=response.token;

analyticUploader.uploadAnalytics(baseUrl,authCookie,sessionToken,dev_id,analytics,function(response){

if("SUCCESS"===response.status)



for(var

file,counter=0,lng=fileList.length;counter<lng;counter++)file=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+"data"+Titanium.Filesystem.separator+fileList[counter]),

file.exists()&&
file.deleteFile(),


file=null;




},function(errorMessage){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" error on analytic upload: "+errorMessage);
},function(message){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" analytic upload progress: "+message);
});

},function(errorMessage){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" error on auth upload: "+errorMessage);
},function(message){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" auth progress: "+message);
})}

};

function sendToServerBulk(fileList,onSuccess,onError,baseUrl,username,password,authCookie,sessionToken){













function processQueue(response){

if("undefined"!=typeof response)

if("SUCCESS"===response.status){

var file=Ti.Filesystem.getFile(fileList[fileIndex-1]);

file.exists()&&
file.deleteFile(),


file=null;

}else

onError&&
onError();




if(fileIndex<fileList.length){var

file=Ti.Filesystem.getFile(fileArray[fileIndex]),

analytics=[];

file.exists()&&(
analytics=JSON.parse(file.read().text)),


file=null;

var analyticUploader=require("libraries/apiCommands/uploadAnalytics");
analyticUploader.uploadAnalytics(baseUrl,_authCookie,_sessionToken,dev_id,analytics,processQueue,function(errorMessage){

debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" error on analytics upload: "+errorMessage),

onError&&
onError();

},function(message){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" analytics upload progress: "+message);
}),

fileIndex++;

}else

onSuccess&&
onSuccess();


}if(!1!==custom_analytics){var _authCookie,_sessionToken,cookieManager=require("libraries/apiCommands/authCookie"),fileIndex=0,dev_id=require("libraries/deviceID/deviceIDManager").getDeviceID();

"undefined"!=typeof authCookie&&null!==authCookie&&"undefined"!=typeof sessionToken&&null!==sessionToken?(

_authCookie=authCookie,
_sessionToken=sessionToken,

processQueue()):



cookieManager.obtainAuthCookie(baseUrl,username,password,function(response){

_authCookie=response.cookie,
_sessionToken=response.token,

processQueue();

},function(errorMessage){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" error on auth upload: "+errorMessage);
},function(message){
debugInfoEnabled&&
Ti.API.info("***** "+getDate()+" auth progress: "+message);
})}



};







analyticManager.prototype.dispose=function(){


},

analyticManager.prototype.insertAnalytic_event=function(analytic_info){

!0!==App.googleAnalytics||



App.missing(analytic_info.operation)||

tracker.addEvent({
category:analytic_info.screen,
action:analytic_info.operation+(App.missing(analytic_info.value)||""===analytic_info.value||"0"==analytic_info.value?"":"."+analytic_info.value),
label:analytic_info.operation,
value:App.missing(analytic_info.value)?0:analytic_info.value}),







!0===App.titaniumAnalytics&&(

App.missing(analytic_info.value)||""===analytic_info.value||"0"==analytic_info.value?
Titanium.Analytics.featureEvent(analytic_info.screen+"."+analytic_info.operation):

Titanium.Analytics.featureEvent(analytic_info.screen+"."+analytic_info.operation+"."+analytic_info.value));



},





analyticManager.prototype.insertAnalytic=function(analytic_info){














if(!0===App.googleAnalytics&&tracker.addScreenView(analytic_info.screen),!0===App.titaniumAnalytics&&Titanium.Analytics.featureEvent(analytic_info.screen+"."+analytic_info.operation),!1!==custom_analytics){



var status=!1;

try{var
file=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+"data"+Titanium.Filesystem.separator+analyticFile),

json=[];

file.exists()&&(
json=JSON.parse(file.read().text)),


file=null,

json.push(analytic_info);

var fileToWrite=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+"data"+Titanium.Filesystem.separator+analyticFile);






if(fileToWrite.write(JSON.stringify(json)),App.isAndroid||(fileToWrite.remoteBackup=!1),json.length>tracingMaxLength){

var newName=new Date().getTime()+"_"+analyticFile;

fileToWrite.rename(newName),

Titanium.Network.online&&
Titanium.App.fireEvent("app:sendAnalytics");


}

status=!0;

}catch(exception){

debugInfoEnabled&&
Ti.API.info("Error while saving analytics: "+exception.message);
}

return status}

},






analyticManager.prototype.hasAnalyticInRepo=function(){

if(!1===custom_analytics)
return!1;









for(var appdir=Titanium.Filesystem.getFile(basePath+Ti.Filesystem.separator+"data"),fileArray=appdir.getDirectoryListing(),suffix=analyticFile,results=!1,counter=0,ln=fileArray.length;counter<ln;counter++)

if(-1!=fileArray[counter].indexOf(suffix,0)&&fileArray[counter]!=suffix){

result=!0;
break;
}



return result;

},












analyticManager.prototype.sendAll=function(onSuccess,onError,baseUrl,username,password,authCookie,sessionToken){

if(!1===custom_analytics)


return void(onSuccess&&onSuccess());










for(var appdir=Titanium.Filesystem.getFile(basePath+Ti.Filesystem.separator+"data"),fileArray=appdir.getDirectoryListing(),suffix=analyticFile,fileToSend=[],counter=0;counter<ln&&0<fileToSend;counter++)

-1!=fileArray[counter].indexOf(suffix,0)&&fileArray[counter]!=suffix&&
fileToSend.push(Titanium.Filesystem.applicationDataDirectory+Titanium.Filesystem.separator+"data"+Titanium.Filesystem.separator+fileArray[counter]);



0<fileToSend.length?

sendToServerBulk(fileToSend,onSuccess,onError,baseUrl,username,password,authCookie,sessionToken):



onSuccess&&
onSuccess();


},








analyticManager.prototype.send=function(baseUrl,username,password){

if(!1===custom_analytics)
return!1;


try{

if(Titanium.Network.online){














for(var appdir=Titanium.Filesystem.getFile(basePath+Ti.Filesystem.separator+"data"),fileArray=appdir.getDirectoryListing(),suffix=analyticFile,results=!1,ln=fileArray.length,fileToSend=countFileToSend,fileToRemove=[],jsonToSend=[],counter=0;counter<ln&&0<fileToSend;counter++)
if(-1!=fileArray[counter].indexOf(suffix,0)&&fileArray[counter]!=suffix){var

file=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+"data"+Titanium.Filesystem.separator+fileArray[counter]),

json=[];

file.exists()&&(
json=JSON.parse(file.read().text)),


file=null;



for(var lnJ=json.length,i=0;i<lnJ;i++)
jsonToSend.push(json[i]);

var fileName=fileArray[counter];

fileToRemove.push(fileName),--

fileToSend;

}



0<jsonToSend.length&&

sendToServer(jsonToSend,fileToRemove,baseUrl,username,password);



}

}catch(exception){
debugInfoEnabled&&
Ti.API.info("Error while uploading analytics: "+exception.message);
}

},

exports.createAnalyticManager=function(){


return new analyticManager;
};