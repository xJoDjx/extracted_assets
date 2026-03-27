exports.getAndroidSdCardAppData=function(){

try{

if("android"!==Ti.Platform.osname.toLowerCase())
throw"Function available only on Android!";


if("honeywell"==Ti.Platform.manufacturer.toLowerCase()&&("ct50"==Ti.Platform.model.toLowerCase()||"ct60"==Ti.Platform.model.toLowerCase())){var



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

exports.getAndroidAppData=function(){










try{

var debugInfoEnabled=!1;

if("android"!==Ti.Platform.osname.toLowerCase())
throw"Function available only on Android!";


if("honeywell"==Ti.Platform.manufacturer.toLowerCase()&&("ct50"==Ti.Platform.model.toLowerCase()||"ct60"==Ti.Platform.model.toLowerCase())){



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




if(Ti.API.info("##########################################################  appData \t"+fd.nativePath+"     ##########################################################"),!fd.exists()){
var b=fd.createDirectory();

Ti.API.info("##########################################################  Creation status is\t\t"+b+"     ##########################################################");

}else!1;









return appData=fd.nativePath,Ti.App.Properties.setString("appData",appData),appData;

}
var fd=Ti.Filesystem.getFile(Titanium.Filesystem.applicationDataDirectory);





return appData=fd.nativePath,Ti.App.Properties.setString("appData",appData),appData;



}

return Ti.API.info("Device doesn't support external storage or external storage device is not mounted!"),Titanium.Filesystem.applicationDataDirectory;

}


return!1,appData;

}catch(exc){

return Ti.API.error("Exception in: "+exc),null;
}
},


exports.getAndroidAppDataCert=function(){
return"file:///storage/emulated/0/cert";
};