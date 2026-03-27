var GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
iniFileManager=require("/gls_moduli/libIniFile").createLibIniFileManager();
iniFileManager.forceInit(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+glsGlobal.INIFILENAME);var

Debug=!1,

networkManager=function(){

};


function missing(obj){
return obj===void 0||null===obj;
};

networkManager.prototype.checkGlsSimApnFromCellularIp=function(cellularIp,providerName){

var result=!1;

if(void 0===cellularIp||null===cellularIp)
return!0;

if(""==cellularIp.toString().trim())
return!0;

var netMask="0.0.";





















return netMask="WIND"===providerName?"172.21.":"VODA"===providerName?"172.19.":"0.0.",result=!!cellularIp.toString().startsWith(netMask),result;
},

networkManager.prototype.GetMobileProviderName=function(providerFromPhone){

var providerName="NSIM";













return-1===providerFromPhone.toLowerCase().indexOf("wind")?-1===providerFromPhone.toLowerCase().indexOf("voda")?providerFromPhone.toLowerCase().startsWith("vf ")?providerName="VODA":-1!==providerFromPhone.toLowerCase().indexOf("tim")&&(providerName="TIM"):providerName="VODA":providerName="WIND",providerName;

},

networkManager.prototype.GetApnGivenIdx=function(idxApn){

var apn="";

























return idxApn=parseInt(idxApn),apn=0===idxApn?"voda_priv":1===idxApn?"voda_pub":2===idxApn?"wind_priv":3===idxApn?"wind_pub":4===idxApn?"tim_priv":5===idxApn?"tim_pub":"",apn;

},

networkManager.prototype.GetIdxApn=function(providerFromPhone){

var idxAPN=6;













return providerFromPhone.toLowerCase().indexOf("wind")?idxAPN=2:providerFromPhone.toLowerCase().indexOf("voda")?idxAPN=0:providerFromPhone.toLowerCase().startsWith("vf ")?idxAPN=0:providerFromPhone.toLowerCase().indexOf("tim")&&(idxAPN=4),idxAPN;
},

networkManager.prototype.GetWiFiSSIDByName=function(wifiName){

var wifi_name="";

switch(wifiName){

case"SEDE WPA":
wifi_name="apwsymbol3090";
break;
case"CSM WPA":
wifi_name="apwsymbol3090cs";
break;
case"GLS WPA":
wifi_name="apwsymbol3090it";
break;
case"SEDE WEP":
wifi_name="apwsymbol3090itW";
break;
case"CSM WEP":
wifi_name="apwsymbol3090itWCSM";
break;
case"GLS WEP":
wifi_name="apwsymbol3090itWGLS";
break;
case"TEST WEP":
wifi_name="apwsymbol3090itWTEST";
break;
case"CSM PLUS":
wifi_name="apwsymbol3090csplus";
break;
default:
wifi_name="";}




return wifi_name;
},

networkManager.prototype.GetWiFiLabelByModalitaAccessPoint=function(TagModoWiFi){

var wifi_name="";

switch(TagModoWiFi){

case glsGlobal.TagModoWiFi.SEDE_WPA:
wifi_name="SEDE WPA";
break;
case glsGlobal.TagModoWiFi.CSM_WPA:
wifi_name="CSM WPA";
break;
case glsGlobal.TagModoWiFi.GLS_WPA:
wifi_name="GLS WPA";
break;
case glsGlobal.TagModoWiFi.SEDE_WEP:
wifi_name="SEDE WEP";
break;
case glsGlobal.TagModoWiFi.CSM_WEP:
wifi_name="CSM WEP";
break;
case glsGlobal.TagModoWiFi.GLS_WEP:
wifi_name="GLS WEP";
break;
case glsGlobal.TagModoWiFi.GLS_TEST_WEP:
wifi_name="TEST WEP";
break;
case glsGlobal.TagModoWiFi.CSM_PLUS_WPA:
wifi_name="CSM PLUS";
break;
default:
wifi_name="";}




return wifi_name;
},

