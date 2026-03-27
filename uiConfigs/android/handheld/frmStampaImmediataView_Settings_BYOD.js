var
FrmStampaImmediataViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmStampaImmediataViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmStampaImmediataViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:12,
top:46.5,

height:40.5,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmStampaImmediataViewSettingsController.prototype.getLblCodiceTerminaleSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:200,
top:46.5,

height:40.5,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},






FrmStampaImmediataViewSettingsController.prototype.getEdtCodiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:28},

maxLength:18,
color:"black",
backgroundColor:"white",
borderColor:"black",
borderWidth:1,
top:220,
left:9,
width:343.5,
height:50,
bubbleParent:!1,
autocorrect:!1,
autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE};


return settings;

},






FrmStampaImmediataViewSettingsController.prototype.getLabel2Settings=function(){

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





FrmStampaImmediataViewSettingsController.prototype.getLblContDescSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
left:12,
top:112,

height:33};


return settings;

},





FrmStampaImmediataViewSettingsController.prototype.getLblContSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:200,
top:106,
width:150,
height:33};


return settings;

},





FrmStampaImmediataViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:9,
top:180,
width:178.5,
height:33};


return settings;
},





FrmStampaImmediataViewSettingsController.prototype.getLabelLettureSettings=function(){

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





FrmStampaImmediataViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmStampaImmediataViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmStampaImmediataViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},





FrmStampaImmediataViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmStampaImmediataViewSettingsController;
};