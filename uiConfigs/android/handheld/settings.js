


var SettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor;

};

SettingsController.prototype.HomepageWhiteContainerHeight=function(){

if(480==_screenHeight)
return"80%";return(
568>=_screenHeight?
384:
667>=_screenHeight?
400:
736>=_screenHeight?
450:
736<_screenHeight?
450:void 0);


},

SettingsController.prototype.fontSizeConverter=function(fontSize){var _Mathfloor=




Math.floor;return 568>_screenHeight?fontSize:_Mathfloor(_screenHeight*(fontSize/568));


};

function get_screenHeight(){

return SettingsController.prototype.getScreenHeight();


}

function in_fontSizeConverter(fontSize){var _Mathfloor2=




Math.floor;return 568>get_screenHeight()?fontSize:_Mathfloor2(get_screenHeight()*(fontSize/568));


};

SettingsController.prototype.heightConverter=function(height){var _Mathfloor3=






Math.floor;return 568>_screenHeight?height:_Mathfloor3(_screenHeight*(height/568));


};

function in_heightConverter(height){var _Mathfloor4=




Math.floor;return 568>_screenHeight?height:_Mathfloor4(_screenHeight*(height/568));


};

SettingsController.prototype.widthConverter=function(width){var _Mathfloor5=




Math.floor;return 320>=_screenWidth?width:_Mathfloor5(_screenWidth*(width/320));


};

function in_widthConverter(width){var _Mathfloor6=




Math.floor;return 320>=_screenWidth?width:_Mathfloor6(_screenWidth*(width/320));


};

SettingsController.prototype.refreshSettings=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor;


},

SettingsController.prototype.getDisableColor=function(){

var jsonSettings={
backgroundColor:"#E7E8ED"};


return jsonSettings;
},

SettingsController.prototype.getSelectorConfig=function(){

var jsonSettings={
activeBackgroundColor:"#FBC000",
notActiveBackgroundColor:"#E7E8ED",
description:{
activeColor:"#172154",
notActiveColor:"#737597",
font:{
fontSize:this.fontSizeConverter(9),
fontFamily:"TheSans_B7_Bold"}}};




return jsonSettings;
},

SettingsController.prototype.getButtonActiveShowDepotConfig=function(){

var jsonSettings={
backgroundColor:"#B6BAD3",
goColor:"#172154",
title:{
color:"#585E90",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"TheSans_B7_Bold"}}};




return jsonSettings;
},

SettingsController.prototype.getButtonActiveConfig=function(){

var jsonSettings={
backgroundColor:"#FBC000",
title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"TheSans_B7_Bold"}}};




return jsonSettings;
},

SettingsController.prototype.getButtonNonActiveConfig=function(){

var jsonSettings={
backgroundColor:"#747B98",
title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"TheSans_B7_Bold"}}};




return jsonSettings;
},

SettingsController.prototype.getButtonActiveBluConfig=function(){

var jsonSettings={
backgroundColor:"#172154",
title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"Arial"}}};




return jsonSettings;
},

SettingsController.prototype.getThumbnailSettings=function(){var

jsonSettings={
width:70,
height:70,
quality:.8},


jsonSettingsRetina={
width:140,
height:140,
quality:.8};


return"high"===Ti.Platform.displayCaps.density?jsonSettingsRetina:jsonSettings;
},

SettingsController.prototype.getLogoConfig=function(){

var jsonSettings={
appLogo:{
image:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/logoheader@2x.png"},

logoContainer:{
bottom:"15dp",
backgroundColor:"transparent",
height:"22dp",
width:"81dp",
right:"10dp"}};



return jsonSettings;
},

SettingsController.prototype.getMenuButtonConfig=function(){

var jsonSettings={
menuButton:{
image:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/menubutton@2x.png",
height:"17dp",
width:"23dp",
left:"10dp",
bottom:"15dp"}};



return jsonSettings;
},

SettingsController.prototype.getLogoMenuConfig=function(){

var jsonSettings={
appLogo:{
image:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/logoheader@2x.png"},

logoContainer:{
bottom:"20dp",
height:"22dp",
width:"81dp"}};



return jsonSettings;
},

SettingsController.prototype.getHomePageConfig=function(){

var jsonSettings={
backgroundColor:"#172154",
backgroundImage:"",
topBar:{
backgroundColor:"#172154"},

title:{
color:"#FFFFFF",
font:{
fontSize:"14dp",
fontFamily:"Arial"}}};




switch(_screenHeight){
case 568:
jsonSettings.backgroundImage=Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/sfondo-Default-568h@2x.png";
break;
case 667:
jsonSettings.backgroundImage=Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/sfondo-Default-667h@2x.png";
break;
case 480:
jsonSettings.backgroundImage=Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/sfondo-Default.png";
break;
default:
jsonSettings.backgroundImage=Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/sfondo-Default.png";}



return jsonSettings;
},

SettingsController.prototype.getMenuPageConfig=function(){

var jsonSettings={
backgroundColor:"#212C64",
topBar:{
backgroundColor:"#222D65"},

menuRow:{
backgroundColor:"#212C64",
lineColor:"#4A5280",
titleColor:"#FFFFFF",
titleColorLow:"#C4C6C9",
titleFont:{
fontFamily:"Arial",
fontSize:14},

titleFontLow:{
fontFamily:"Arial",
fontSize:14}}};





return jsonSettings;
},

SettingsController.prototype.getScreenPageConfig=function(){

var jsonSettings={
backgroundColor:"#172154",
topBar:{
backgroundColor:"#172154"},

backImage:{
image:"/uiConfigs/common/back.png"},

title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(12),
fontFamily:"TheSans_B6_SemiBold"}}};




return jsonSettings;
},

SettingsController.prototype.getScreenWidth=function(){
return _screenWidth;
},

SettingsController.prototype.getScreenHeight=function(){
return _screenHeight;
},

exports.createSettingsManager=function(){
return new SettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor;