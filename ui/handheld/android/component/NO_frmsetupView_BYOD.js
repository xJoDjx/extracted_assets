











var App=require("/lib/setup").App;

exports.getCenterView=function(){




























































































































































































































































































































































































































































































































































function updateData(){

lblSede.text=App.settingsManager.getValue("sSede"),
lblOperatore.text=App.settingsManager.getValue("iTerminale"),


lblDataOra.text=App.getDate(),


lblPassword.text=""==App.settingsManager.getValue("sPasswordParametri")?"(nessuna)":

App.settingsManager.getValue("sPasswordParametri"),


edtLetture.value=App.settingsManager.getValue("lMaxRecords"),


chkBoxScanAutisti.value="Checked"==App.settingsManager.getValue("sFlagAssAutista"),





Ti.App.Properties.hasProperty("SmartdriverBox")||(
"Checked"==App.settingsManager.getValue("sFlagRingScanner")?
chkBoxRingScanner.value=!0:

chkBoxRingScanner.value=!1);



}







function escCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){



if(App.isNumeric(edtLetture.value))

0>=edtLetture.value?(
App.settingsManager.setValue("lMaxRecords",App.glsGlobal.IMAXRECORDSDEFAULT),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMAXRECORDS,App.glsGlobal.IMAXRECORDSDEFAULT)):(

App.settingsManager.setValue("lMaxRecords",edtLetture.value),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEMAXRECORDS,edtLetture.value.toString()));else





return void(edtLetture.value="");


try{
var flag=!0===chkBoxScanAutisti.value?"Checked":"Unchecked";
App.settingsManager.setValue("sFlagAssAutista",flag),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGASSAUT,flag);
}catch(exception){

}


if(!Ti.App.Properties.hasProperty("SmartdriverBox"))
try{
var flagA=!0===chkBoxRingScanner.value?"Checked":"Unchecked";
App.settingsManager.setValue("sFlagRingScanner",flagA),
App.iniFileManager.writeString(App.glsGlobal.PROGRAMPATH+App.glsGlobal.INIFILENAME,App.glsGlobal.INIFILEFLAGRINGSCANNER,flagA);
}catch(exception){

}



m_buttonClicked=!1,

App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE),
actWin.hide(),
actWin.closeAsModal(),
actWin=null;

},250);

}));

}