networkManager.prototype.GetWiFiLabel=function(ssidName){

var wifi_name="";

if(missing(ssidName))
return"NESSUNA";


switch(ssidName){

case"apwsymbol3090":
wifi_name="SEDE WPA";
break;
case"apwsymbol3090cs":
wifi_name="CSM WPA";
break;
case"apwsymbol3090it":
wifi_name="GLS WPA";
break;
case"apwsymbol3090itW":
wifi_name="SEDE WEP";
break;
case"apwsymbol3090itWCSM":
wifi_name="CSM WEP";
break;
case"apwsymbol3090itWGLS":
wifi_name="GLS WEP";
break;
case"apwsymbol3090itWTEST":
wifi_name="TEST WEP";
break;
case"apwsymbol3090csplus":
wifi_name="CSM PLUS";
break;
default:
wifi_name="NESSUNA";}




return wifi_name;
},

networkManager.prototype.GetWiFiSSIDByModalitaAccessPoint=function(TagModoWiFi){

var wifi_value="";

switch(TagModoWiFi){

case glsGlobal.TagModoWiFi.SEDE_WPA:
wifi_value="apwsymbol3090";
break;
case glsGlobal.TagModoWiFi.CSM_WPA:
wifi_value="apwsymbol3090cs";
break;
case glsGlobal.TagModoWiFi.GLS_WPA:
wifi_value="apwsymbol3090it";
break;
case glsGlobal.TagModoWiFi.SEDE_WEP:
wifi_value="apwsymbol3090itW";
break;
case glsGlobal.TagModoWiFi.CSM_WEP:
wifi_value="apwsymbol3090itWCSM";
break;
case glsGlobal.TagModoWiFi.GLS_WEP:
wifi_value="apwsymbol3090itWGLS";
break;
case glsGlobal.TagModoWiFi.GLS_TEST_WEP:
wifi_value="apwsymbol3090itWTEST";
break;
case glsGlobal.TagModoWiFi.CSM_PLUS_WPA:
wifi_value="apwsymbol3090csplus";
break;
default:
wifi_value="";}




return wifi_value;
},

networkManager.prototype.GetModalitaAccessPoint=function(ssidName){

var wifi_value=-1;

switch(ssidName){

case"apwsymbol3090":
wifi_value=glsGlobal.TagModoWiFi.SEDE_WPA;
break;
case"apwsymbol3090cs":
wifi_value=glsGlobal.TagModoWiFi.CSM_WPA;
break;
case"apwsymbol3090it":
wifi_value=glsGlobal.TagModoWiFi.GLS_WPA;
break;
case"apwsymbol3090itW":
wifi_value=glsGlobal.TagModoWiFi.SEDE_WEP;
break;
case"apwsymbol3090itWCSM":
wifi_value=glsGlobal.TagModoWiFi.CSM_WEP;
break;
case"apwsymbol3090itWGLS":
wifi_value=glsGlobal.TagModoWiFi.GLS_WEP;
break;
case"apwsymbol3090itWTEST":
wifi_value=glsGlobal.TagModoWiFi.GLS_TEST_WEP;
break;
case"apwsymbol3090csplus":
wifi_value=glsGlobal.TagModoWiFi.CSM_PLUS_WPA;
break;
default:
wifi_value=glsGlobal.TagModoWiFi.NONE;}




return wifi_value;
},

networkManager.prototype.MyServerIPAddress=function(sMyIPAddress){

var IPAddItem=[3];
try{














return(""==sMyIPAddress.trim()||"0.0.0.0"==sMyIPAddress)&&(sMyIPAddress=Ti.Platform.address),IPAddItem=sMyIPAddress.split("."),"61"==IPAddItem[1]&&(IPAddItem[1]="58"),IPAddItem[3]="2",IPAddItem.join(".");

}catch(exception){
return"0.0.0.2";
}

return ipAddress;
},

