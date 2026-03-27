









var App=require("/lib/setup").App;

exports.getCenterView=function(){







































































































































































































































































































































function escCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){


App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


actWin.hide(),
actWin.closeAsModal(),
actWin=null,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1;

},2e3);

}));

}


function entCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){

if(!0===chkBoxEmergenzaSocketPort.value&&!0===chkBoxAccessoConSim.value)





return actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,App.localeManager.i18n.getString("frmShare.messageSimNoEmergencySocket")),void(m_buttonClicked=!1);


if(!0===chkBoxAccessoConSim.value&&!1===chkBoxEmergency.value)





return actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,App.localeManager.i18n.getString("frmShare.messageSimEmergencyServer")),void(m_buttonClicked=!1);


!0===chkBoxEmergency.value?(
App.settingsManager.setValue("sFlagEmergenza",!0),
App.settingsManager.setValue("EmergencyServerIPAddress",edtServer.value),
App.settingsManager.setValue("sMyServerIPAddress",edtServer.value),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,edtServer.value),

!Ti.App.Properties.hasProperty("SmartdriverBox")&&(

intentMgr.setEmergencyUrl("http://"+edtServer.value+"/glsmobile_swd/"),

Ti.API.info("##### setEmergencyFtpSet FOR LOGVIEW"),
intentMgr.setEmergencyFtpSet(edtServer.value,"21","emergency_logcat",App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE))):(



App.settingsManager.setValue("sFlagEmergenza",!1),

App.settingsManager.setValue("sMyServerIPAddress",App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"))),

edtServer.value=App.settingsManager.getValue("sMyServerIPAddress"),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,""),
!Ti.App.Properties.hasProperty("SmartdriverBox")&&(

intentMgr.resetEmergencyUrl(),
intentMgr.setEmergencyFtpReset())),



!0===chkBoxEmergenzaSocketPort.value?(
App.settingsManager.setValue("sFlagEmergenzaSocketPort",!0),
App.settingsManager.setValue("sMySocketPort",edtPort.value),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"")):(


App.settingsManager.setValue("sFlagEmergenzaSocketPort",!1),
App.settingsManager.setValue("sMySocketPort",App.glsGlobal.PORT_SOCKET),
App.settingsManager.setValue("EmergencySocketPort",App.settingsManager.getValue("sMySocketPort")),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,""));



var message="";

if(!0===chkBoxAccessoConSim.value){

if(!0!==App.network.EmergencyConnectWithSIMCARD(!0))
















App.settingsManager.setValue("sFlagAccessoConSim",!1),
message=App.localeManager.i18n.getString("frmShare.messageSIMConnectionNotActivatedError");else if(App.settingsManager.setValue("sFlagAccessoConSim",!0),message=App.localeManager.i18n.getString("frmShare.messageSIMConnectionActivated"),Ti.App.fireEvent("app:setmobiledataon"),Ti.App.Properties.setBool("ReadsPunto",!0),!Ti.App.Properties.hasProperty("SmartdriverBox"))intentMgr.setWiFiOff(),wifiOn=!1;else{var wificontroltimodule=require("ch.iconmedia.wificontroller");wificontroltimodule.wifi_off_api(),wifiOn=!1}}else







if(App.network.EmergencyConnectWithSIMCARD(!1),App.settingsManager.setValue("sFlagAccessoConSim",!1),message=App.localeManager.i18n.getString("frmShare.messageSIMConnectionNotActivated"),!Ti.App.Properties.hasProperty("SmartdriverBox"))

intentMgr.setWiFiOn(),
wifiOn=!0;else
{
var wificontroltimodule=require("ch.iconmedia.wificontroller");
wificontroltimodule.wifi_on_api(),
wifiOn=!0;
}


var val=0;
Ti.App.Properties.hasProperty("SmartdriverBox")||(
0==radioGroup.selectedValue?(

Ti.API.info("############ IMPOSTATA FREQUENZA AUTOMATICA"),

App.settingsManager.setValue("BandaWifi","0"),
val="0",

intentMgr.setWiFiAutoFrequency()):

1==radioGroup.selectedValue?(

Ti.API.info("############ IMPOSTATA FREQUENZA 2.4GHz"),

App.settingsManager.setValue("BandaWifi","1"),
val="1",

intentMgr.setWiFi2GHzFrequency()):(



Ti.API.info("############ IMPOSTATA FREQUENZA 5GHz"),

App.settingsManager.setValue("BandaWifi","2"),
val="2",

intentMgr.setWiFi5GHzFrequency())),



App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEBANDAWIFI,val),



App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZA,App.settingsManager.getValue("sFlagEmergenza")?"1":"0"),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGEMERGENZASOCKETPORT,!0===App.settingsManager.getValue("sFlagEmergenzaSocketPort")?"1":"0"),

