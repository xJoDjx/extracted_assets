var



MemoryBlockedParcel=[],

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(5e3),



glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),


BlockedParcel=function(){
};


BlockedParcel.prototype.LoadBlockedParcelInRam=function(){var _StringfromCharCode=




































String.fromCharCode;try{var sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress");if(objlibFileSystem.DeleteFile(glsGlobal.FILE_BLOCKEDPARCEL),!1===objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))return;if(!1===objGlsFtp.RetriveFileFtpnoEye(glsGlobal.FILE_BLOCKEDPARCEL,"blockedparcel.txt"))return void objGlsFtp.CloseFtpnoEye();if(objGlsFtp.CloseFtpnoEye(),!1===objlibFileSystem.ExistFile(glsGlobal.FILE_BLOCKEDPARCEL))return;var strBlock,fBlock=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(MemoryBlockedParcel=[],fBlock.DbTextOpenOnly(glsGlobal.FILE_BLOCKEDPARCEL),strBlock=fBlock.DbTextFirst();""!=strBlock;)strBlock=strBlock.replace(" ",""),strBlock=strBlock.replace(_StringfromCharCode(9),""),

strBlock=strBlock.toLowerCase(),
MemoryBlockedParcel.push(strBlock.trim()),
strBlock=fBlock.DbTextNext();

fBlock.DbTextClose();

}catch(e){
}
},


BlockedParcel.prototype.IsBlockedSped=function(Sped){


return!1;

var result=!1;

try{

Sped=GlsUtil.Left(Sped,11).toLowerCase(),

-1!==MemoryBlockedParcel.indexOf(Sped)&&(
result=!0);


}catch(e){

}
return result;
},

exports.createBlockedParcel=function(){
return new BlockedParcel;
};