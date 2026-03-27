
var BatteryStatusViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





BatteryStatusViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





BatteryStatusViewSettingsController.prototype.getLabelBatterySettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,

width:117,
height:21};


return settings;

},





BatteryStatusViewSettingsController.prototype.getLabelBatteryValueSettings=function(){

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
return new BatteryStatusViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;