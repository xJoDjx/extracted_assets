var
FrmListaTipoDanniViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},


_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmListaTipoDanniViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmListaTipoDanniViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26,
fontWeight:"bold"},

color:"black",
left:12,
top:100,
left:10,
right:10,

height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmListaTipoDanniViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:245,
top:7.5,
width:96,
height:24};


return settings;

},





FrmListaTipoDanniViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:245,
top:31.5,
width:Ti.UI.SIZE,
height:24};


return settings;

},





FrmListaTipoDanniViewSettingsController.prototype.getLabel4Settings=function(){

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





FrmListaTipoDanniViewSettingsController.prototype.getLabelCodiceSettings=function(){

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





FrmListaTipoDanniViewSettingsController.prototype.getLabelDescrizioneSettings=function(){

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





FrmListaTipoDanniViewSettingsController.prototype.getLabelRecordSettings=function(){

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





FrmListaTipoDanniViewSettingsController.prototype.getLabel5Settings=function(){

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






FrmListaTipoDanniViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmListaTipoDanniViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
title:String.fromCharCode(8593),font:{fontSize:40,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},





FrmListaTipoDanniViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmListaTipoDanniViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
title:String.fromCharCode(8595),font:{fontSize:40,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},


exports.createSettingsManager=function(){
return new FrmListaTipoDanniViewSettingsController;
};