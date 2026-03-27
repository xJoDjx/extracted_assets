
var BaseDataViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

};





BaseDataViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},





BaseDataViewSettingsController.prototype.getBaseDataViewSize=function(){

var _height=0;

_height=!0===Ti.App.Properties.getBool("byod_release")?160<_screenHeight-640*_screenWidth/480?_screenHeight-160:640*_screenWidth/480:

640*_screenWidth/480;


var size={
width:_screenWidth,
height:_height};


return size;

},





BaseDataViewSettingsController.prototype.getBaseDataViewSettings=function(){

var settings={
backgroundColor:"#FFE7B5"};


return settings;

},






BaseDataViewSettingsController.prototype.getBaseDataViewBackgroundColors=function(){

var settings={
backgroundColorGreen:"#62CFAD",
backgroundColorGray:"#D6D3D6",
backgroundColorMocaccin:"#FFE7B5",
backgroundColorDarkBlue:"#000084",
backgroundColorDarkLightBlue:"#295DCE",
backgroundColorLightBlue:"#CECFEF"};


return settings;

},


exports.createSettingsManager=function(){
return new BaseDataViewSettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;