
var SemaphoreViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;


};





SemaphoreViewSettingsController.prototype.getBaseViewSettings=function(){

var settings={
backgroundColor:"#000084",
top:7.5,
left:78,
right:3,

height:24};


return settings;

},





SemaphoreViewSettingsController.prototype.getSignalGreenViewSettings=function(){

var settings={
backgroundColor:"green",
borderRadius:25,

right:5,
width:18,
height:18};


return settings;
},





SemaphoreViewSettingsController.prototype.getSignalRedViewSettings=function(){

var settings={
backgroundColor:"red",
borderRadius:25,

right:5,
width:18,
height:18};


return settings;
},





SemaphoreViewSettingsController.prototype.getLabelViewSettings=function(){

var settings={
backgroundColor:"#000084",
font:{
fontFamily:"Arial",
fontSize:14},

color:"white",

left:5,
right:3,

height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};



return settings;

},


exports.createSettingsManager=function(){
return new SemaphoreViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;									