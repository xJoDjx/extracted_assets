
var MainInfoViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





MainInfoViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





MainInfoViewSettingsController.prototype.getTermSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
backgroundColor:"black",
left:12,
width:69,
height:24,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





MainInfoViewSettingsController.prototype.getLblIPAddressNameSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
backgroundColor:"black",
left:6,
width:183,
height:24,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





MainInfoViewSettingsController.prototype.getAutistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
backgroundColor:"black",
left:6,
width:69,
height:24,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},


exports.createSettingsManager=function(){
return new MainInfoViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;