var









App=require("/lib/setup").App,
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
soundManager=require("libraries/soundManager/soundManager").createSoundManager(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();

exports.getCenterView=function(){










































function barcodeReadSuccessCallback(e){




if(Titanium.API.info("#################################   in frmSegnacollaturaGuidata e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),GlsGeneral.WriteLog("OK - frmSegnacollaturaGuidata, lettura barcode "+e.barcodeData),!!b_barcodeReadEnabled){



b_barcodeReadEnabled=!1;

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
Ti.API.info("###############  EXCEPTION IN SOUND AND VIBRATE");
}

edtCodice.value=GlsGeneral.FormatCodice(e.barcodeData);
var code=edtCodice.value;

if(1<code.length){




if(objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),code=GlsGeneral.CheckCodice(code),""===code)







return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),App.UI.notification.showMessage(win,"Codice non valido.",function(){objGestioneNotificheLED.setScanningAllowed(!0)}),void(edtCodice.value="");

objGestioneNotificheLED.notifySUCCESS(),


m_buttonClicked=!0,
b_barcodeReadEnabled=!1,

checkRID(edtCodice.value.trim(),"",function(e){


!0===e&&
soundManager.play_600_1000(),


m_buttonClicked=!1,
b_barcodeReadEnabled=!0,

edtCodice.value="";


},function(e){


m_buttonClicked=!1,
b_barcodeReadEnabled=!0,

edtCodice.value="";

});
}}

}

function barcodeReadFailureCallback(e){
Titanium.API.info("#################################   in frmSegnacollaturaGuidata e barcodeReadFailureCallback  per barcode     #################################");
}

function barcodeinitFailureCallback(e){
Titanium.API.info("#################################   in frmSegnacollaturaGuidata  barcodeinitFailureCallback   #################################");
}













function openDecoder(bEnable){


b_barcodeReadEnabled=!0==bEnable;




}




































function checkRID(codice,ristampa,onSuccessCallback,onFailureCallback){
var m_Ristampa=ristampa;

GlsGeneral.WriteLog("Chiamata Segnacollatura RID per barcode "+codice+" e flag ristampa "+m_Ristampa),

glsCheckRID.checkProgressStatus(codice,m_Ristampa,function(result){return(


GlsGeneral.WriteLog("Chiamata Segnacollatura RID per barcode "+codice+" e flag ristampa "+m_Ristampa+" con risposta Progress "+JSON.stringify(result)),


""==result.Risposta&&""==result.Ristampa)?(

"function"==typeof onSuccessCallback&&
onSuccessCallback(!1),


m_buttonClicked=!1,void(
b_barcodeReadEnabled=!0)):

""!==result.Risposta&&""==result.Ristampa?void

fuoriTuttiMessageManager.showSegnacollaturaGenericMessage(win,"alert",result.Risposta,function(e){








return"function"==typeof onFailureCallback&&onFailureCallback(!1),m_buttonClicked=!1,void(b_barcodeReadEnabled=!0);
}):void(



""!==result.Risposta&&"Q"==result.Ristampa.toUpperCase()?

fuoriTuttiMessageManager.showSegnacollaturaPrintMessage(win,"alert",result.Risposta,function(e){


checkRID(codice,"R",onSuccessCallback,onFailureCallback);



},function(e){


"function"==typeof onSuccessCallback&&
onSuccessCallback(!1),


m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
}):(


"function"==typeof onSuccessCallback&&
onSuccessCallback(!1),


m_buttonClicked=!1,
b_barcodeReadEnabled=!0));



},function(e){


fuoriTuttiMessageManager.showSegnacollaturaGenericMessage(win,"stop","ERRORE DURANTE LA CHIAMATA SOCKET.\r\nRIPROVARE.",function(e){


"function"==typeof onFailureCallback&&
onFailureCallback(!1),


m_buttonClicked=!1,
b_barcodeReadEnabled=!0;
});


});


}

function escCallback(){

_isWaiting||


m_buttonClicked||(



m_buttonClicked=!0,

b_barcodeReadEnabled=!1,

!App.missing(dolphinBarcodeReader)&&(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),



!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),


App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE));



}

function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&(



m_buttonClicked=!0,

b_barcodeReadEnabled=!1,

0<edtCodice.value.trim().length)){

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader);

var code=GlsGeneral.FormatCodice(edtCodice.value);

if(1<code.length){


if(code=GlsGeneral.CheckCodice(code),""===code)









return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),App.UI.notification.showMessage(win,"Codice non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),m_buttonClicked=!1,void(b_barcodeReadEnabled=!0)}),void(edtCodice.value="");

objGestioneNotificheLED.notifySUCCESS(),
objGestioneNotificheLED.setScanningAllowed(!1),


m_buttonClicked=!0,

checkRID(edtCodice.value.trim(),"",function(e){


!0===e&&
soundManager.play_600_1000(),


objGestioneNotificheLED.setScanningAllowed(!0),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0,

edtCodice.value="";


},function(e){


objGestioneNotificheLED.setScanningAllowed(!0),
m_buttonClicked=!1,
b_barcodeReadEnabled=!0,

edtCodice.value="";

});

}

}

}var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages(),glsCheckRID=require("/gls_moduli/GlsCheckRID").createGlsCheckRID(),dolphinBarcodeReader=null,b_barcodeReadEnabled=!1,viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var frmSettings=require("uiConfigs/android/handheld/frmSegnacollaturaGuidataView_Settings").createSettingsManager(),ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var lblHead=Ti.UI.createLabel(frmSettings.getlblHeadSettings());lblHead.text=App.localeManager.i18n.getString("frmSegnacollaturaGuidata.lblHead"),viewDati.add(lblHead);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmSegnacollaturaGuidata.label2"),viewDati.add(label2);;;;dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback});var m_buttonClicked=!1,edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.value="",edtCodice.fireEvent("change"),edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),keyboard.setEnterCallback(entCallback),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()});;;var

escSettings=frmSettings.getEscSettings(),
entSettings=frmSettings.getEntSettings(),
buttonOneSettings=frmSettings.getButtonOneSettings(),
buttonThreeSettings=frmSettings.getButtonThreeSettings(),
buttonTwoSettings=frmSettings.getButtonTwoSettings(),

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,
buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,null,null);

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmIdAutistaView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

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

_isWaiting=!1,

battery&&(

battery.startMonitoring(),

battery.refresh()),



intervalID=setInterval(function(){
refresh();
},6e4),

openDecoder(!0);

}

function onCloseCleanup(){

battery&&

battery.stopMonitoring(),



clearInterval(intervalID);

}

function refresh(){

try{

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo(),


battery.refresh();

}catch(exception){

}

};;

}








































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmSegnacollaturaGuidataView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmSegnacollaturaGuidataView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};