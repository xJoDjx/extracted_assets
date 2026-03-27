

exports.getSemaphoreView=function(){











































function networkChange(){
if("0.0.0.0"!=Titanium.Platform.address)
semaphore.applyProperties(semaphoreViewSettings.getSignalGreenViewSettings());else
{
var ipPhone=androidUtils.getCellularIpAddress();

Ti.API.info("####### Semaphore Network change - IP PHONE "+ipPhone),

void 0===ipPhone||null===ipPhone?

semaphore.applyProperties(semaphoreViewSettings.getSignalRedViewSettings()):



""==ipPhone.trim()?














semaphore.applyProperties(semaphoreViewSettings.getSignalRedViewSettings()):semaphore.applyProperties(semaphoreViewSettings.getSignalGreenViewSettings());







}
}var androidUtils=require("ch.iconmedia.androidutils"),semaphoreViewSettings=require("uiConfigs/android/handheld/semaphoreView_Settings").createSettingsManager(),baseView=Ti.UI.createView(semaphoreViewSettings.getBaseViewSettings()),semaphoreText=Ti.UI.createLabel(semaphoreViewSettings.getLabelViewSettings());semaphoreText.text="Connessione",baseView.add(semaphoreText);var semaphore=null;semaphore=1===Ti.App.Properties.getInt("semaforo",0)?Ti.UI.createView(semaphoreViewSettings.getSignalGreenViewSettings()):Ti.UI.createView(semaphoreViewSettings.getSignalRedViewSettings()),baseView.add(semaphore);var intervalID=setInterval(function(){1===Ti.App.Properties.getInt("semaforo")?(Ti.API.info("####### Semaphore Interval set Green "),semaphore.applyProperties(semaphoreViewSettings.getSignalGreenViewSettings())):(Ti.API.info("####### Semaphore Interval set Red "),semaphore.applyProperties(semaphoreViewSettings.getSignalRedViewSettings()))},3e4);












return Titanium.Network.addEventListener("change",networkChange),baseView.stop=function(){clearInterval(intervalID),Titanium.Network.removeEventListener("change",networkChange)},baseView;
};