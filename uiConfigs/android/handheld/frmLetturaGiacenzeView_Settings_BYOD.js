var
FrmLetturaGiacenzeViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmLetturaGiacenzeViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmLetturaGiacenzeViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:12,
right:12,
top:46.5,

height:40.5,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},






FrmLetturaGiacenzeViewSettingsController.prototype.getEdtCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

maxLength:18,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:150,
left:9,
width:343.5,
height:60,
bubbleParent:!1,
autocorrect:!1,
keyboardType:Titanium.UI.KEYBOARD_TYPE_NUMBER_PAD,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},





FrmLetturaGiacenzeViewSettingsController.prototype.getButtonFinishedSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
backgroundColor:"#48A3E3",
bottom:100,
width:200,
height:60};


return settings;

},





FrmLetturaGiacenzeViewSettingsController.prototype.getLabelSocketSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"red",
left:9,
right:9,
bottom:50,
visible:!0};


return settings;

},






FrmLetturaGiacenzeViewSettingsController.prototype.getLabel2Settings=function(){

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





FrmLetturaGiacenzeViewSettingsController.prototype.getLblContSettings=function(){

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





FrmLetturaGiacenzeViewSettingsController.prototype.getLabel3Settings=function(){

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





FrmLetturaGiacenzeViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmLetturaGiacenzeViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturaGiacenzeViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},





FrmLetturaGiacenzeViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmLetturaGiacenzeViewSettingsController;
};