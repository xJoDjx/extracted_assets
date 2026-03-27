var













baseLanguageFolder="i18n",

baseFolder=Titanium.Filesystem.resourcesDirectory;


exports.i18n=function(){













































function addDefaults(base,newDefaults){
for(var needle in newDefaults)(

!newDefaults.hasOwnProperty||newDefaults.hasOwnProperty(needle))&&(
base[needle]?


"object"==typeof base[needle]&&
addDefaults(base[needle],newDefaults[needle]):base[needle]=newDefaults[needle]);




}


function loadData(localeID){


var file;
try{
file=Titanium.Filesystem.getFile(baseFolder,baseLanguageFolder,localeID+".json");
}catch(e){

}

if(file&&file.exists())
try{

var JSONtext=file.read().text;

try{
return JSON.parse(JSONtext);
}catch(ex){

throw Titanium.API.error("Invalid JSON file "+localeID+".json"),ex;
}
}catch(emptyFileException){
return{};
}else

return{};

}


function addLocalisedData(localeID){
var jsonData=loadData(localeID);

addDefaults(localisedData,jsonData);
}


function getString(key){




for(var key_hierarchy=key.split("."),obj=localisedData,i=0;i<key_hierarchy.length&&(
obj=obj[key_hierarchy[i]],!
!obj);i++);return(

"string"==typeof obj?
obj:

"");

}







function getFormattedString(key){var _Stringformat=










String.format,val=getString(key);return"string"==typeof val?1<arguments.length?"android"===Ti.Platform.osname?_Stringformat(val,arguments[1],arguments[2],arguments[3],arguments[4],arguments[5],arguments[6],arguments[7]):
"blackberry"===Ti.Platform.osname?

val.replace(/%(\d+\$)?s/g,
function(match){
var index=match.match(/%(\d+)\$s/);





return index=index?+index[1]:1,arguments[index];
}):

_Stringformat.apply(this,[val].concat(Array.prototype.slice.call(arguments,1))):


val:


"";

}





function setupLocalisedData(language,country){
localisedData={},

currentCountry=(country?country:"unknown")+"",
currentLanguage=(language?language:"unknown")+"",

2!==currentCountry.length||currentCountry!=currentCountry.toUpperCase(),
2!==currentLanguage.length||currentLanguage!=currentLanguage.toLowerCase(),

addLocalisedData(currentLanguage+"-"+currentCountry),
addLocalisedData(currentLanguage),
addLocalisedData("default");

}


function init(){

setupLocalisedData(deviceLanguage,deviceCountry);

}var sourcePath,sourcePathName="";if("android"===Titanium.Platform.osname.toLowerCase()){var fileUtility=require("/libraries/localizationManager/fileUtility");sourcePathName=fileUtility.getAndroidAppData()}else sourcePathName=Titanium.Filesystem.applicationDataDirectory+Titanium.Filesystem.separator+"downloader";sourcePathName=sourcePathName+Titanium.Filesystem.separator+"ApplicationFolder"+Titanium.Filesystem.separator+baseLanguageFolder;var folder=Titanium.Filesystem.getFile(sourcePathName);if(folder.exists())if("android"===Titanium.Platform.osname.toLowerCase()){var fileUtility=require("/coreLibraries/fileUtility");baseFolder=fileUtility.getAndroidAppData()+Titanium.Filesystem.separator+"ApplicationFolder"}else baseFolder=Titanium.Filesystem.applicationDataDirectory+Titanium.Filesystem.separator+"downloader"+Titanium.Filesystem.separator+"ApplicationFolder";var currentCountry,currentLanguage,localisedData,defaultJson="default",deviceCountry=Titanium.Locale.currentCountry,deviceLanguage=Titanium.Locale.currentLanguage;;









return init(),{

getString:getString,

getFormattedString:getFormattedString,





forceNewLocale:setupLocalisedData,

getCurrentCountry:function(){
return currentCountry;
},
getCurrentLanguage:function(){
return currentLanguage;
}};

}(),


exports.I=exports.i18n.getFormattedString;









