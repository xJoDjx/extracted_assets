var
FrmUtilitaPrgMagViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmUtilitaPrgMagViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmUtilitaPrgMagViewSettingsController.prototype.getlblHeadSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
top:35,
width:Ti.UI.SIZE,
height:35,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getLabel2Settings=function(){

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






FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:70,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:116,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:162,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:208,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:254,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:300,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg7Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
borderWidth:1,
backgroundColor:"#C0C0C0",
top:346,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getbtnPrg8Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
borderWidth:1,
backgroundColor:"#C0C0C0",
top:391,
width:250.5,
height:38};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmUtilitaPrgMagViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmUtilitaPrgMagViewSettingsController;
};