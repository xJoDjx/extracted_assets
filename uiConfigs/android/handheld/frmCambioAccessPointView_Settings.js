
var FrmCambioAPViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmCambioAPViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmCambioAPViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:9,
top:7.5,
width:331.5,
height:48,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:235.5,
top:55.5,
width:120,
height:24};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
left:9,
top:415,
width:232.5,
height:28.5};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
left:48,
top:82.5,
width:264,
height:28.5};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getLblModalitaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:9,
top:440,
width:346.5,
height:36};


return settings;

},






FrmCambioAPViewSettingsController.prototype.getBtnMod1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:123,
left:10,
width:165,
height:60};




return settings;

},






FrmCambioAPViewSettingsController.prototype.getBtnMod2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:123,
right:10,
width:165,
height:60};





return settings;

},





FrmCambioAPViewSettingsController.prototype.getBtnMod3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:195,
left:10,
height:60,
width:165};




return settings;

},





FrmCambioAPViewSettingsController.prototype.getBtnMod4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:195,
right:10,
height:60,
width:165};





return settings;

},





FrmCambioAPViewSettingsController.prototype.getBtnMod5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:267,
left:10,
height:60,
width:165};




return settings;

},





FrmCambioAPViewSettingsController.prototype.getBtnMod6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:267,
right:10,
height:60,
width:165};





return settings;

},






FrmCambioAPViewSettingsController.prototype.getBtnMod7Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:339,
left:10,
height:60,
width:165};




return settings;

},






FrmCambioAPViewSettingsController.prototype.getBtnMod8Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:339,
right:10,
height:60,
width:165};






return settings;

},






FrmCambioAPViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmCambioAPViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmCambioAPViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;