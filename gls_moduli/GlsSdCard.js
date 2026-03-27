var


glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),


GlsSdCard=function(){
};

GlsSdCard.prototype.CheckSetupPosition=function(){var

result,


path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
dest=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+glsGlobal.INIFILENAME);










return dest.exists()?(GlsGeneral.WriteLog("OK - File Setup.ini presente in IPSM. Nothing to switch."),result=0):(GlsGeneral.WriteLog("OK - File Setup.ini non presente in IPSM, performing Switch to IPSM"),result=1),result;
},

GlsSdCard.prototype.SwitchPathToIPSM=function(){


var result=this.CheckSetupPosition();

if(1==result){var


pathIPSM=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
pathSdCard=require("/gls_moduli/GlsAndroidAppData").getAndroidSdCardAppData();
if(""==pathSdCard)

return void GlsGeneral.WriteLog("OK - SD Card non trovata, e' necessario inizializzare manualmente il palmare");var


sourceDir=Ti.Filesystem.getFile(pathSdCard+Ti.Filesystem.separator+glsGlobal.DATI_GLS_PATH),
targetDir=Ti.Filesystem.getFile(pathIPSM+Ti.Filesystem.separator+glsGlobal.DATI_GLS_PATH);

if(sourceDir.exists()){
var dossier=require("/gls_moduli/dossier");
GlsGeneral.WriteLog("OK Start Copying "+sourceDir.nativePath+" to "+targetDir.nativePath),
dossier.copy(sourceDir.nativePath,targetDir.nativePath),
GlsGeneral.WriteLog("OK end Copying "+sourceDir.nativePath+" to "+targetDir.nativePath);
}else
GlsGeneral.WriteLog("OK - SD Card non trovata, e' necessario inizializzare manualmente il palmare");


}

},

GlsSdCard.prototype.BackupToSdCard=function(){var

pathIPSM=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData(),
pathSdCard=require("/gls_moduli/GlsAndroidAppData").getAndroidSdCardAppData();
if(""==pathSdCard)

return GlsGeneral.WriteLog("NOT OK: SD Card non trovata, impossibile effettuare il backup su sdcard"),!1;var


sourceDir=Ti.Filesystem.getFile(pathIPSM+Ti.Filesystem.separator+glsGlobal.DATI_GLS_PATH),
targetDir=Ti.Filesystem.getFile(pathSdCard+Ti.Filesystem.separator+glsGlobal.DATI_GLS_PATH),

dossier=require("/gls_moduli/dossier");
GlsGeneral.WriteLog("OK inizio backup su sdcard");

try{
dossier.copy(sourceDir.nativePath,targetDir.nativePath);
}catch(e){
}


return GlsGeneral.WriteLog("OK fine backup su sdcard"),!0;
},

exports.createGlsSdCard=function(){
return new GlsSdCard;
};									