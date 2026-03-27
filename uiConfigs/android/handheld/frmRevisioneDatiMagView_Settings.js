var
FrmRevisioneDatiMagViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmRevisioneDatiMagViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmRevisioneDatiMagViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"},

color:"black",
left:12,
right:12,
top:46.5,

height:48,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getLabel2Settings=function(){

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





FrmRevisioneDatiMagViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16,
fontWeight:"bold"},

color:"black",
left:228,
top:102,
width:Ti.UI.SIZE,
height:24};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getLblTipoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:297,
top:102,
width:Ti.UI.SIZE,
height:24};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getLabel4Settings=function(){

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





FrmRevisioneDatiMagViewSettingsController.prototype.getLabelCodiceSettings=function(){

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





FrmRevisioneDatiMagViewSettingsController.prototype.getLabel6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
left:12,
top:200,
width:348,
height:50,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getlblCodAutSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:110,
top:196,
width:348,
height:50,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getLabel8Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
left:12,
top:240,
width:348,
height:50,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getlblStartLinSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
left:110,
top:236,
width:348,
height:50,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getLabelRecordSettings=function(){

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





FrmRevisioneDatiMagViewSettingsController.prototype.getLabel5Settings=function(){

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






FrmRevisioneDatiMagViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
title:"<",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRevisioneDatiMagViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
title:">",font:{fontSize:24,fontFamily:"Arial",fontWeight:"bold"}};


return settings;

},


exports.createSettingsManager=function(){
return new FrmRevisioneDatiMagViewSettingsController;
};									