networkManager.prototype.resetSocketIp=function(){
Ti.App.Properties.setString("SocketIP",""),
Ti.API.info("###############  RESET SOCKETIP = "+Ti.App.Properties.getString("SocketIP",""));
},

networkManager.prototype.GetSocketIp=function(serverIP){

var socket_ip=Ti.App.Properties.getString("SocketIP","");

if(Ti.API.info("###############  GET SOCKETIP = "+socket_ip),""!=socket_ip.trim())
return socket_ip;var


strtmp=this.ReadSocketIpFile(serverIP),
ip="";










return ip=""==strtmp.trim()?serverIP:strtmp,Ti.App.Properties.setString("SocketIP",ip),Ti.API.info("###############  GET FROM FILE SOCKETIP = "+ip),ip;
},

networkManager.prototype.ReadSocketIpFile=function(serverIP){var
result="",
sDirSocketIpFile="socketip",


objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager();
if(!1==objGlsFtp.ConnectFtpnoEye(serverIP,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))


return objGlsFtp.CloseFtpnoEye(),objGlsFtp=null,result;


if(!0==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DATAPATH+sDirSocketIpFile,sDirSocketIpFile)){

var fSocketIpFile=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

fSocketIpFile.DbTextOpenOnly(glsGlobal.DATAPATH+sDirSocketIpFile),

result=fSocketIpFile.DbTextFirst().trim(),

fSocketIpFile.DbTextClose();




var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+sDirSocketIpFile);
}



return objGlsFtp.CloseFtpnoEye(),objGlsFtp=null,result;
},

networkManager.prototype.EmergencyConnectWithSIMCARD=function(flag){var

result=!1,
androidUtils=require("ch.iconmedia.androidutils"),

networkOperator=androidUtils.getNetworkOperatorName();





return""!=networkOperator&&(result=!0),result;

},

networkManager.prototype.IsBridgeInstalled=function(){var

sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress"),
NoBridgeFile="nobridge.txt",
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(),
result=!0;


if(!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))


return objGlsFtp.CloseFtpnoEye(),Ti.API.info("###############  ConnectFtpnoEye IS FALSE, SO..,  BRIDGE INSTALLED = TRUE (default) ###############"),result;


if(!0==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DATAPATH+NoBridgeFile,NoBridgeFile)){
var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+NoBridgeFile),
Ti.API.info("###############  BRIDGE INSTALLED = FALSE  ###############"),
result=!1;
}else
Ti.API.info("###############  BRIDGE INSTALLED = TRUE  ###############"),
result=!0;




return objGlsFtp.CloseFtpnoEye(),result;
},
networkManager.prototype.ReadSiglaPuntoFile=function(){var

siglapunto="",
sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress"),
sDirSiglaPuntoFile="siglapunto.txt",
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager();


if(!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))


return objGlsFtp.CloseFtpnoEye(),siglapunto;


if(!0==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DATAPATH+sDirSiglaPuntoFile,sDirSiglaPuntoFile)){

var fSiglaPuntoFile=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

fSiglaPuntoFile.DbTextOpenOnly(glsGlobal.DATAPATH+sDirSiglaPuntoFile),

siglapunto=fSiglaPuntoFile.DbTextFirst().trim(),

""!=siglapunto&&(
siglapunto=siglapunto.toUpperCase()),

fSiglaPuntoFile.DbTextClose();

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+sDirSiglaPuntoFile);
}



return objGlsFtp.CloseFtpnoEye(),siglapunto;
},

networkManager.prototype.GetSiglaSedebyDns=function(){return(

""===settingsManager.getValue("sPunto").trim()?
settingsManager.getValue("sSede"):

settingsManager.getValue("sPunto"));

},

