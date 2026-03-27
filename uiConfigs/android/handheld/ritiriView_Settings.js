
var RitiriViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





RitiriViewSettingsController.prototype.getRitiriViewSettings=function(){

var settings={
backgroundColor:"black",
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
top:7.5,
left:78,
width:79.5,
height:24,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};



return settings;

},

RitiriViewSettingsController.prototype.getRitiriYesSettings=function(){

var settings={
backgroundColor:"#008100"};


return settings;

},

RitiriViewSettingsController.prototype.getRitiriNoSettings=function(){

var settings={
backgroundColor:"black"};


return settings;

},


exports.createSettingsManager=function(){
return new RitiriViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;