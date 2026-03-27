
var FrmShareViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmShareViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





FrmShareViewSettingsController.prototype.getlblHeadSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
left:1.5,
top:35,
width:324,
height:48,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmShareViewSettingsController.prototype.getchkBoxEmergencyServerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:207,
top:76.5,
height:24,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!1,
width:147};


return settings;

},





FrmShareViewSettingsController.prototype.getchkBoxEmergenzaSocketPortSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:207,
top:165,
height:24,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!1,
width:147};


return settings;

},





FrmShareViewSettingsController.prototype.getchkBoxAccessoConSIMSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:7.5,
top:352.5,
height:36,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!1,
width:345};


return settings;

},





FrmShareViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:3,
top:73.5,
width:195,
height:27,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmShareViewSettingsController.prototype.getEdtServerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

maxLength:80,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
left:3,

top:105,
width:262.5,
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,
keyboardType:Ti.UI.KEYBOARD_TYPE_NUMBER_PAD};


return settings;

},






FrmShareViewSettingsController.prototype.getEdtPortSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

maxLength:80,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
left:3,

top:196.5,
width:262.5,
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,
keyboardType:Ti.UI.KEYBOARD_TYPE_NUMBER_PAD};


return settings;

},





FrmShareViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:3,
top:165,
width:163.5,
height:27};


return settings;

},





FrmShareViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20,
fontWeight:"bold"},

color:"black",
left:4.5,
top:255,
width:232.5,
height:27};


return settings;

},





FrmShareViewSettingsController.prototype.getbtnEntSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:24,
top:412.5,
width:150,
height:36};


return settings;

},





FrmShareViewSettingsController.prototype.getbtnEscSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:190.5,
top:412.5,
width:150,
height:36};


return settings;

},





FrmShareViewSettingsController.prototype.getbtnTestSettings=function(){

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
left:274.5,
top:105,
width:78,
height:50};


return settings;

},





FrmShareViewSettingsController.prototype.getbtnTestPortSettings=function(){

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
left:274.5,
top:196.5,
width:78,
height:50};


return settings;

},





FrmShareViewSettingsController.prototype.getbtnPrg1Settings=function(){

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





FrmShareViewSettingsController.prototype.getbtnPrg2Settings=function(){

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





FrmShareViewSettingsController.prototype.getbtnPrg3Settings=function(){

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






FrmShareViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmShareViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmShareViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmShareViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmShareViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmShareViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;