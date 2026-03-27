
var FrmMsgBoxBlockViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmMsgBoxBlockViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmMsgBoxBlockViewSettingsController.prototype.getLblMessageSettings=function(){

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





FrmMsgBoxBlockViewSettingsController.prototype.getLblInfoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
left:10,
right:10,
top:316.5,

height:Ti.UI.SIZE,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmMsgBoxBlockViewSettingsController.prototype.getEdtCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

maxLength:12,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
left:10,
right:10,
top:150,

height:100,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},






FrmMsgBoxBlockViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMsgBoxBlockViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMsgBoxBlockViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},







FrmMsgBoxBlockViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},






FrmMsgBoxBlockViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},



exports.createSettingsManager=function(){
return new FrmMsgBoxBlockViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;