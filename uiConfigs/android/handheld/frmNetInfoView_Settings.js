
var FrmNetInfoSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmNetInfoSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmNetInfoSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:46.5,
top:66,
width:268.5,
height:36,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel2Settings=function(){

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





FrmNetInfoSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
left:9,
top:390,
width:232.5,
height:28.5};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:156,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel9Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:190.5,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel7Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:225,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel11Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:264,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel13Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:300,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:336,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel99Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:372,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel10Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:444,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getLabel12Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:408,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},






FrmNetInfoSettingsController.prototype.getLabel5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:7.5,
top:120,
width:142.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblIndirizzoIPSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:120,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblSubnetMaskSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:156,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblMacAddressSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:190.5,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblGatewaySettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:225,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblDhcpServerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:264,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblLeaseObtainedSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:300,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblLeaseExpiresSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:336,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblLeaseDurationSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:372,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblPrimaryWinsServerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:408,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getlblSecondaryWinsServerSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"red",
left:159,
top:444,
width:196.5,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT};


return settings;

},





FrmNetInfoSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmNetInfoSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmNetInfoSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmNetInfoSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmNetInfoSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;