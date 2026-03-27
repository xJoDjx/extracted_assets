
var FrmDistintaViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmDistintaViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmDistintaViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:25.5,
top:60,
width:310.5,
height:48,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmDistintaViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",

top:24,
width:Ti.UI.SIZE,
height:24};


return settings;

},






FrmDistintaViewSettingsController.prototype.getLabelTagSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:6,
top:6,
width:Ti.UI.SIZE,
height:24};


return settings;

},





FrmDistintaViewSettingsController.prototype.getlblFrameDistintaTextSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:3,
top:3,
width:Ti.UI.SIZE,
height:24};


return settings;

},





FrmDistintaViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16,
fontWeight:"bold"},

color:"black",
left:15,
top:1,
width:153,
height:24};


return settings;

},





FrmDistintaViewSettingsController.prototype.getlblRecordSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16,
fontWeight:"bold"},

visible:!1,
color:"black",
left:192,
top:1,
width:144,
height:24};


return settings;

},






FrmDistintaViewSettingsController.prototype.getlblContSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:189,
top:39,
width:148.5,
height:24};


return settings;

},





FrmDistintaViewSettingsController.prototype.getlblTipoDistintaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",

top:87,
width:Ti.UI.SIZE,
height:40.5};


return settings;

},





FrmDistintaViewSettingsController.prototype.gettxtCodiceDistintaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26},

maxLength:18,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
left:1.5,
right:1.5,
top:132,

height:48,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},






FrmDistintaViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:10,
right:10,
top:57,

height:48};


return settings;

},





FrmDistintaViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:10,
right:10,
top:108,

height:48};


return settings;

},





FrmDistintaViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
left:10,
right:10,
top:160.5,

height:48};


return settings;

},





FrmDistintaViewSettingsController.prototype.getFrameDistintaSettings=function(){

var settings={
backgroundColor:"#0C8DFF",
left:8,
right:8,
top:90,

height:229.5};


return settings;

},





FrmDistintaViewSettingsController.prototype.getFrameCodiceDistintaSettings=function(){

var settings={
backgroundColor:"#0C8DFF",
left:8,
right:8,
top:90,

height:185};


return settings;

},






FrmDistintaViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmDistintaViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmDistintaViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

visible:!0,
title:"1"};


return settings;

},





FrmDistintaViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

visible:!0,
title:"2"};


return settings;

},





FrmDistintaViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

visible:!0,
title:"3"};


return settings;

},


exports.createSettingsManager=function(){
return new FrmDistintaViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;