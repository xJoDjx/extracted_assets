
var FrmMainViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmMainViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmMainViewSettingsController.prototype.getLabelSedeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:1.5,
top:30,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmMainViewSettingsController.prototype.getLabelLicenzaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:14,
fontWeight:"bold"},

color:"black",
top:50,
height:20};


return settings;

},





FrmMainViewSettingsController.prototype.getLabelProgrammaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
top:70,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmMainViewSettingsController.prototype.getLabelDataOraSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"white",
backgroundColor:"#000084",

top:97.5,
width:231,
height:24,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},






FrmMainViewSettingsController.prototype.getbtnLetturaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:127.5,
width:234,
height:39};


return settings;

},





FrmMainViewSettingsController.prototype.getbtnTrasmissioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:174,
width:234,
height:39};


return settings;

},





FrmMainViewSettingsController.prototype.getbtnRicezioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:220.5,
width:234,
height:39};


return settings;

},





FrmMainViewSettingsController.prototype.getbtnUtilitaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:267,
width:234,
height:39};


return settings;

},





FrmMainViewSettingsController.prototype.getbtnCambioPrgSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",

top:313.5,
width:234,
height:39};


return settings;

},






FrmMainViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMainViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMainViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMainViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmMainViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmMainViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;