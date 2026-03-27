
var FrmTrasmissioneViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmTrasmissioneViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmTrasmissioneViewSettingsController.prototype.getLblMessageSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",

top:16.5,
width:300,
height:Ti.UI.SIZE,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmTrasmissioneViewSettingsController.prototype.getLblInfoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"#000082",
left:34.5,
top:316.5,
width:291,
height:49.5,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},







FrmTrasmissioneViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmTrasmissioneViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmTrasmissioneViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmTrasmissioneViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;