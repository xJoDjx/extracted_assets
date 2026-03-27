var
FrmFotoMancataRegistrazioneViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},


_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmFotoMancataRegistrazioneViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmFotoMancataRegistrazioneViewSettingsController.prototype.getLblMessageSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26,
fontWeight:"bold"},

color:"black",
backgroundColor:"#84CDFC",
top:0,
left:0,
right:0,
height:40,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmFotoMancataRegistrazioneViewSettingsController.prototype.getLblMessage1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
backgroundColor:"#84CDFC",
top:40,
left:0,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmFotoMancataRegistrazioneViewSettingsController.prototype.getTabMessageSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
backgroundColor:"#FFE7B5",
bottom:0,
left:0,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmFotoMancataRegistrazioneViewSettingsController.prototype.getEscMessageSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
backgroundColor:"#FFE7B5",
bottom:0,
right:5,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;
},







FrmFotoMancataRegistrazioneViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmFotoMancataRegistrazioneViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmFotoMancataRegistrazioneViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmFotoMancataRegistrazioneViewSettingsController;
};