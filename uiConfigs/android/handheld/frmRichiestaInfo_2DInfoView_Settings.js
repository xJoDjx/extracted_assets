var



FrmRichiestaInfo_2DInfoViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;






FrmRichiestaInfo_2DInfoViewSettingsController.prototype.getlblInfoSpedizioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFFFDF",
left:1.5,
right:1.5,
top:0,
height:40,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},






FrmRichiestaInfo_2DInfoViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmRichiestaInfo_2DInfoViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_2DInfoViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_2DInfoViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_2DInfo.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_2DInfo.png"};


return settings;

},





FrmRichiestaInfo_2DInfoViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmRichiestaInfo_2DInfoViewSettingsController;
};