App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGACCESSOCONSIM,App.settingsManager.getValue("sFlagAccessoConSim")?"1":"0"),

""==message?(




























































!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


actWin.hide(),
actWin.closeAsModal(),
actWin=null,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),
m_buttonClicked=!1):(actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,message,function(){!0==wifiOn?(actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){m_buttonClicked=!1;try{var sf=App.network.ReadSiglaPuntoFile();App.settingsManager.setValue("sPunto",sf)}catch(excp){}App.missing(keyboard)||(keyboard.isVisible()&&keyboard.close(),keyboard.dispose(),keyboard=null),actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},1e4)})):(!App.missing(keyboard)&&(keyboard.isVisible()&&keyboard.close(),keyboard.dispose(),keyboard=null),App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1)}));


},2e3);

}));

}









































































function refresh(){

try{

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(exception){

}

}

function onLoad(){


var banda=App.settingsManager.getValue("BandaWifi");










if(Ti.App.Properties.hasProperty("SmartdriverBox")||("0"==banda?radioGroup.setSelected(0):"1"==banda?radioGroup.setSelected(1):radioGroup.setSelected(2)),!0==App.settingsManager.getValue("sFlagEmergenza")||!0==App.settingsManager.getValue("sFlagAccessoConSim")){
var em=App.settingsManager.getValue("EmergencyServerIPAddress");
App.settingsManager.setValue("sMyServerIPAddress",em),
chkBoxEmergency.value=!0,
edtServer.enabled=!0;

}else{


var em=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress"));

App.settingsManager.setValue("sMyServerIPAddress",em),
chkBoxEmergency.value=!1,
edtServer.enabled=!1,
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESERVEREMERGENZA,"");
}



if(edtServer.value=App.settingsManager.getValue("sMyServerIPAddress"),!0==App.settingsManager.getValue("sFlagEmergenzaSocketPort")){
var em=App.settingsManager.getValue("EmergencySocketPort");
App.settingsManager.setValue("sMySocketPort",em),
chkBoxEmergenzaSocketPort.value=!0,
edtPort.enabled=!0;
}else{
var em=App.glsGlobal.PORT_SOCKET;
App.settingsManager.setValue("sMySocketPort",em),
chkBoxEmergenzaSocketPort.value=!1,
edtPort.enabled=!1,
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILESOCKETPORTEMERGENZA,"");

}

edtPort.value=App.settingsManager.getValue("sMySocketPort"),

""==edtPort.value&&(
edtPort.value=App.glsGlobal.PORT_SOCKET),


chkBoxAccessoConSim.enabled=!0,


chkBoxAccessoConSim.value=!0==App.settingsManager.getValue("sFlagAccessoConSim"),




_isWaiting=!1,

intervalID=setInterval(function(){
refresh();
},6e4);

}

