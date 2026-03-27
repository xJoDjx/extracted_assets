var
FrmPesoScondizionatoViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},


_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmPesoScondizionatoViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





FrmPesoScondizionatoViewSettingsController.prototype.getlblTitleSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

color:"black",
left:12,
top:60,
left:10,
right:10,

height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getlblMessageSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26},

color:"black",
left:12,
top:90,
left:10,
right:10,

height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getlblMessage2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26},

color:"black",
left:12,
top:160,
left:10,
right:10,

height:200,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26,
fontWeight:"bold"},

color:"black",
left:12,
top:90,
left:10,
right:10,

height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getlblLunghezzaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:12,
top:170,
left:10,
right:10,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getTxtPesoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

maxLength:5,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:200,


width:166.5,
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,
keyboardType:Ti.UI.KEYBOARD_DECIMAL_PAD};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getlblInfoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
left:12,
top:260,
left:20,
right:20,
height:100,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getbtnLetturaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
backgroundColor:"#C0C0C0",

bottom:80,
width:280,
height:39};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:245,
top:7.5,
width:96,
height:24};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:245,
top:31.5,
width:Ti.UI.SIZE,
height:24};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:9,
top:285,
width:96,
height:45,
text:"<",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabelCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:12,
top:154.5,
width:240,
height:36};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabelDescrizioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
left:12,
top:211.5,
width:348,
height:81,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabelRecordSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:108,
top:285,
width:144,
height:45,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getLabel5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:34,
fontWeight:"bold"},

color:"black",
left:252,
top:285,
width:96,
height:45,
text:">",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},






FrmPesoScondizionatoViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmPesoScondizionatoViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmPesoScondizionatoViewSettingsController;
};