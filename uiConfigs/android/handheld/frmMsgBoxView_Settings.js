
var FrmMsgBoxViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmMsgBoxViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmMsgBoxViewSettingsController.prototype.getLblMessageSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:5,
right:5,
top:5,
height:312,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmMsgBoxViewSettingsController.prototype.getLblInfoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"#000082",
left:34.5,
top:316.5,
width:291,
height:Ti.UI.SIZE,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},







FrmMsgBoxViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMsgBoxViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMsgBoxViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmMsgBoxViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;