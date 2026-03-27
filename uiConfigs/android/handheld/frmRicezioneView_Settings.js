
var FrmRicezioneViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmRicezioneViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmRicezioneViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",

top:60,
width:Ti.UI.SIZE,
height:48,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:235.5,
top:13.5,
width:120,
height:24};


return settings;

},






FrmRicezioneViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:63,
top:129,
width:234,
height:36};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:63,
top:189,
width:234,
height:36};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:63,
top:252,
width:234,
height:36};


return settings;

},






FrmRicezioneViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRicezioneViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmRicezioneViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;