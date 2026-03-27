var
FrmIdAutistaxIdColloViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmIdAutistaxIdColloViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmIdAutistaxIdColloViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26,
fontWeight:"bold"},

color:"black",
left:0,
top:18,
width:343.5,
height:46.5,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},






FrmIdAutistaxIdColloViewSettingsController.prototype.getTxtAutistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:64,
fontWeight:"bold"},

maxLength:4,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:84,
left:4.5,
width:163.5,
height:102,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,
keyboardType:Ti.UI.KEYBOARD_TYPE_NUMBER_PAD};


return settings;

},







FrmIdAutistaxIdColloViewSettingsController.prototype.getOkSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:64,
fontWeight:"bold"},

bubbleParent:!1,
color:"black",
borderColor:"black",
borderWidth:1,
backgroundColor:"#C0C0C0",
left:177,
top:84,
width:144,
height:103.5};


return settings;

},







FrmIdAutistaxIdColloViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},






FrmIdAutistaxIdColloViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmIdAutistaxIdColloViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmIdAutistaxIdColloViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},





FrmIdAutistaxIdColloViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmIdAutistaxIdColloViewSettingsController;
};