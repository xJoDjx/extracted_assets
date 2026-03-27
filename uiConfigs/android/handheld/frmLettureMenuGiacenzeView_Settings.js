var
FrmLetturePrgMagazzinoViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmLetturePrgMagazzinoViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmLetturePrgMagazzinoViewSettingsController.prototype.getLabelSedeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18,
fontWeight:"bold"},

color:"black",
left:1.5,
top:32,
height:24,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getlblHeadSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"},

color:"black",
top:45,
width:Ti.UI.SIZE,
height:35,
textAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
left:250,
top:7.5,
width:120,
height:24};


return settings;

},






FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:84,
width:250.5,
height:38};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:130,
width:250.5,
height:38};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:222,
width:250.5,
height:38};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:268,
width:250.5,
height:38};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg5Settings=function(){


var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:314,
width:250.5,
height:38};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg6Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
borderWidth:1,
backgroundColor:"#C0C0C0",
top:360,
width:250.5,
height:38};



return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg7Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
borderWidth:1,
backgroundColor:"#C0C0C0",
top:406,
width:250.5,
height:38};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getbtnPrg8Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:18},

color:"black",
borderColor:"black",
borderWidth:1,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
backgroundColor:"#C0C0C0",
top:176,
width:250.5,
height:38};


return settings;
},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!1};


return settings;

},





FrmLetturePrgMagazzinoViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!1};


return settings;

},


exports.createSettingsManager=function(){
return new FrmLetturePrgMagazzinoViewSettingsController;
};