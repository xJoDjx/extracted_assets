
var FrmPasswordViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmPasswordViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmPasswordViewSettingsController.prototype.getLblCaptionSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",

top:13.5,
width:291,
height:70.5,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},






FrmPasswordViewSettingsController.prototype.getTxtEditSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26,
fontWeight:"bold"},

maxLength:8,
passwordMask:!0,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:90,

width:309,
height:52.5,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,
keyboardType:Ti.UI.KEYBOARD_TYPE_NUMBER_PAD};


return settings;

},






FrmPasswordViewSettingsController.prototype.getLblInfoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"#000082",

top:175.5,
width:291,
height:49.5,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},






FrmPasswordViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmPasswordViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmPasswordViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmPasswordViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;