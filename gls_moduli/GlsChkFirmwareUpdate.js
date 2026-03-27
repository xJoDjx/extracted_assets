var








































FTP_UTENTE_FIRMWARE="ftpglsfir",
FTP_PWD_FIRMWARE="ax434atp",


GlsChkFirmwareUpdate=function(){
};

GlsChkFirmwareUpdate.prototype.IsNewVersionAvailable=function(serverIP,packagetype){var

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
androidUtils=require("ch.iconmedia.androidutils"),

SystemInfo="",
PackageInfo="",
versione_firmware="",
versione_commones="",
sJsonFile="",
versionnumber="",

deviceModel="";


try{
SystemInfo=androidUtils.getSystemInfo(),
deviceModel=SystemInfo.MODEL;
}catch(exception){
}

if("KERNEL"==packagetype)
sJsonFile="update-kernel.json",
"CT60"==deviceModel.trim()&&(
sJsonFile="update-kernel-ct60.json");else



if(sJsonFile="update-commones.json","CT60"==deviceModel.trim())

return Ti.API.info("No Aggiornamento CommonES separato su CT60."),!1;




var objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager();
if(!1==objGlsFtp.ConnectFtpnoEye(serverIP,FTP_UTENTE_FIRMWARE,FTP_PWD_FIRMWARE))

return objGlsFtp=null,!1;


if(!1==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DATAPATH+sJsonFile,sJsonFile))


return objGlsFtp.CloseFtpnoEye(),objGlsFtp=null,!1;


objGlsFtp.CloseFtpnoEye(),
objGlsFtp=null;

var json=[];
try{var
basePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dataFile=Ti.Filesystem.getFile(basePath+Titanium.Filesystem.separator+glsGlobal.DATAPATH+sJsonFile);

dataFile.exists()&&(
json=JSON.parse(dataFile.read().text),
dataFile.deleteFile()),


dataFile=null;

}catch(exception){
Ti.API.info("Error while reading sJsonFile info: "+exception.message);
}


try{
SystemInfo=androidUtils.getSystemInfo(),
versione_firmware=GlsUtil.Right(SystemInfo.VERSION_INCREMENTAL,4);
}catch(exception){
}


try{
PackageInfo=androidUtils.getPackageInfo("com.honeywell.tools.ezconfig"),
versione_commones=GlsUtil.Right(PackageInfo.VERSION_NAME,4);
}catch(exception){
}return(

versionnumber=GlsUtil.Right(json[0].description,4),
Ti.API.info("versionnumber: "+versionnumber),
Ti.API.info("versione_firmware: "+versione_firmware),
Ti.API.info("versione_commones: "+versione_commones),

"KERNEL"==packagetype?

""!=versione_firmware&&versionnumber>versione_firmware?(
Ti.API.info("Aggiornamento Kernel richiesto"),!0):(


Ti.API.info("Nessun Aggiornamento Kernel richiesto"),!1):





""!=versione_commones&&versionnumber>versione_commones?(
Ti.API.info("Aggiornamento CommonES richiesto"),!0):(


Ti.API.info("Nessun Aggiornamento CommonES richiesto"),!1));




},

exports.createGlsChkFirmwareUpdate=function(){
return new GlsChkFirmwareUpdate;
};