networkManager.prototype.GetAndSetSiglaSede=function(TestNetwork){var

ProgramType=settingsManager.getValue("ProgramType"),
sFlagEmergenza=settingsManager.getValue("sFlagEmergenza"),
sFlagAccessoConSim=settingsManager.getValue("sFlagAccessoConSim"),
sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress"),
EmergencyServerIPAddress=settingsManager.getValue("EmergencyServerIPAddress");

if(TestNetwork)
if(sFlagEmergenza||sFlagAccessoConSim)
sMyServerIPAddress=EmergencyServerIPAddress;else



if(sMyServerIPAddress=this.MyServerIPAddress(settingsManager.getValue("globalIPAddress")),"0.0.0.2"==sMyServerIPAddress)
return;var



sDirSiglaSede="siglasede.txt",


objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager();
if(!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))

return void objGlsFtp.CloseFtpnoEye();


if(!0==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DATAPATH+"siglasede.txt","siglasede.txt")){
var fSiglaSede=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fSiglaSede.DbTextOpenOnly(glsGlobal.DATAPATH+"siglasede.txt");

var sSede=GlsUtil.Left(fSiglaSede.DbTextFirst(),3).trim();

""!=sSede&&(
settingsManager.setValue("sSede",sSede),
iniFileManager.writeString(glsGlobal.PROGRAMPATH+glsGlobal.INIFILENAME,glsGlobal.INIFILESEDE,sSede.trim()),

Ti.API.info("###### RICEVUTA NUOVA SEDE DA GetAndSetSiglaSede "+sSede)),


fSiglaSede.DbTextClose();

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+"siglasede.txt");
}
objGlsFtp.CloseFtpnoEye();

},


networkManager.prototype.GetCertificato=function(){var

sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress"),
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager();


if(!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))

return objGlsFtp.CloseFtpnoEye(),!1;var


res=!1,

dir_cert=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppDataCert());

try{



res=!!dir_cert.exists()||dir_cert.createDirectory();

}catch(excp){

return GlsGeneral.WriteLog("### ERROR GetCertificato - createDirectory: "+excp.message),!1;
}

if(res){




for(var errorDownload=!1,fileToDownload=[glsGlobal.CERT_WS_new,glsGlobal.KEY_WS_OLD_EXPIRATION,glsGlobal.CERT_WS_old],i=0;i<fileToDownload.length;i++)

if(!0==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DIR_PROGRAMPATH+Ti.Filesystem.separator+fileToDownload[i],fileToDownload[i]))
try{
GlsGeneral.WriteLog("### OK GetCertificato - downloaded: "+fileToDownload[i]);var
oldfile=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH,fileToDownload[i]),
newfile=Ti.Filesystem.getFile(dir_cert.nativePath,oldfile.name),

created=newfile.write(oldfile.read());

created&&
oldfile.deleteFile();

}catch(excp){
GlsGeneral.WriteLog("### ERROR GetCertificato - "+fileToDownload[i]+" - copyTo "+dir_cert.nativePath+": "+excp.message);
}else

{
errorDownload=!0,
GlsGeneral.WriteLog("### ERROR GetCertificato - "+fileToDownload[i]+" - errorDownload");

var oldfile=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator+glsGlobal.DIR_PROGRAMPATH,fileToDownload[i]);

oldfile.exists()&&
0==oldfile.size&&
oldfile.deleteFile();

}





if(objGlsFtp.CloseFtpnoEye(),!errorDownload)
return!0;
}

return!1;
},


networkManager.prototype.PingTest=function(sIP){


if(!0===settingsManager.getValue("sFlagAccessoConSim"))
return!0;

Ti.API.info("###############  PING "+sIP+" ......  ###############");var

objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(15e3),


result=objGlsFtp.ConnectFtpnoEye(sIP,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE);








return!0===result?(objGlsFtp.CloseFtpnoEye(),Ti.API.info("###############  PING "+sIP+" OK.  ###############")):Ti.API.info("###############  PING "+sIP+" NOT OK.  ###############"),result;
},

