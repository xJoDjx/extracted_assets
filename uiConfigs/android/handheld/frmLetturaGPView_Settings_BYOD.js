
var FrmLetturaGPViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmLetturaGPViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmLetturaGPViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:12,

top:46.5,
width:280,
height:60,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:12,

top:228,
width:200,
height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLblExSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:245,

top:228,

height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLabel5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:12,

top:270,
width:240,
height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLblGPSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:245,

top:270,

height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLabel6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:12,

top:312,
width:200,
height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLblNumLettureSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:200,

top:312,

height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},






FrmLetturaGPViewSettingsController.prototype.getEdtCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

color:"black",
maxLength:18,
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:150,
left:9,
width:343.5,
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},






FrmLetturaGPViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:249,
top:7.5,
width:106.5,
height:24};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLblContSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:196.5,
top:109.5,
width:150,
height:33};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:9,
top:109.5,
width:178.5,
height:33};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},





FrmLetturaGPViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmLetturaGPViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;