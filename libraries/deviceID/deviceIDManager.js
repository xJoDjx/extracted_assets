




exports.getDeviceID=function(){

if("iPhone OS"===Ti.Platform.name){


var deviceID=Titanium.App.Properties.getString("deviceID","none");














return"none"===deviceID&&(deviceID=Titanium.Platform.id,Titanium.App.Properties.setString("deviceID",deviceID)),deviceID;

}

var deviceID=Titanium.App.Properties.getString("deviceID","none");








return"none"===deviceID&&(deviceID=Titanium.Platform.id,Titanium.App.Properties.setString("deviceID",deviceID)),deviceID;


};