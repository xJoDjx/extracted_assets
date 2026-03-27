
var GPRSViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





GPRSViewSettingsController.prototype.getGprsViewSettings=function(){

var settings={
backgroundColor:"#000084",
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
top:7.5,
left:78,
right:3,

height:24,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};



return settings;

},


exports.createSettingsManager=function(){
return new GPRSViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;									