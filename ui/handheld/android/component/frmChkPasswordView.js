









var App=require("/lib/setup").App;






exports.getCenterView=function(onEscCallBack,onEntCallback,parentWin,passwordType){










































































function escCallback(){


App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),



App.settingsManager.setValue("bChkPassword",!1),
App.settingsManager.setValue("bShowProteggi",!1),

onEscCallBack&&
onEscCallBack();

}

function entCallback(){var


passwordToCheck="",
passwordToCheckEmergency=App.settingsManager.getValue("sPasswordServizio");

"parametri"==passwordType?
passwordToCheck=App.settingsManager.getValue("sPasswordParametri"):
"cambioprogramma"==passwordType&&(
passwordToCheck=App.settingsManager.getValue("sPasswordCambioProgramma")),


""!=passwordToCheck&&passwordToCheck==txtEdit.value||""!=passwordToCheckEmergency&&passwordToCheckEmergency==txtEdit.value?(

App.settingsManager.setValue("bChkPassword",!0),


!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboa