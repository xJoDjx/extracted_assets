var

GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),
androidUtils=require("ch.iconmedia.androidutils"),
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
FtpObjnoEye=null,


connection_timeout=5e3,


connection_timeout_onerror=5e3;

function missing(obj){
return obj===void 0||null===obj;
};

var GlsFtpManager=function(customTimeout){

!0==settingsManager.getValue("sFlagAccessoConSim")||(



FtpObjnoEye=require("ch.iconmedia.androidftp"),

customTimeout!==void 0&&null!=customTimeout&&(
connection_timeout=customTimeout,
connection_timeout_onerror=customTimeout));




};

GlsFtpManager.prototype.DeAllocateFtpObjnoEye=function(){

null==FtpObjnoEye||(


FtpObjnoEye.dispose(),

FtpObjnoEye=null);


},

GlsFtpManager.prototype.SetAttibutenoEye=function(attribute,remoteFile){

null==FtpObjnoEye||


FtpObjnoEye.ftpDoCommand("CHMOD"," "&attribute&remoteFile);


},

GlsFtpManager.prototype.ChangeDirFtpnoEye=function(remotePath){
var result=!0;return!(

""!=remotePath.trim())||!(



"/"!=remotePath)||(




result=null!=FtpObjnoEye&&

FtpObjnoEye.ftpChangeDirectory(remotePath),


result);

},

GlsFtpManager.prototype.ConnectFtpnoEye=function(server,usr,pwd){
var result=!0;



if(!0==settingsManager.getValue("sFlagAccessoConSim"))
return!0;


if(null==FtpObjnoEye)
return!1;


var status=Ti.App.Properties.getBool("connectionSuccess",!0);









return result=!1===status?FtpObjnoEye.ftpConnect(server,usr,pwd,21,connection_timeout_onerror):FtpObjnoEye.ftpConnect(server,usr,pwd,21,connection_timeout),Ti.App.Properties.setBool("connectionSuccess",result),result;
},

GlsFtpManager.prototype.CloseFtpnoEye=function(){

if(!0==settingsManager.getValue("sFlagAccessoConSim"))
return!0;


if(null==FtpObjnoEye)
return!1;

try{
var result=FtpObjnoEye.ftpDisconnect();
}catch(e){
FtpObjnoEye=null;
}

return result;
},

GlsFtpManager.prototype.FTPCopyFile=function(FtpAddress,utente,pwd,sFileExisting,sFileNew,InternalConnection){

"undefined"==typeof InternalConnection&&(
InternalConnection=!0);


var result=!1;

try{var

index=sFileNew.lastIndexOf("/"),
TargetDir=sFileNew.substring(0,index),

sFileName=sFileNew.substring(index+1),
sTmpFileName="tmp"+sFileName;

if(!0==settingsManager.getValue("sFlagAccessoConSim"))



return sFileExisting=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+sFileExisting,GlsWS.Ws_FTPCopyFile(FtpAddress,utente,pwd,sFileExisting,sFileNew);



if(!0==InternalConnection&&
!1==this.ConnectFtpnoEye(FtpAddress,utente,pwd))




return!0==InternalConnection&&this.CloseFtpnoEye(),!1;





if(!1==this.ChangeDirFtpnoEye(TargetDir))




return!0==InternalConnection&&this.CloseFtpnoEye(),!1;


if(!1==this.SendFileFtpnoEye(sFileExisting,sTmpFileName))



return!0==InternalConnection&&this.CloseFtpnoEye(),!1;



if(!1==this.RenameFileFtpnoEye(sTmpFileName,sFileName))



return!0==InternalConnection&&this.CloseFtpnoEye(),!1;


this.SetAttibutenoEye("666",sFileName),


!0==InternalConnection&&
this.CloseFtpnoEye(),

result=!0;

}catch(exception){
Ti.API.info("#### Exception in FTPCopyFile");
}

return result;

},


GlsFtpManager.prototype.RetriveFileFtpnoEye=function(Localfile,RemoteFile,FtpAddress){
var result=!1;return(
Localfile=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+Localfile,

!0==settingsManager.getValue("sFlagAccessoConSim")?
!0==missing(FtpAddress)?
GlsWS.ws_RetrieveFile(settingsManager.getValue("sMyServerIPAddress"),Localfile,RemoteFile):

GlsWS.ws_RetrieveFile(FtpAddress,Localfile,RemoteFile):(





result=null!=FtpObjnoEye&&

FtpObjnoEye.ftpDownload(RemoteFile,Localfile),


result));



},


GlsFtpManager.prototype.SendFileFtpnoEye=function(Localfile,RemoteFile){
var result=!1;return(

Localfile=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+Localfile,

!0==settingsManager.getValue("sFlagAccessoConSim"))?

GlsWS.ws_SendFile(settingsManager.getValue("sMyServerIPAddress"),Localfile,RemoteFile):(




result=null!=FtpObjnoEye&&

FtpObjnoEye.ftpUpload(Localfile,RemoteFile,""),


result);
},

GlsFtpManager.prototype.RenameFileFtpnoEye=function(OldRemoteFile,NewRemoteFile){
var result=!1;return(

!0==settingsManager.getValue("sFlagAccessoConSim")?(

result=GlsWS.ws_RenameFile(settingsManager.getValue("sMyServerIPAddress"),OldRemoteFile,NewRemoteFile),
result):(



result=null!=FtpObjnoEye&&

FtpObjnoEye.ftpRenameFile(OldRemoteFile,NewRemoteFile),


result));
},

GlsFtpManager.prototype.FileExistFtpnoEye=function(RemoteFile){

var result=!1;

if(!0==settingsManager.getValue("sFlagAccessoConSim"))


return result=GlsWS.ws_FileExist(settingsManager.getValue("sMyServerIPAddress"),RemoteFile),result;


var fileList=[];

null==FtpObjnoEye||(


fileList=FtpObjnoEye.ftpPrintFilesList(RemoteFile));


for(var counter=0,
ln=fileList.length;counter<ln;counter++)

if(fileList[counter]==RemoteFile){
result=!0;
break;
}


return result;
},

GlsFtpManager.prototype.DirectoryExistFtpnoEye=function(remotePath){
var result=!1;

if(!0==settingsManager.getValue("sFlagAccessoConSim"))

return result=GlsWS.ws_DirectoryExist(settingsManager.getValue("sMyServerIPAddress"),remotePath),result;


var dirList=[];

null==FtpObjnoEye||(


dirList=FtpObjnoEye.ftpPrintDirectoriesList(remotePath));


for(var counter=0,
ln=dirList.length;counter<ln;counter++)

if(dirList[counter]==remotePath){
result=!0;
break;
}


return result;
},

exports.createGlsFtpManager=function(customTimeout){
return new GlsFtpManager(customTimeout);
};