











var android="android"===Titanium.Platform.osname.toLowerCase();





exports.getAndroidAppData=function(){










try{
if("android"!==Titanium.Platform.osname.toLowerCase())
throw"Function available only on Android!";

var appData=Ti.App.Properties.getString("appData");
if(!!appData)


































return appData;else if(Ti.Filesystem.isExternalStoragePresent()){var extStoragePath=Ti.Filesystem.getExternalStorageDirectory(),extStorageDir=Ti.Filesystem.getFile(extStoragePath);if(extStorageDir.exists()){var extStorageNativePath=extStorageDir.nativePath,appDataRootPath=extStorageNativePath.replace(Ti.App.id,"")+"Android/data/"+Ti.App.id+"/",appDataRootDir=Ti.Filesystem.getFile(appDataRootPath);if(appDataRootDir.exists()){var appDataDir=Ti.Filesystem.getFile(appDataRootPath+"files");if(!appDataDir.exists()){if(appDataDir.createDirectory(),appDataDir.exists())return appData=appDataDir.nativePath+"/",Ti.App.Properties.setString("appData",appData),appData;throw"Can't create appData!"}else return appData=appDataDir.nativePath,Ti.App.Properties.setString("appData",appData),appData}else throw"Can't access external app data dir!"}else throw"Can't access external storage dir!"}else throw"Device doesn't support external storage or external storage device is not mounted!";

}catch(exc){

return Ti.API.error("Exception in: "+exc),null;
}
},

exports.hasElement=function(map){
try{
if(map===void 0||null===map)
return!1;

for(obj in map)
if(null!==map[obj])
return!0;


return!1;

}catch(hasElementException){
Ti.API.error("Errore nella funzione hasElement: "+hasElementException.message);
}
},

exports.getOrientationModes=function(){
return[Titanium.UI.PORTRAIT,Titanium.UI.UPSIDE_PORTRAIT,Titanium.UI.LANDSCAPE_LEFT,Titanium.UI.LANDSCAPE_RIGHT];
},

exports.getDate=function(){var
currentTime=new Date,
hours=currentTime.getHours(),
minutes=currentTime.getMinutes(),
seconds=currentTime.getSeconds(),
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),
milliseconds=currentTime.getMilliseconds();










return 10>seconds&&(seconds="0"+seconds),10>minutes&&(minutes="0"+minutes),10>hours&&(hours="0"+hours),day+"/"+month+"/"+year+" - "+hours+":"+minutes+":"+seconds+"."+milliseconds;

},

exports.screenCode=function(){
var size={};

try{

size.height=Titanium.Platform.displayCaps.platformHeight,

size.width=Titanium.Platform.displayCaps.platformWidth;

}catch(exception){

alert(exception.message);
}var

message,




x,

y;

size.height>size.width?(
x=size.height,
y=size.width):(

x=size.width,
y=size.height),



1200<=x&&1280>=x&&(
x=1280),


750<=y&&800>=y&&


1280===x&&(
y=800),(



x===void 0||y===void 0)&&(

"android"===Titanium.Platform.osname.toLowerCase()?(
x=1280,
y=800):(

x=1024,
y=768)),




"android"===Titanium.Platform.osname.toLowerCase()&&


1024===x&&552===y&&(

x=976,
y=600);




var message=x+"_"+y;

return message;
};

function platformFolder(){return(
android?

"Android_"+exports.screenCode():



"iOS_"+exports.screenCode());


}


exports.getStaticConfiguration=function(jsonFile){var

file=Titanium.Filesystem.getFile(exports._getLayoutFolder()+"config/"+jsonFile),

json=JSON.parse(file.read().text);

return json;
},

exports.configFolder=function(){

return exports._getLayoutFolder()+"config/";

},


exports._getLayoutFolder=function(){

var lFolder="";










return lFolder="android"===Titanium.Platform.osname.toLowerCase()?exports.getAndroidAppData()+"/ApplicationFolder/"+platformFolder()+"/":Titanium.Filesystem.applicationDataDirectory+"downloader/ApplicationFolder/"+platformFolder()+"/",lFolder;
},

