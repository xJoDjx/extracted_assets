var
FrmLetturaSigilloViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmLetturaSigilloViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmLetturaSigilloViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:12,
right:12,
top:46.5,

height:40.5,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},






FrmLetturaSigilloViewSettingsController.prototype.getEdtCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

maxLength:18,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:150,
left:9,
width:343.5,
height:60,
bubbleParent:!1,
autocorrect:!1,
keyboardType:Titanium.UI.KEYBOARD_TYPE_NUMBER_PAD,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},






FrmLetturaSigilloViewSettingsController.prototype.getLabel2Settings=function(){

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





FrmLetturaSigilloViewSettingsController.prototype.getLblContSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:196.5,
top:109.5,
width:150,
height:33};


return settings;

},





FrmLetturaSigilloViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:9,
top:109.5,
width:178.5,
height:33};


return settings;

},





FrmLetturaSigilloViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmLetturaSigilloViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturaSigilloViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturaSigilloViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmLetturaSigilloViewSettingsController;
};