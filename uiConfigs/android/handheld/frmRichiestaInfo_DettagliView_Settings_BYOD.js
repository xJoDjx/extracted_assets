var
FrmRichiestaInfo_DettagliViewSettingsController=function(){

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,

_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;

},

_screenWidth=Ti.Platform.displayCaps.platformWidth/Ti.Platform.displayCaps.logicalDensityFactor,

_screenHeight=Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor,
_multiplierRetina=Ti.Platform.displayCaps.logicalDensityFactor,

_scaleFactor=1.5;





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getScaleFactor=function(){

return _scaleFactor;

},






FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblInfoSpedizioneSettings=function(){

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
height:35,
verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblTitle5Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA600",
borderColor:"black",
top:395,
left:0,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabel16Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA600",
borderColor:"black",
top:425,
left:0,
width:_screenWidth/2,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblPesiMisure_PesoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:450,
left:0,
width:_screenWidth/2,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabel15Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA600",
borderColor:"black",
top:425,
right:0,
width:_screenWidth/2,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblPesiMisure_VolumeSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:450,
right:0,
width:_screenWidth/2,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},







FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblTitle4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#99CF1C",
borderColor:"black",
top:310,
left:0,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabel12Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#99CF1C",
borderColor:"black",
top:340,
left:0,
width:150,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblAssegno_ImportoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:365,
left:0,
width:150,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabel27Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#99CF1C",
borderColor:"black",
top:340,
left:150,
right:0,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblAssegno_ModalitaIncassoSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:365,
left:150,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblTitle3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"gray",
borderColor:"black",
top:210,
left:0,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblTitle2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA076",
borderColor:"black",
top:125,
left:0,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel3Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA076",
borderColor:"black",
top:155,
left:0,
width:50,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblColli_colliSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:180,
left:0,
width:50,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel2Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA076",
borderColor:"black",
top:155,
left:50,
width:50,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblColli_lettiSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15,
fontWeight:"bold"},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:180,
left:50,
width:50,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel4Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA076",
borderColor:"black",
top:155,
left:100,
width:100,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblColli_CodiceAutistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:180,
left:100,
width:100,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel23Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#FFA076",
borderColor:"black",
top:155,
left:200,
right:0,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblColli_NomeAutistaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:180,
left:200,
right:0,
height:30,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlblTitle1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#84CEED",
borderColor:"black",
top:35,
left:0,
right:0,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;

},







FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel1Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#84CEED",
borderColor:"black",
top:60,
left:0,
width:80,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabelConsegna_previstaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:85,
left:0,
width:80,
height:40,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel17Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#84CEED",
borderColor:"black",
top:60,
left:80,
width:80,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabelConsegna_ultimaSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:85,
left:80,
width:80,
height:40,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel18Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#84CEED",
borderColor:"black",
top:60,
left:160,
width:50,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabelConsegna_codiceSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:85,
left:160,
width:50,
height:40,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel19Settings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
backgroundColor:"#84CEED",
borderColor:"black",
top:60,
left:210,
right:0,
height:25,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getlabelConsegna_descrizioneSettings=function(){

var settings={
font:{
fontFamily:"Arial",
fontSize:15},

color:"black",
backgroundColor:"#FFFFDF",
borderColor:"black",
top:85,
left:210,
right:0,
height:40,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER};


return settings;
},








FrmRichiestaInfo_DettagliViewSettingsController.prototype.getLabel6Settings=function(){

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






FrmRichiestaInfo_DettagliViewSettingsController.prototype.getEscSettings=function(){

var settings={
visible:!0};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getEntSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_barcode.png",
color:"black"};


return settings;

},








FrmRichiestaInfo_DettagliViewSettingsController.prototype.getButtonOneSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_GiacenzeNonConf.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_GiacenzeNonConf.png"};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getButtonTwoSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_2DInfo.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_2DInfo.png"};


return settings;

},





FrmRichiestaInfo_DettagliViewSettingsController.prototype.getButtonThreeSettings=function(){

var settings={
visible:!0,
title:"",
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_Storico.png",
backgroundSelectedImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/button_Storico.png"};


return settings;

},




exports.createSettingsManager=function(){
return new FrmRichiestaInfo_DettagliViewSettingsController;
};