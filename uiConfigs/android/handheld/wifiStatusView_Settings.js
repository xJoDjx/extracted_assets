
var WifiStatusViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





WifiStatusViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





WifiStatusViewSettingsController.prototype.getLabelWifiSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
width:Ti.UI.SIZE,
height:21};


return settings;

},





WifiStatusViewSettingsController.prototype.getLabelWifiNameSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"#000084",
left:6,
width:84,
height:21};


return settings;

},





WifiStatusViewSettingsController.prototype.getLabelWifiValueSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:3,
width:Ti.UI.SIZE,
height:Ti.UI.SIZE};


return settings;

},


exports.createSettingsManager=function(){
return new WifiStatusViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;