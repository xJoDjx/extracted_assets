var
FrmGestioneGabbieSediViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmGestioneGabbieSediViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmGestioneGabbieSediViewSettingsController.prototype.getLabelSedeSettings=function(){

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





FrmGestioneGabbieSediViewSettingsController.prototype.getlblMessage_LetturaPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
top:30,
left:10,
right:10,
height:90,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblInfoDestinazione_LetturaPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

color:"black",
top:120,
width:Ti.UI.SIZE,
height:35,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getEdtCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

maxLength:18,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:170,
left:9,
width:343.5,
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblGabbie_LetturaPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22},

color:"black",
top:230,
width:Ti.UI.SIZE,
height:40,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getLabel2Settings=function(){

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






FrmGestioneGabbieSediViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28,
fontWeight:"bold"},

color:"black",
borderColor:"black",

backgroundColor:"#C0C0C0",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
top:300,
width:250.5,
height:80};


return settings;

},






FrmGestioneGabbieSediViewSettingsController.prototype.getlblTipoDest_StartPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:44},

color:"black",
top:30,
left:10,
right:10,
height:50,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblSiglaDest_StartPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:80,
fontWeight:"bold"},

color:"black",
top:100,
left:10,
right:10,
height:140,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},






FrmGestioneGabbieSediViewSettingsController.prototype.getlblDescDest_StartPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

color:"black",
top:300,
left:10,
right:10,
height:80,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblFine_StopPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:44,
fontWeight:"bold"},

color:"black",
top:30,
left:10,
right:10,
height:50,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblPartenzaArrivo_StopPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:36},

color:"black",
top:90,
left:10,
right:10,
height:50,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblDescDest_StopPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24},

color:"black",
top:150,
left:10,
right:10,
height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblGabbie_StopPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:80,
fontWeight:"bold"},

color:"black",
top:220,
left:10,
right:10,
height:100,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getlblDescGabbie_StopPanelSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26},

color:"black",
top:325,
left:10,
right:10,
height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},





FrmGestioneGabbieSediViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmGestioneGabbieSediViewSettingsController;
};