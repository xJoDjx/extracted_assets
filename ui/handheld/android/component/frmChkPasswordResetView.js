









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

function entCallback(){

var passwordToCheckEmergency=App.settingsManager.getValue("sPasswordServizio");

""!=passwordToCheckEmergency&&passwordToCheckEmergency==txtEdit.value?(

App.settingsManager.setValue("bChkPassword",!0),


!App.missing(keyboard)&&(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null),



onEntCallback&&
onEntCallback()):



txtEdit.value="";


}App.missing(passwordType)&&(passwordType="parametri");var win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertica