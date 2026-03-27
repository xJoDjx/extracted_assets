var
FrmModoLetturaGPEXViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmModoLetturaGPEXViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmModoLetturaGPEXViewSettingsController.prototype.getLabel1Settings=function(){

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





FrmModoLetturaGPEXViewSettingsController.prototype.getLabel2Settings=function(){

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






FrmModoLetturaGPEXViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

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





FrmModoLetturaGPEXViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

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






FrmModoLetturaGPEXViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:14},

color:"black",
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
left:30,
top:252,
width:60,
height:60};


return settings;

},






FrmModoLetturaGPEXViewSettingsController.prototype.getLblModalitaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
left:130,
right:5,
top:252,

height:60};


return settings;

},






FrmModoLetturaGPEXViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmModoLetturaGPEXViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmModoLetturaGPEXViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

visible:!0,
title:"1"};


return settings;

},





FrmModoLetturaGPEXViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

visible:!0,
title:"2"};


return settings;

},





FrmModoLetturaGPEXViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmModoLetturaGPEXViewSettingsController;
};