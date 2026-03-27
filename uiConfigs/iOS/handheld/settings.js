




var SettingsController=function(){



};

SettingsController.prototype.HomepageWhiteContainerHeight=function(){

if(480==Ti.Platform.displayCaps.platformHeight)
return"80%";return(
568==Ti.Platform.displayCaps.platformHeight?
384:
667==Ti.Platform.displayCaps.platformHeight?
400:
736==Ti.Platform.displayCaps.platformHeight?
450:
736<Ti.Platform.displayCaps.platformHeight?
450:void 0);


},

SettingsController.prototype.fontSizeConverter=function(fontSize){return(

568>Ti.Platform.displayCaps.platformHeight?
fontSize:

Ti.Platform.displayCaps.platformHeight*(fontSize/568));


};

function in_fontSizeConverter(fontSize){return(

568>Ti.Platform.displayCaps.platformHeight?
fontSize:

Ti.Platform.displayCaps.platformHeight*(fontSize/568));


};

SettingsController.prototype.heightConverter=function(height){return(

568>Ti.Platform.displayCaps.platformHeight?
height:

Ti.Platform.displayCaps.platformHeight*(height/568));


};

function in_heightConverter(height){return(

568>Ti.Platform.displayCaps.platformHeight?
height:

Ti.Platform.displayCaps.platformHeight*(height/568));


};

SettingsController.prototype.widthConverter=function(width){return(

320>Ti.Platform.displayCaps.platformWidth?
width:

Ti.Platform.displayCaps.platformWidth*(width/320));


};

function in_widthConverter(width){return(

320>Ti.Platform.displayCaps.platformWidth?
width:

Ti.Platform.displayCaps.platformWidth*(width/320));


};

SettingsController.prototype.refreshSettings=function(){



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
fontFamily:"TheSans-B6SemiBold"}}};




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
fontFamily:"TheSans-B7Bold"}}};




return jsonSettings;
},


SettingsController.prototype.getButtonActiveConfig=function(){

var jsonSettings={
backgroundColor:"#FBC000",
title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"TheSans-B7Bold"}}};




return jsonSettings;
},

SettingsController.prototype.getButtonNonActiveConfig=function(){

var jsonSettings={
backgroundColor:"#747B98",
title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"TheSans-B7Bold"}}};




return jsonSettings;
},

SettingsController.prototype.getButtonActiveBluConfig=function(){

var jsonSettings={
backgroundColor:"#172154",
title:{
color:"#FFFFFF",
font:{
fontSize:this.fontSizeConverter(16),
fontFamily:"TheSans-B7Bold"}}};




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
image:Titanium.Filesystem.resourcesDirectory+"/uiConfigs/common/logoheader.png"},

logoContainer:{
bottom:"15dp",
height:"22dp",
width:"81dp",
right:"10dp"}};



return jsonSettings;
},

SettingsController.prototype.getMenuButtonConfig=function(){

var jsonSettings={
menuButton:{
image:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/menubutton.png",
height:"17dp",
width:"23dp",
left:"10dp",
bottom:"15dp"}};



return jsonSettings;
},


SettingsController.prototype.getLogoMenuConfig=function(){

var jsonSettings={
appLogo:{
image:Titanium.Filesystem.resourcesDirectory+"/uiConfigs/common/logoheader.png"},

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
fontSize:this.fontSizeConverter(14),
fontFamily:"TheSans-B7Bold"}}};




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
fontFamily:"TheSans-B7Bold",
fontSize:this.fontSizeConverter(14)},

titleFontLow:{
fontFamily:"TheSans-B7Bold",
fontSize:this.fontSizeConverter(14)}}};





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
fontFamily:"TheSans-B6SemiBold"}}};




return jsonSettings;
},


SettingsController.prototype.getDeliveryResultListTilesConfig=function(){

var jsonSettings={
table:deliveryResultlist_tableOptions,
row:deliveryResultlist_rowOptions,
views:{
deliveryResult:deliveryResultlist_deliveryResult}};



return jsonSettings;
},


SettingsController.prototype.getDeliveryResultDetailConfig=function(){

var jsonSettings={
deliveryResultHeaderBB:deliveryResultHeader};


return jsonSettings;
},

SettingsController.prototype.getScreenWidth=function(){
return _screenWidth;
},