exports.getRootJsonDir=function(){var











sourcePath,_customApplicationDataFolder="applicationfolder",folderRoot="",sourcePathName="";


sourcePathName="android"===Titanium.Platform.osname.toLowerCase()?exports.getAndroidAppData():

Titanium.Filesystem.applicationDataDirectory+Titanium.Filesystem.separator+"downloader",

sourcePath=Titanium.Filesystem.getFile(sourcePathName);var

directories=sourcePath.getDirectoryListing(),

baseFolder="NOT_FOUND";

if(null!=directories&&0<directories.length){
for(i=0;i<directories.length;i++)

if(null!=directories[i]&&


".ds_store"!=directories[i].toLowerCase()&&"applicationfolder"!=directories[i].toLowerCase()&&"inblu_layout"!=directories[i].toLowerCase()&&"remote-image-cache"!=directories[i].toLowerCase()&&"tempdownloaderfolder"!=directories[i].toLowerCase()&&"userfolderp"!=directories[i].toLowerCase().substring(0,11)){
baseFolder=directories[i];
break;
}






folderRoot=sourcePathName+"/"+baseFolder+"/";
}

return folderRoot;
},

exports.getUserFolderP_rootJsonDir=function(){var











sourcePath,_customApplicationDataFolder="applicationfolder",folderRoot="",sourcePathName="";


sourcePathName="android"===Titanium.Platform.osname.toLowerCase()?exports.getAndroidAppData():

Titanium.Filesystem.applicationDataDirectory+Titanium.Filesystem.separator+"downloader",

sourcePath=Titanium.Filesystem.getFile(sourcePathName);var

directories=sourcePath.getDirectoryListing(),

baseFolder="NOT_FOUND";

if(null!=directories&&0<directories.length){
for(i=0;i<directories.length;i++)

if(null!=directories[i]&&


"userfolderp"===directories[i].toLowerCase().substring(0,11)){
baseFolder=directories[i];
break;
}






folderRoot=sourcePathName+"/"+baseFolder+"/";
}

return folderRoot;
},


exports.getRootJsonFile=function(){








for(var rootjsonFolder=exports.getRootJsonDir(),basePath=Titanium.Filesystem.getFile(rootjsonFolder),files=basePath.getDirectoryListing(),jsonFileRoot="",kj=0;kj<files.length;kj++)

if(files[kj].toLowerCase().match(/.json$/))
{
jsonFileRoot=files[kj];
break;
}


return jsonFileRoot;
},


exports.getUserFolderP_rootJsonFile=function(){








for(var rootjsonFolder=exports.getUserFolderP_rootJsonDir(),basePath=Titanium.Filesystem.getFile(rootjsonFolder),files=basePath.getDirectoryListing(),jsonFileRoot="",kj=0;kj<files.length;kj++)

if(files[kj].toLowerCase().match(/.json$/))
{
jsonFileRoot=files[kj];
break;
}


return jsonFileRoot;
},

exports.getCurrentFolder=function(path){




for(var current="",tokens=path.split("/"),t=0;t<tokens.length-1;t++)
current=current+tokens[t]+"/";


return current;

},

exports.openJsonFile=function(fileName){
try{
if(fileName!==void 0&&null!==fileName){

var fileToOpen=Titanium.Filesystem.getFile(fileName);return(

fileToOpen.exists()?

JSON.parse(fileToOpen.read().text):(

fileToOpen=Titanium.Filesystem.getFile(Titanium.Filesystem.applicationDataDirectory+Titanium.Filesystem.separator+fileName),

fileToOpen.exists()?

JSON.parse(fileToOpen.read().text):


null));



}

return null;

}catch(fileNotFoundException){

return Ti.API.debug("File "+fileName+" non trovato. Return null"),null;
}
},

exports.albumMap=function(fileToLoad){

try{var

fileAlbumJson=Titanium.Filesystem.getFile(fileToLoad),

albumLoaded=JSON.parse(fileAlbumJson.read().text),

title=albumLoaded.title,

numChildren=albumLoaded.childList.length,

map={};

if(albumLoaded.childList[0].pagenumber!==void 0&&null!==albumLoaded.childList[0].pagenumber)
for(var
page,i=0;i<numChildren;i++)page=albumLoaded.childList[i].pagenumber,

"0"!=page&&(
map[page]=albumLoaded.childList[i]);else




for(var i=0;i<numChildren;i++){

albumLoaded.childList[i].pagenumber=i+1;
var page=albumLoaded.childList[i].pagenumber;
map[page]=albumLoaded.childList[i];
}

return map;

}catch(mappaContenutiException){

return Log.error("Errore nell'apertura del file ("+fileToLoad+") con la mappa dei contenuti: "+mappaContenutiException.message),null;
}
},








