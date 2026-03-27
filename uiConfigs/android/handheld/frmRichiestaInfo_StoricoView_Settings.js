var
FrmRichiestaInfo_StoricoViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmRichiestaInfo_StoricoViewSettingsController.prototype.getlblInfoSpedizioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFFFDF",
left:1.5,
right:1.5,
top:0,
height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getlblTitle1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"gray",
borderColor:"black",
top:0,
left:0,
width:245,
height:35,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getlblConsegnaPrevistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFD900",
borderColor:"black",
top:-35,
left:245,
right:0,
height:35,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getLabel2Settings=function(){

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







FrmRichiestaInfo_StoricoViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_StoricoViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmRichiestaInfo_StoricoViewSettingsController;
};