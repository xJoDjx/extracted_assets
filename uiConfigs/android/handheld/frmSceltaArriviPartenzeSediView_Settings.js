var
FrmSceltaArriviPartenzeSediViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getLabelSedeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:1.5,
top:32,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getlblHeadSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
top:45,
width:Ti.UI.SIZE,
height:35,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getLabel2Settings=function(){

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






FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

color:"black",
borderColor:"black",
backgroundColor:"#C3D69B",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
top:84,
width:250.5,
height:140};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

color:"black",
borderColor:"black",
backgroundColor:"#95B3D7",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
top:240,
width:250.5,
height:140};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:17},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:186,
width:250.5,
height:42};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSceltaArriviPartenzeSediViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmSceltaArriviPartenzeSediViewSettingsController;
};