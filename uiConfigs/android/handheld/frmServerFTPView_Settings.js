
var FrmServerFTPViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmServerFTPViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





FrmServerFTPViewSettingsController.prototype.getlblHeadSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:1.5,
top:48,
width:324,
height:48,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:13.5,
top:124.5,
width:271.5,
height:36,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getEdtServerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

maxLength:80,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
left:1.5,
right:1.5,
top:163.5,

height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};



return settings;

},






FrmServerFTPViewSettingsController.prototype.getLabel2Settings=function(){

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






FrmServerFTPViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:103.5,
top:234,
width:156,
height:48};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:103.5,
top:300,
width:156,
height:48};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:103.5,
top:363,
width:156,
height:48};


return settings;

},






FrmServerFTPViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmServerFTPViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmServerFTPViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;