function onCloseCleanup(){

clearInterval(intervalID);

}var objGlsFtp=require("/gls_moduli/GlsFtp").createGlsFtpManager(12e4),intentMgr=require("/gls_moduli/intentManager").createIntentManager(),actWin=null,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmShareView_Settings").createSettingsManager(),lblhead=Ti.UI.createLabel(frmSettings.getlblHeadSettings());lblhead.text=App.localeManager.i18n.getString("frmShare.lblhead"),viewDati.add(lblhead);var label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmShare.label1"),viewDati.add(label1);var edtServer=Ti.UI.createTextField(frmSettings.getEdtServerSettings());edtServer.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("numbersonly",!0,null,!0,!0),viewDati.add(edtServer),edtServer.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtServer),keyboard.show())});var btnTest=Ti.UI.createButton(frmSettings.getbtnTestSettings());btnTest.title=App.localeManager.i18n.getString("frmShare.test"),viewDati.add(btnTest);var chkBoxEmergency=Ti.UI.createSwitch(frmSettings.getchkBoxEmergencyServerSettings());chkBoxEmergency.title=App.localeManager.i18n.getString("frmShare.emergency"),viewDati.add(chkBoxEmergency);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmShare.label3"),viewDati.add(label3);var edtPort=Ti.UI.createTextField(frmSettings.getEdtPortSettings());edtPort.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS,viewDati.add(edtPort),edtPort.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtPort),keyboard.show())}),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtServer.blur(),edtPort.blur()});var btnTestPort=Ti.UI.createButton(frmSettings.getbtnTestPortSettings());btnTestPort.title=App.localeManager.i18n.getString("frmShare.test"),viewDati.add(btnTestPort);var chkBoxEmergenzaSocketPort=Ti.UI.createSwitch(frmSettings.getchkBoxEmergenzaSocketPortSettings());if(chkBoxEmergenzaSocketPort.title=App.localeManager.i18n.getString("frmShare.emergency"),viewDati.add(chkBoxEmergenzaSocketPort),!Ti.App.Properties.hasProperty("SmartdriverBox")){var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmShare.label2"),viewDati.add(label2);var radioButton=require("ui/handheld/common/component/radioButtonGroup_horizontal"),radioGroup=radioButton.createGroup({groupId:1,top:300,left:3,right:3,font:{fontFamily:"Arial",fontSize:16},height:60,color:"black",layout:"horizontal",radioItemsValue:["Auto","2.4GHz","5GHz"],radioItemsPadding:30,radioItemsBackgroundSelectedImage:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/radioButtonActive.png",radioItemsBackgroundImage:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/radioButton.png",radioItemsWidth:33,radioItemsHeight:34});viewDati.add(radioGroup)}var chkBoxAccessoConSim=Ti.UI.createSwitch(frmSettings.getchkBoxAccessoConSIMSettings());chkBoxAccessoConSim.title=App.localeManager.i18n.getString("frmShare.lblconnessionesim"),viewDati.add(chkBoxAccessoConSim);var btnEnt=Ti.UI.createButton(frmSettings.getbtnEntSettings());btnEnt.title=App.localeManager.i18n.getString("frmShare.btnPrg1"),viewDati.add(btnEnt);var btnEsc=Ti.UI.createButton(frmSettings.getbtnEscSettings());btnEsc.title=App.localeManager.i18n.getString("frmShare.btnPrg2"),viewDati.add(btnEsc);var m_buttonClicked=!1;btnTestPort.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){var ObjSocket=require("/gls_moduli/GlsSocketCallback").createTiSocket();ObjSocket.TestSocket(edtServer.value,edtPort.value,function(){actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"Si! Il socket sulla porta "+edtPort.value+" del server "+edtServer.value+" \xE8 raggiungibile.",function(){return ObjSocket=null,void(m_buttonClicked=!1)})},function(){actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"No! Il socket sulla porta "+edtPort.value+" del server "+edtServer.value+" non \xE8 raggiungibile.",function(){return ObjSocket=null,void(m_buttonClicked=!1)})})},2e3)}))});var androidUtils=require("ch.iconmedia.androidutils");btnTest.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){if(!0==App.settingsManager.getValue("sFlagAccessoConSim")){var GlsEyeWS=require("/gls_moduli/GlsEyeWebService").createGlsEyeWebService();GlsEyeWS.ws_Eye_Test(function(result){Ti.API.info("########################   GlsEyeWS.ws_Eye_Test result = "+result),"GLS_OK"==result?(actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"Si! Server "+edtServer.value+" raggiungibile.",function(){m_buttonClicked=!1})):(actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"No! Server "+edtServer.value+" non raggiungibile.",function(){m_buttonClicked=!1}))})}else{if("0.0.0.0"==Ti.Platform.address)return actWin.hide(),actWin.closeAsModal(),actWin=null,void App.UI.notification.showMessage(win,"WiFi non disponibile!",function(){m_buttonClicked=!1});var res=!0;0?(actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"No! Server "+edtServer.value+" non raggiungibile!",function(){m_buttonClicked=!1})):!0==objGlsFtp.ConnectFtpnoEye(edtServer.value,App.glsGlobal.FTP_UTENTE_NO_EYE,App.glsGlobal.FTP_PASSWORD_NO_EYE)?(objGlsFtp.CloseFtpnoEye(),actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"Si! Server "+edtServer.value+" raggiungibile.",function(){m_buttonClicked=!1})):(actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.notification.showMessage(win,"No! Server "+edtServer.value+" non raggiungibile.",function(){m_buttonClicked=!1}))}},2e3)}))});var escSettings=frmSettings.getEscSettings(),entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),wifiOn=!1;btnEnt.addEventListener("click",function(){entCallback()}),btnEsc.addEventListener("click",function(){escCallback()});var buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);win.add(buttonView);var _isInitializing=!1,_isWaiting=!0;Titanium.UI.Android.hideSoftKeyboard(),App.debugInfoEnabled&&Ti.API.info("**** ending window at: "+App.getDate()),App.debugInfoEnabled&&Ti.API.info("****** frmshareView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),win.reload=function(){},win.paused=function(){},win.doInit=function(){},win.checkForUpdates=function(){},chkBoxEmergency.addEventListener("click",function(){edtServer.enabled=chkBoxEmergency.value,!1===chkBoxEmergency.value&&(edtServer.value=App.network.MyServerIPAddress(App.settingsManager.getValue("globalIPAddress")))}),chkBoxEmergenzaSocketPort.addEventListener("click",function(){edtPort.enabled=chkBoxEmergenzaSocketPort.value,!1===chkBoxEmergenzaSocketPort.value&&(edtPort.value=App.glsGlobal.PORT_SOCKET)});var intervalID=-1;;;













































return win.onAnimationCompleted=function(){dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmshareView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmshareView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};