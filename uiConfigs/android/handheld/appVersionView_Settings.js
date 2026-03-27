
var AppVersionViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





AppVersionViewSettingsController.prototype.getAppVersionViewSettings=function(){

var settings={
backgroundColor:"black",
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
top:7.5,
left:3,
width:82.5,
height:24,
text:"V: "+Ti.App.version,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};




return settings;

},


exports.createSettingsManager=function(){
return new AppVersionViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;