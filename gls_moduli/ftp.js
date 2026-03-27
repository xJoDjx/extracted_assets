var

GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),

FtpObj=null,
connection_timeout=26>Ti.Platform.Android.API_LEVEL?5e3:2e4,

connection_timeout_onerror=26>Ti.Platform.Android.API_LEVEL?5e3:2e4,

ftpManager=function(customTimeout){
FtpObj=null,

customTimeout!==void 0&&null!=customTimeout&&(
connection_timeout=customTimeout,
connection_timeout_onerror=customTimeout);



};

ftpManager.prototype.AllocateFtpObject=function(){
FtpObj=require("ch.iconmedia.androidftp");
},

ftpManager.prototype.DeAllocateFtpObj=function(){

null!=FtpObj&&FtpObj.dispose(),

FtpObj=null;

},

ftpManager.prototype.ConnectFtp=function(server,usr,pwd){
var result=!0;

null==FtpObj&&
this.AllocateFtpObject();;


var status=Ti.App.Properties.getBool("connectionSuccessFtp",!0);













return result=!1===status?FtpObj.ftpConnect(server,usr,pwd,21,connection_timeout_onerror):FtpObj.ftpConnect(server,usr,pwd,21,connection_timeout),Ti.App.Properties.setBool("connectionSuccessFtp",result),result||GlsGeneral.WriteLog("NOT OK - Connessione al server Gls."),result;
},

ftpManager.prototype.CloseFtp=function(){

if(null==FtpObj)
return!1;

try{
var result=FtpObj.ftpDisconnect();
}
catch(e){
FtpObj=null;
}

return result;
},


ftpManager.prototype.RetriveFileFtp=function(Localfile,RemoteFile){
var result=!0;
















return Localfile=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+Localfile,result=null!=FtpObj&&FtpObj.ftpDownload(RemoteFile,Localfile),result?GlsGeneral.WriteLog("OK - Ricezione del file "+RemoteFile):GlsGeneral.WriteLog("NOT OK - Ricezione del file "+RemoteFile),result;
},


ftpManager.prototype.SendFileFtp=function(Localfile,RemoteFile){
var result=!0;

















return Localfile=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+Localfile,result=null!=FtpObj&&FtpObj.ftpUpload(Localfile,RemoteFile,""),result?GlsGeneral.WriteLog("OK - Trasmissione sul server Gls del file "+RemoteFile):GlsGeneral.WriteLog("NOT OK - Trasmissione sul server Gls del file "+RemoteFile),result;
},

ftpManager.prototype.RenameFileFtp=function(OldRemoteFile,NewRemoteFile){
var result=!0;














return result=null!=FtpObj&&FtpObj.ftpRenameFile(OldRemoteFile,NewRemoteFile),result?GlsGeneral.WriteLog("OK - Rename firma digitale avvenuta."):GlsGeneral.WriteLog("NOT OK - Rename firma digitale avvenuta."),result;
},


ftpManager.prototype.GetSizeFileFtp=function(RemoteFile){
var size=0;







return size=null==FtpObj?0:FtpObj.ftpGetFileSize(RemoteFile),size;
},


ftpManager.prototype.ChangeDirFtp=function(remotePath){
var result=!0;








return result=null!=FtpObj&&FtpObj.ftpChangeDirectory(remotePath),result;

},

ftpManager.prototype.GetListFilesFtp=function(remotePath){

var path="";

"undefined"!=typeof remotePath&&(
path=remotePath);

var fileList=[];








return null==FtpObj||(fileList=FtpObj.ftpPrintFilesList(remotePath)),fileList;
},


ftpManager.prototype.SetLocalDirFtp=function(localDir){
var result=!0;

return!0;

},

ftpManager.prototype.DeleteFileFtp=function(RemoteFile){
var result=!0;














return result=null!=FtpObj&&FtpObj.ftpRemoveFile(RemoteFile),result?GlsGeneral.WriteLog("OK - Cancellazione file "+RemoteFile+" avvenuta."):GlsGeneral.WriteLog("NOT OK - Cancellazione file "+RemoteFile+" non avvenuta."),result;
},

ftpManager.prototype.CreateDirFtp=function(remotePath){
var result=!0;








return result=null!=FtpObj&&FtpObj.ftpMakeDirectory(remotePath),result;

},

exports.createFtpManager=function(customTimeout){
return new ftpManager(customTimeout);
};