exports.createSettingsManager=function(){
return new SettingsController;
};var

_screenWidth=Ti.Platform.displayCaps.platformWidth,
_screenHeight=Ti.Platform.displayCaps.platformHeight,
_multiplierRetina="high"===Ti.Platform.displayCaps.density?2:1;



var deliveryResultHeader={
viewHeader:{
top:"0dp",
backgroundColor:"white",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
layout:"vertical"},

titleTextOptions:{
left:"0dp",
right:"0dp",
top:"0dp",
height:Ti.UI.SIZE,

font:{
fontSize:20,
fontFamily:"TheSans-B7Bold"},

minimumFontSize:14,
textAlign:"left",
color:"#617891",
backgroundColor:"white"},

subtitleTextOptions:{
left:"0dp",
right:"0dp",
top:"0dp",
height:Ti.UI.SIZE,
font:{
fontSize:14,
fontFamily:"TheSans-B7Bold"},

minimumFontSize:8,
textAlign:"left",
color:"#C4C0B4",
backgroundColor:"white"},

viewSubscribeOptions:{
right:"0dp",
left:"0dp",
top:"5dp",
height:"50dp",
layout:"horizontal",
backgroundColor:"#1B314C"},

viewPromotionCodeOptions:{
right:"0dp",
left:"0dp",
top:"5dp",
height:"50dp",

backgroundColor:"#E9E5D9"}};var








deliveryResultlist_tableOptions={
backgroundColor:"white",
separatorColor:"transparent",
allowsSelection:!0},


deliveryResultlist_rowOptions={
bubbleParent:!0,
height:Ti.UI.SIZE,
backgroundColor:"white",
selectedBackgroundColor:"white",
selectionStyle:Ti.UI.iOS.TableViewCellSelectionStyle.NONE},


deliveryResultlist_deliveryResult={
rowOptionsPortrait:{
bubbleParent:!0,
height:Ti.UI.SIZE,
width:Ti.UI.FILL,
backgroundColor:"white",
selectedBackgroundColor:"#101e2c",
selectionStyle:Ti.UI.iOS.TableViewCellSelectionStyle.NONE},

baseviewOptions:{
bubbleParent:!0,
height:in_heightConverter(90),
width:_screenWidth,
top:0,
backgroundColor:"#101e2c"},

viewOptions:{


bubbleParent:!0,
height:in_heightConverter(91),
width:_screenWidth,
backgroundColor:"white"},

headerViewOptions:{
left:"0dp",
top:"0dp",
bubbleParent:!0,
height:in_heightConverter(90),
width:_screenWidth,
backgroundColor:"white"},

detailViewOptions:{

top:"0dp",
bubbleParent:!0,
height:Ti.UI.SIZE,
width:_screenWidth,
backgroundColor:"#172154"},

deliveryTypeOptions:{
left:in_widthConverter(3),
height:in_heightConverter(20),
width:"200%",
zIndex:1e3,
ellipsize:!0,
font:{
fontSize:in_fontSizeConverter(15),
fontFamily:"TheSans-B6SemiBold"},

minimumFontSize:15,
textAlign:"left",
color:"#56597A",
backgroundColor:"white"},

deliveryNumberOptions:{
left:in_widthConverter(3),
top:"0dp",
height:in_heightConverter(30),
ellipsize:!0,
font:{
fontSize:in_fontSizeConverter(23),
fontFamily:"TheSans-B7Bold"},

minimumFontSize:14,
textAlign:"left",
color:"#172154",
backgroundColor:"white"},

deliveryStatusOptions:{
left:"0dp",
top:"0dp",
ellipsize:!0,
height:in_heightConverter(20),
font:{
fontSize:in_fontSizeConverter(15),
fontFamily:"TheSans-B6SemiBold"},

minimumFontSize:14,
textAlign:"left",
color:"#56597A",
backgroundColor:"transparent"},

progressBarOptions:{
left:"0dp",
right:"0dp",
top:"0dp",
height:Ti.UI.SIZE,

font:{
fontSize:in_fontSizeConverter(20),
fontFamily:"TheSans-B7Bold"},

minimumFontSize:14,
textAlign:"left",
color:"#617891",
backgroundColor:"transparent"}};