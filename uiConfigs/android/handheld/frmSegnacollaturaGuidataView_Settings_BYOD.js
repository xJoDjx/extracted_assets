var
FrmSegnacollaturaGuidataViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmSegnacollaturaGuidataViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





FrmSegnacollaturaGuidataViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},






FrmSegnacollaturaGuidataViewSettingsController.prototype.getLabel1Settings=function(){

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





FrmSegnacollaturaGuidataViewSettingsController.prototype.getlblHeadSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
top:45,
width:Ti.UI.SIZE,
height:70,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmSegnacollaturaGuidataViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:250,
top:7.5,
width:120,
height:24};


return settings;

},






FrmSegnacollaturaGuidataViewSettingsController.prototype.getEdtCodiceSettings=function(){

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
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},







FrmSegnacollaturaGuidataViewSettingsController.prototype.getOkSettings=function(){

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







FrmSegnacollaturaGuidataViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},






FrmSegnacollaturaGuidataViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmSegnacollaturaGuidataViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},






FrmSegnacollaturaGuidataViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmSegnacollaturaGuidataViewSettingsController;
};									