var



MemoryGoodParcel=[],

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(5e3),


glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
network=require("/gls_moduli/network").createNetworkManager(),


GoodParcel=function(){
};


GoodParcel.prototype.LoadGoodParcelInRam=function(){

try{


if(!1==settingsManager.getValue("sFlagAccessoConSim")&&

!0==settingsManager.getValue("BrigdePresence"))

return Ti.API.info("****** SERVER PREDISPOSTO AL SOCKETBRIDGE"),!0;



Ti.API.info("****** MODALITA SIM PERMANENNTE O SERVER NON PREDISPOSTO AL SOCKETBRIDGE");var

sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress"),


SocketIp=network.GetSocketIp(sMyServerIPAddress);




if(Ti.API.info("**** ServerIPAddress:  *****"+sMyServerIPAddress),Ti.API.info("**** SocketIp:  *****"+SocketIp),!1===objGlsFtp.ConnectFtpnoEye(SocketIp,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))
return!1;


if(!1===objGlsFtp.RetriveFileFtpnoEye(glsGlobal.FILE_GOODPARCEL,"goodparcel.txt",SocketIp))

return objGlsFtp.CloseFtpnoEye(),!1;



if(objGlsFtp.CloseFtpnoEye(),0==objlibFileSystem.FileSize(glsGlobal.FILE_GOODPARCEL))
return!1;var



strBlock,fBlock=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(


MemoryGoodParcel=[],

fBlock.DbTextOpenOnly(glsGlobal.FILE_GOODPARCEL),

strBlock=fBlock.DbTextFirst();


""!=strBlock;)
strBlock=strBlock.toLowerCase(),
MemoryGoodParcel.push(strBlock.trim()),
strBlock=fBlock.DbTextNext();

fBlock.DbTextClose();

}catch(e){
return!1;
}

return!0;
},


GoodParcel.prototype.IsBadSped=function(Sped){

var result=!1;


if(!1==settingsManager.getValue("sFlagAccessoConSim")){

if(!0==settingsManager.getValue("BrigdePresence"))

return Ti.API.info("****** SERVER PREDISPOSTO AL SOCKETBRIDGE, QUINDI CONTROLLOSOCKET VERO"),!0;

Ti.API.info("****** SERVER NON PREDISPOSTO AL SOCKETBRIDGE, QUINDI CONTROLLOSOCKET FALSO");

}

Ti.API.info("****** SIM PERMANENTE, QUINDI CONTROLLO IL FILE");

try{


if(0==MemoryGoodParcel.length)
return!1;


Sped=GlsUtil.Left(Sped,11).toLowerCase()+"n",


-1!==MemoryGoodParcel.indexOf(Sped)&&(
result=!0);


}catch(e){
}
return result;
},

exports.createGoodParcel=function(){
return new GoodParcel;
};