function tabCallback(){

_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){var

pageWindow=App.createBaseControllerWindow(),

pageController=App.createController("ui/handheld/android/controller/frmNetInfoScreenWindow",pageWindow,{
params:{
modeType:"setup"}});



actWin.hide(),
actWin.closeAsModal(),
actWin=null,

App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1;

},250);

}));

}var objDeviceInfo=require("/gls_moduli/GlsDeviceInfo").createGlsDeviceInfo(),androidUtils=require("ch.iconmedia.androidutils"),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmSettings=require("uiConfigs/android/handheld/frmsetupView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmsetup.label1"),viewDati.add(label1);var sn=objDeviceInfo.getDeviceSerialNumber(),labelSN=Ti.UI.createLabel(frmSettings.getLabelSNSettings());labelSN.html="<strong>S/N:</strong> "+sn,viewDati.add(labelSN);var counter=0;label1.addEventListener("click",function(){if(!(Ti.App.Properties.hasProperty("SmartdriverBox")||Ti.App.Properties.hasProperty("Smartdriver")||Ti.App.Properties.hasProperty("smartdriver_easy"))){if(5>counter)return void counter++;counter=0;var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmServerFTPScreenWindow",pageWindow,{params:{modeType:"setup"}});App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE)}});var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmsetup.esc"),viewDati.add(label2);var btnSiglaSede=Ti.UI.createButton(frmSettings.getbtnSiglaSedeSettings());btnSiglaSede.title=App.localeManager.i18n.getString("frmsetup.btnSiglaSede"),viewDati.add(btnSiglaSede);var m_buttonClicked=!1,actWin=null;btnSiglaSede.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmSedeScreenWindow",pageWindow,{params:{modeType:"setup"}});App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),actWin.hide(),actWin.closeAsModal(),actWin=null,m_buttonClicked=!1},250)}))});var honeywellSDKManager;if(!1===Ti.App.Properties.getBool("byod_release")&&"honeywell"==Ti.Platform.manufacturer.toLowerCase()&&"ct60"==Ti.Platform.model.toLowerCase()){function showCriterioPicker(closeCallback,selectedCriteria,dialogTitle){for(var selectedIndex=0,data=[],currentIndex=0,counter=0,ln=5;counter<ln;counter++)data[counter]=condLabel[counter],cond[counter].toLowerCase()==selectedCriteria.toLowerCase()&&(currentIndex=counter);var opts={options:data,selectedIndex:currentIndex,destructive:0,title:dialogTitle},dialog=Ti.UI.createOptionDialog(opts);return dialog.openAnimated=function(){function onSelectDialog(event){if(!event.cancel){var selectedIndex=event.source.selectedIndex;closeCallback&&closeCallback(selectedIndex)}}dialog.addEventListener("click",onSelectDialog),dialog.show()},dialog}honeywellSDKManager=require("ch.iconmedia.honeywellsdk"),Ti.API.info("############ AFTER  honeywellSDKManager creation"),honeywellSDKManager.init(),Ti.API.info("############ AFTER  honeywellSDKManager init");var btnTouchScreenCT60=Ti.UI.createButton(frmSettings.getbtnTouchScreenCT60Settings());btnTouchScreenCT60.title="TOUCH ",viewDati.add(btnTouchScreenCT60);var condLabel=[];condLabel[0]="",condLabel[1]="Normale",condLabel[2]="Dito",condLabel[3]="Pennino",condLabel[4]="Guanto";var cond=[];cond[0]="",cond[1]="Normal",cond[2]="Finger",cond[3]="Stylus",cond[4]="Glove";;btnTouchScreenCT60.addEventListener("click",function(){var pickerWindow=showCriterioPicker(function(selectedIndex){var screen_profile=cond[selectedIndex];if(""!=screen_profile.trim()){var new_screen_profile=honeywellSDKManager.setTouchScreenProfile(screen_profile);switch(""==new_screen_profile&&(new_screen_profile=honeywellSDKManager.getTouchScreenProfile()),new_screen_profile.toLowerCase()){case"normal":btnTouchScreenCT60.title="TOUCH: NORMALE";break;case"stylus":btnTouchScreenCT60.title="TOUCH: PENNINO";break;case"glove":btnTouchScreenCT60.title="TOUCH: GUANTO";break;case"finger":btnTouchScreenCT60.title="TOUCH: DITO";}}pickerWindow=null},honeywellSDKManager.getTouchScreenProfile(),"Scegli la modalit\xE0 di utilizzo dello schermo");pickerWindow.openAnimated()})}var btnOperatore=Ti.UI.createButton(frmSettings.getbtnOperatoreSettings());btnOperatore.title=App.localeManager.i18n.getString("frmsetup.btnOperatore"),viewDati.add(btnOperatore),btnOperatore.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmIdTerminaleScreenWindow",pageWindow,{params:{modeType:"setup"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},250)}))});var btnDataOra=Ti.UI.createButton(frmSettings.getbtnDataOraSettings());btnDataOra.title=App.localeManager.i18n.getString("frmsetup.btnDataOra"),Ti.App.Properties.hasProperty("SmartdriverBox")||(viewDati.add(btnDataOra),btnDataOra.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmDateTimeScreenWindow",pageWindow,{params:{modeType:"setup"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},250)}))}));var btnPassword=Ti.UI.createButton(frmSettings.getbtnPasswordSettings());btnPassword.title=App.localeManager.i18n.getString("frmsetup.btnPassword"),viewDati.add(btnPassword),btnPassword.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){var msgWin=App.createBaseControllerWindow(),password=require("ui/handheld/android/component/frmPasswordView").getCenterView(function(){msgWin.close(),msgWin=null,m_buttonClicked=!1},function(){setTimeout(function(){msgWin.close(),msgWin=null},500),updateData(),m_buttonClicked=!1},msgWin);msgWin.add(password),actWin.hide(),actWin.closeAsModal(),actWin=null,msgWin.open()},250)}))});var btnShares=Ti.UI.createButton(frmSettings.getbtnSharesSettings());btnShares.title=App.localeManager.i18n.getString("frmsetup.btnShares"),Ti.App.Properties.hasProperty("SmartdriverBox")||(viewDati.add(btnShares),btnShares.addEventListener("click",function(){_isWaiting||m_buttonClicked||(m_buttonClicked=!0,actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),actWin.openAsModal(function(){setTimeout(function(){var pageWindow=App.createBaseControllerWindow(),pageController=App.createController("ui/handheld/android/controller/frmShareScreenWindow",pageWindow,{params:{modeType:"setup"}});actWin.hide(),actWin.closeAsModal(),actWin=null,App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),m_buttonClicked=!1},250)}))}));var labelLetture=Ti.UI.createLabel(frmSettings.getlabelLettureSettings());labelLetture.text=App.localeManager.i18n.getString("frmsetup.labelLetture"),viewDati.add(labelLetture);var edtLetture=Ti.UI.createTextField(frmSettings.getedtLettureSettings());edtLetture.visible=!0,viewDati.add(edtLetture);var keybMgr=require("ui/handheld/common/component/glsKeyboard");edtLetture.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS,keyboard=new keybMgr("numbersonly",!0,null,!0,!0),edtLetture.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtLetture),keyboard.show())}),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtLetture.blur()});var lblSede=Ti.UI.createLabel(frmSettings.getlblSedeSettings());lblSede.text="",viewDati.add(lblSede);var lblOperatore=Ti.UI.createLabel(frmSettings.getlblOperatoreSettings());lblOperatore.text="",viewDati.add(lblOperatore);var lblDataOra=Ti.UI.createLabel(frmSettings.getlblDataOraSettings());Ti.App.Properties.hasProperty("SmartdriverBox")||(lblDataOra.text=App.getDate(),viewDati.add(lblDataOra));var lblPassword=Ti.UI.createLabel(frmSettings.getlblPasswordSettings());lblPassword.text="********",viewDati.add(lblPassword);var lblF2=Ti.UI.createLabel(frmSettings.getlblF2Settings());lblF2.text=App.localeManager.i18n.getString("frmsetup.lblF2"),viewDati.add(lblF2);var chkBoxScanAutisti=Ti.UI.createSwitch(frmSettings.getchkBoxScanAutistiSettings());chkBoxScanAutisti.title=App.localeManager.i18n.getString("frmsetup.chkBoxScanAutisti"),viewDati.add(chkBoxScanAutisti);var chkBoxRingScanner=Ti.UI.createSwitch(frmSettings.getchkRingScannerSettings());Ti.App.Properties.hasProperty("SmartdriverBox")||(chkBoxRingScanner.title=App.localeManager.i18n.getString("frmsetup.chkBoxRingScanner"),viewDati.add(chkBoxRingScanner));var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings(),


buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,null,tabCallback,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmsetupView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{

function onLoad(){



if(_isWaiting=!1,"honeywell"==Ti.Platform.manufacturer.toLowerCase()&&"ct60"==Ti.Platform.model.toLowerCase()){

var screen_profile=honeywellSDKManager.getTouchScreenProfile();

switch(screen_profile.toLowerCase()){
case"normal":
btnTouchScreenCT60.title="TOUCH: NORMALE";
break;
case"stylus":
btnTouchScreenCT60.title="TOUCH: PENNINO";
break;
case"glove":
btnTouchScreenCT60.title="TOUCH: GUANTO";
break;
case"finger":
btnTouchScreenCT60.title="TOUCH: DITO";}


}

intervalID=setInterval(function(){
refresh();
},6e4);


}

function onCloseCleanup(){

clearInterval(intervalID),



App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null);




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

}var intervalID=-1;;;

}














































return win.onAnimationCompleted=function(){updateData(),dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmsetupView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmsetupView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};