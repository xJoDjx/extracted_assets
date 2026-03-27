
var FrmLineeViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmLineeViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmLineeViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:12,
top:46.5,
width:145.5,
height:40.5,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabel2Settings=function(){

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





FrmLineeViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:268.5,
top:31.5,
width:90,
height:24};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:12,
top:285,
width:96,
height:45,
text:"<",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},






FrmLineeViewSettingsController.prototype.getLblArrivoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:258,
top:214.5,
width:84,
height:48};


return settings;

},





FrmLineeViewSettingsController.prototype.getLblPartenzaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:259.5,
top:162,
width:84,
height:42};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabel6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

color:"black",
left:144,
top:165,
width:120,
height:36};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabel17Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

color:"black",
left:144,
top:217.5,
width:96,
height:36};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabelDescrizioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
left:12,
top:202.5,
width:336,
height:82.5,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabelRecordSettings=function(){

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





FrmLineeViewSettingsController.prototype.getLabel5Settings=function(){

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





FrmLineeViewSettingsController.prototype.getLabelCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:12,
top:162,
width:132,
height:36};


return settings;

},





FrmLineeViewSettingsController.prototype.getLabelTipoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:12,
top:214.5,
width:108,
height:43.5};


return settings;

},






FrmLineeViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLineeViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
title:"<",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},





FrmLineeViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
title:"",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},





FrmLineeViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
title:">",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},


exports.createSettingsManager=function(){
return new FrmLineeViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;									