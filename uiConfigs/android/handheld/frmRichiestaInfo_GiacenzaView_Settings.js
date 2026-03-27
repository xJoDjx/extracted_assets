var
FrmRichiestaInfo_GiacenzaViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblInfoSpedizioneSettings=function(){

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





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblTitle1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#948A54",
borderColor:"black",
top:40,
left:0,
width:200,
height:50,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},







FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#948A54",
borderColor:"black",
top:90,
left:0,
width:200,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblGiacenza_giacenzaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFD900",
borderColor:"black",
top:115,
left:0,
width:200,
height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblSvincolo_svincoloSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFD900",
borderColor:"black",
top:200,
left:0,
width:200,
height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"gray",
borderColor:"black",
top:260,
left:0,
right:0,
height:35,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getLabel6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#948A54",
borderColor:"black",
top:175,
left:0,
width:200,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#948A54",
borderColor:"black",
top:90,
left:200,
right:0,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblGiacenza_scadenzaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFD900",
borderColor:"black",
top:115,
left:200,
right:0,
height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblSvincolo_datasvincoloSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFD900",
borderColor:"black",
top:200,
left:200,
right:0,
height:60,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#948A54",
borderColor:"black",
top:175,
left:200,
right:0,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getlblGiacenzaNumeroSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:22,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFD900",
borderColor:"black",
top:40,
left:200,
right:0,
height:50,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmRichiestaInfo_GiacenzaViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmRichiestaInfo_GiacenzaViewSettingsController;
};