var
FrmRichiestaInfoViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmRichiestaInfoViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmRichiestaInfoViewSettingsController.prototype.getLabelSedeSettings=function(){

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





FrmRichiestaInfoViewSettingsController.prototype.getlblHeadSettings=function(){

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





FrmRichiestaInfoViewSettingsController.prototype.getLabel2Settings=function(){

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






FrmRichiestaInfoViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:17},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:84,
width:250.5,
height:42};


return settings;

},





FrmRichiestaInfoViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:17},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:135,
width:250.5,
height:42};


return settings;

},





FrmRichiestaInfoViewSettingsController.prototype.getbtnPrg3Settings=function(){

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





FrmRichiestaInfoViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmRichiestaInfoViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfoViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfoViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfoViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmRichiestaInfoViewSettingsController;
};