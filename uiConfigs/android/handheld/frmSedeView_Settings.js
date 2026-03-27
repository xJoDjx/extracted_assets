
var FrmSedeViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





FrmSedeViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmSedeViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:26,
fontWeight:"bold"},

color:"black",
left:0,
top:18,
width:343.5,
height:46.5,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER};


return settings;

},






FrmSedeViewSettingsController.prototype.getTxtSedeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:64,
fontWeight:"bold"},

maxLength:2,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:84,
left:4.5,
width:132,
height:102,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},







FrmSedeViewSettingsController.prototype.getOkSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:64,
fontWeight:"bold"},

bubbleParent:!1,
color:"black",
borderColor:"black",
borderWidth:1,
backgroundColor:"#C0C0C0",
left:177,
top:84,
width:144,
height:103.5};


return settings;

},







FrmSedeViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!1};


return settings;

},






FrmSedeViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmSedeViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSedeViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmSedeViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmSedeViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;