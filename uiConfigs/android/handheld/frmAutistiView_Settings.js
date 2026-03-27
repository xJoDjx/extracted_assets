
var FrmAutistiViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmAutistiViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmAutistiViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:12,
top:46.5,
width:123,
height:48,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:259.5,
top:7.5,
width:96,
height:24};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:279,
top:31.5,
width:76.5,
height:24};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:9,
top:285,
width:96,
height:45,
text:"<",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabelCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:12,
top:154.5,
width:240,
height:36};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabelDescrizioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
left:12,
top:211.5,
width:348,
height:81,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabelRecordSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:108,
top:285,
width:144,
height:45,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmAutistiViewSettingsController.prototype.getLabel5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:252,
top:285,
width:96,
height:45,
text:">",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},






FrmAutistiViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmAutistiViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
title:"<",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},





FrmAutistiViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
title:"9",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},





FrmAutistiViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
title:">",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},


exports.createSettingsManager=function(){
return new FrmAutistiViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;