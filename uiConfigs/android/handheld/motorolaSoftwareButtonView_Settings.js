var ButtonViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=2;
};





ButtonViewSettingsController.prototype.getButtonViewSize=function(){

var _height;

_height=!0===Ti.App.Properties.getBool("byod_release")?160<_screenHeight-640*_screenWidth/480?160:_screenHeight-640*_screenWidth/480:

_screenHeight-640*_screenWidth/480;


var size={
width:_screenWidth,
height:_height};


return size;

},





ButtonViewSettingsController.prototype.getButtonViewSettings=function(){

var settings={
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/buttonViewBase.png"};


return settings;

},





ButtonViewSettingsController.prototype.getButtonEsc=function(){

var _width;


_width=!0===Ti.App.Properties.getBool("byod_release")?Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(140/_scaleFactor)/360:

140/_scaleFactor;



var settings={
width:_width,
left:0,
focusable:!0,
top:0,
bottom:0,
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/ESC.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/ESC.png"};


return settings;

},





ButtonViewSettingsController.prototype.getButtonOne=function(){var

_width,
_left;
!0===Ti.App.Properties.getBool("byod_release")?(




_width=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(130/_scaleFactor)/360,
_left=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(140/_scaleFactor+7)/360):(

_width=130/_scaleFactor,
_left=140/_scaleFactor+7);


var settings={
title:"TAB",
color:"#BEBEBE",
font:{
fontSize:14,
fontFamily:"Arial",
fontWeight:"bold"},

width:_width,
left:_left,
top:0,
bottom:0,
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button.png"};


return settings;

},





ButtonViewSettingsController.prototype.getButtonTwo=function(){var

_width,
_left;
!0===Ti.App.Properties.getBool("byod_release")?(




_width=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(130/_scaleFactor)/360,
_left=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(140/_scaleFactor+130/_scaleFactor+12)/360):(

_width=130/_scaleFactor,
_left=140/_scaleFactor+130/_scaleFactor+12);



var settings={
title:"SHIFT",
color:"#BEBEBE",
font:{
fontSize:14,
fontFamily:"Arial",
fontWeight:"bold"},

width:_width,
left:_left,
top:0,
bottom:0,
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button.png"};


return settings;

},





ButtonViewSettingsController.prototype.getButtonThree=function(){var

_width,
_left;
!0===Ti.App.Properties.getBool("byod_release")?(




_width=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(130/_scaleFactor)/360,
_left=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(140/_scaleFactor+2*(130/_scaleFactor)+17)/360):(

_width=130/_scaleFactor,
_left=140/_scaleFactor+2*(130/_scaleFactor)+17);


var settings={
title:"BKSP",
color:"#BEBEBE",
font:{
fontSize:14,
fontFamily:"Arial",
fontWeight:"bold"},

width:_width,
left:_left,
top:0,
bottom:0,
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button.png"};


return settings;

},





ButtonViewSettingsController.prototype.getButtonEnt=function(){

var _width;


_width=!0===Ti.App.Properties.getBool("byod_release")?Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor*(140/_scaleFactor)/360:

140/_scaleFactor;


var settings={
width:_width,
right:0,
focusable:!0,
top:0,
bottom:0,
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/ENT.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/ENT.png"};


return settings;

},

exports.createSettingsManager=function(){
return new ButtonViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=2;									