networkManager.prototype.GetIPAddress=function(){

return Ti.Platform.address;

},

networkManager.prototype.switchAPN=function(idxAPN){
var newIdxApn=idxAPN;

switch(idxAPN){

case 0:

newIdxApn=1;
break;

case 1:

newIdxApn=0;
break;

case 2:

newIdxApn=3;
break;

case 3:

newIdxApn=2;
break;


default:}


return newIdxApn;
},

networkManager.prototype.ImpostaAPN=function(){


var simPermanente=settingsManager.getValue("sFlagAccessoConSim");
if(!0===simPermanente)

return void Ti.API.info("#########  Sono in Sim Permanente non reimposto nessun APN");var








m_idxAPN,androidUtils=require("ch.iconmedia.androidutils"),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),networkOperatorName=androidUtils.getNetworkOperatorName(),provider=this.GetMobileProviderName(networkOperatorName).toLowerCase(),apn="";

switch(provider){

case"wind":
apn="wind_priv",
m_idxAPN=2;
break;

case"voda":
apn="voda_priv",
m_idxAPN=0;
break;

case"tim":

var tmpsede=settingsManager.getValue("sSede").toUpperCase();
Ti.API.info("#########  --> tmpsede  "+tmpsede),
"SM"==GlsUtil.Left(tmpsede,2)?(
apn="tim_pub",
m_idxAPN=5):(

apn="tim_priv",
m_idxAPN=4);}




Ti.API.info("#########  ImpostaAPN --> networkOperatorName  "+networkOperatorName),
Ti.API.info("#########  ImpostaAPN --> provider  "+provider),
Ti.API.info("#########  ImpostaAPN --> to "+apn+" with index "+m_idxAPN),

settingsManager.setValue("idxAPN",m_idxAPN),
settingsManager.setValue("NetworkOperator",provider),



intentMgr.changeAPN(apn,function(){
Ti.API.info("#########  ImpostaAPN --> requested changeAPN to "+apn);
});

},


networkManager.prototype.ReadForcedServerIPAddress=function(){var

ForcedServerIPAddress="",
sMyServerIPAddress=settingsManager.getValue("sMyServerIPAddress"),
sDirForcedServerIPAddress="ftpserverip",
objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager();


if(!1==objGlsFtp.ConnectFtpnoEye(sMyServerIPAddress,glsGlobal.FTP_UTENTE_NO_EYE,glsGlobal.FTP_PASSWORD_NO_EYE))


return objGlsFtp.CloseFtpnoEye(),ForcedServerIPAddress;


if(!0==objGlsFtp.RetriveFileFtpnoEye(glsGlobal.DATAPATH+sDirForcedServerIPAddress,sDirForcedServerIPAddress)){

var fForcedServerIPAddress=require("/gls_moduli/libTextDataBase").createlibTextDataBase();

fForcedServerIPAddress.DbTextOpenOnly(glsGlobal.DATAPATH+sDirForcedServerIPAddress),

ForcedServerIPAddress=fForcedServerIPAddress.DbTextFirst().trim(),

fForcedServerIPAddress.DbTextClose();

var objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+sDirForcedServerIPAddress);
}



return objGlsFtp.CloseFtpnoEye(),ForcedServerIPAddress;
},


networkManager.prototype.GetRealIPServerAddress=function(){


var ServerIPAddress=settingsManager.getValue("sMyServerIPAddress").trim();






return!1==settingsManager.getValue("sFlagEmergenza")&&!1==settingsManager.getValue("sFlagAccessoConSim")&&""!=settingsManager.getValue("sForcedServerIPAddress").trim()&&(ServerIPAddress=settingsManager.getValue("sForcedServerIPAddress").trim()),ServerIPAddress;

},



exports.createNetworkManager=function(){
return new networkManager;
};