exports.mandatoryPackagesCheck=function(isDownloaderIncremental){
try{
Ti.API.debug("[fileUtility/mandatoryPackagesCheck] isDownloaderIncremental = "+isDownloaderIncremental);var



downloaderPath,isAndroid="android"==Ti.Platform.osname.toLowerCase();

downloaderPath=isAndroid?exports.getAndroidAppData()+Ti.Filesystem.separator:




Titanium.Filesystem.applicationDataDirectory+"downloader/",

Ti.API.debug("[fileUtility/mandatoryPackagesCheck] downloaderPath = "+downloaderPath);

var downloaderFile=Ti.Filesystem.getFile(downloaderPath);


if(!downloaderFile.exists())

return Ti.API.debug("[fileUtility/mandatoryPackagesCheck] download folder doesn't exists"),!1;



var ApplicationFolderPath=downloaderPath+"ApplicationFolder";
Ti.API.debug("[fileUtility/mandatoryPackagesCheck] ApplicationFolderPath = "+ApplicationFolderPath);
var ApplicationFolderFile=Ti.Filesystem.getFile(ApplicationFolderPath);
if(!ApplicationFolderFile.exists())

return Ti.API.debug("[fileUtility/mandatoryPackagesCheck] ApplicationFolder doesn't exists"),!1;

Ti.API.debug("[fileUtility/mandatoryPackagesCheck] ApplicationFolder exists");



var dirList=downloaderFile.getDirectoryListing();
Ti.API.debug("[fileUtility/mandatoryPackagesCheck] dirList = "+JSON.stringify(dirList)+"\n\n");

var USER_FOLDER_BASE_PATH;



USER_FOLDER_BASE_PATH=isDownloaderIncremental?"UserFolderLite":




"UserFolder",

Ti.API.debug("[fileUtility/mandatoryPackagesCheck] USER_FOLDER_BASE_PATH = "+USER_FOLDER_BASE_PATH);

var USER_FOLDER_LENGTH=USER_FOLDER_BASE_PATH.length;
Ti.API.debug("[fileUtility/mandatoryPackagesCheck] USER_FOLDER_LENGTH = "+USER_FOLDER_LENGTH);

var existsUserFolder=dirList.some(function(dir){
var substr=dir.substr(0,USER_FOLDER_LENGTH);

return Ti.API.debug("[fileUtility/mandatoryPackagesCheck] substr = "+substr),substr===USER_FOLDER_BASE_PATH;
});


return Ti.API.debug("[fileUtility/mandatoryPackagesCheck] existsUserFolder = "+existsUserFolder),existsUserFolder;

}catch(exc){

return Ti.API.error("[fileUtility/mandatoryPackagesCheck] Exception: "+exc),null;
}
},







exports.findJSON_name=function(path){
try{
Ti.API.debug("[fileUtility/findJSON_name] path = "+path);


var lastChar=path[path.length-1];
Ti.API.debug("[fileUtility/findJSON_name] lastChar = "+lastChar),
"/"==lastChar&&(
path=path.substr(0,path.length-1));


var tokens=path.split("/");
Ti.API.debug("[fileUtility/findJSON_name] tokens = "+JSON.stringify(tokens)+"\n\n");
var folder=tokens[tokens.length-1];
Ti.API.debug("[fileUtility/findJSON_name] folder = "+JSON.stringify(folder)+"\n\n");
var name=folder+".json";

return Ti.API.debug("[fileUtility/findJSON_name] name = "+JSON.stringify(name)+"\n\n"),name;

}catch(exc){

return Ti.API.error("[fileUtility/findJSON_name] Exception: "+exc),null;
}
},







exports.getFolder_name=function(path){
try{
Ti.API.debug("[fileUtility/findJSON_name] path = "+path);


var lastChar=path[path.length-1];




if(Ti.API.debug("[fileUtility/findJSON_name] lastChar = "+lastChar),"/"==lastChar&&(path=path.substr(0,path.length-1)),path[path.length-1])

var tokens=path.split("/");
Ti.API.debug("[fileUtility/findJSON_name] tokens = "+JSON.stringify(tokens)+"\n\n");
var folder=tokens[tokens.length-1];

return Ti.API.debug("[fileUtility/findJSON_name] folder = "+JSON.stringify(folder)+"\n\n"),folder;

}catch(exc){

return Ti.API.error("[fileUtility/findJSON_name] Exception: "+exc),null;
}
},




exports.getApplicationDataRootFolder=function(){return(
"android"==Titanium.Platform.osname.toLowerCase()?
exports.getAndroidAppData():

Titanium.Filesystem.applicationDataDirectory);

};