
var FrmSetupViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmSetupViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmSetupViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:4.5,
top:42,
width:133.5,
height:24,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmSetupViewSettingsController.prototype.getLabelSNSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:207,
top:42,

height:24,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmSetupViewSettingsController.prototype.getlabelLettureSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:6,
top:430,
width:67.5,
height:24};


return settings;

},





FrmSetupViewSettingsController.prototype.getedtLettureSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:14},

maxLength:4,
passwordMask:!1,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:424,
left:79.5,
width:58.5,
height:36,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,
keyboardType:Ti.UI.KEYBOARD_TYPE_NUMBER_PAD};


return settings;

},






FrmSetupViewSettingsController.prototype.getlblSedeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:147,
top:84,
width:51,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnTouchScreenCT60Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
right:4.5,
top:78,
width:150,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getlblOperatoreSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:147,
top:127.5,
width:51,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getlblAutistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:147,
top:173,
width:151,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getlblDataOraSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:147,
top:170,
width:Ti.UI.SIZE,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getlblPasswordSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:147,
top:216,
width:Ti.UI.SIZE,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getlblF1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:168,
top:298.5,
width:Ti.UI.SIZE,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getlblF2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:168,
top:330,
width:Ti.UI.SIZE,
height:24,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmSetupViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:207,
top:13.5,
width:Ti.UI.SIZE,
height:24};


return settings;

},






FrmSetupViewSettingsController.prototype.getbtnSiglaSedeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:78,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnOperatoreSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:121.5,
width:130.5,
height:36};


return settings;

},






FrmSetupViewSettingsController.prototype.getbtnAutistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:165,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnDataOraSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:165,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnPasswordSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:208.5,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnSharesSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:252,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnAltriAutistiSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:339,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnSimCardSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:4.5,
top:295.5,
width:130.5,
height:36};


return settings;

},





FrmSetupViewSettingsController.prototype.getchkBoxAttivaLineeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16,
fontWeight:"bold"},

color:"black",
left:3,

top:421.5,
height:27,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!0,
width:273};


return settings;

},





FrmSetupViewSettingsController.prototype.getchkBoxScanAutistiSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:168,

top:361.5,
height:22.5,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!1,
width:180};


return settings;

},






FrmSetupViewSettingsController.prototype.getchkRingScannerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:168,

top:394.5,
height:22.5,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!0,
width:187.5};


return settings;

},





FrmSetupViewSettingsController.prototype.getchkControlloLineaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:168,

top:394.5,
height:22.5,
style:Ti.UI.Android.SWITCH_STYLE_CHECKBOX,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
value:!0,
width:187.5};


return settings;

},





FrmSetupViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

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





FrmSetupViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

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





FrmSetupViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:63,
top:252,
width:234,
height:36};


return settings;

},






FrmSetupViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSetupViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSetupViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmSetupViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmSetupViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmSetupViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;