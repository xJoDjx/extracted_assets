var fuoriTuttiCustomMessages=function(){

};



function missing(obj){
return obj===void 0||null===obj;
}var

soundfile_600_1000=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+"600_1000.wav",
sound_600_1000=null;

function playSound(soundname){

try{

var soundfile=soundfile_600_1000;

null==sound_600_1000&&(
sound_600_1000=Ti.Media.createSound({
url:soundfile,
volume:1,
preload:!0})),




sound_600_1000.play();

}catch(exception){

Ti.API.info("@@@@ EXCEPTION IN playSound "+exception.message);

}

};

function createBaseControllerWindow(){var

vs=Ti.Platform.version.split("."),
major=parseInt(vs[0]),

self=null;





































return"android"===Titanium.Platform.osname.toLowerCase()&&(self=Ti.UI.createWindow({top:0,left:0,right:0,top:0,bottom:0,title:"",fullscreen:!0,modal:!1,exitOnClose:!1,backgroundColor:"black",statusBarStyle:0,keepScreenOn:!1}),self.orientationModes=[Ti.UI.PORTRAIT],self.addEventListener("androidvolup",function(e){return e.cancelBubble=!0,!1}),self.addEventListener("androidvoldown",function(e){return e.cancelBubble=!0,!1})),"android"===Titanium.Platform.osname.toLowerCase()&&(self.windowSoftInputMode=Ti.UI.Android.SOFT_INPUT_ADJUST_PAN),self;
};

function getMessageNoConnessioneShopForm(onCancelCallback,onOKCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



whiteView.add(labelAttenzione),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"CHECK SHOP NON EFFETTUABILE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"PROCEDERE COMUNQUE?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"BLACK",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:80,
top:5}),


oneButton=Ti.UI.createButton({
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onOKCallback();
});

var twoButton=Ti.UI.createButton({
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});



































return twoButton.addEventListener("click",function(){onCancelCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),whiteView.add(viewButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageNoConnessioneForm(onCancelCallback,onOKCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



whiteView.add(labelAttenzione),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE\r\nCONTROLLI IN ASSEGNAZIONE NON EFFETTUABILI",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"DESIDERI PROSEGUIRE?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"BLACK",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:80,
top:5}),


oneButton=Ti.UI.createButton({
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onOKCallback();
});

var twoButton=Ti.UI.createButton({
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});



































return twoButton.addEventListener("click",function(){onCancelCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),whiteView.add(viewButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageNoConnessioneRientriForm(onCancelCallback,onOKCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



whiteView.add(labelAttenzione),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE\r\nCONTROLLI IN ASSEGNAZIONE RIENTRI NON EFFETTUABILI",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"DESIDERI PROSEGUIRE?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"BLACK",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:80,
top:5}),


oneButton=Ti.UI.createButton({
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onOKCallback();
});

var twoButton=Ti.UI.createButton({
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});



































return twoButton.addEventListener("click",function(){onCancelCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),whiteView.add(viewButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageNoConnessioneUscitaForm(onOKCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



whiteView.add(labelAttenzione),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE\r\nCONTROLLI IN ASSEGNAZIONE NON EFFETTUABILI",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Premere OK per continuare",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK"});






























return okButton.addEventListener("click",onOKCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageNoConnessioneUscitaRientriForm(onOKCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



whiteView.add(labelAttenzione),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE\r\nCONTROLLI FINALI NON EFFETTUABILI",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Premere OK per continuare",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK"});






























return okButton.addEventListener("click",onOKCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageMulticolloCompletaForm(onCancelCallback,ncolli,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/check_circle.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"COLLI TOTALI: "+ncolli,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"10dp",
text:"TUTTI LETTI IN SEDE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"#158704",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CARICO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageMulticolloNonCompletaForm(onCancelCallback,ncolliletti,ncollitotali,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"COLLI TOTALI: "+ncollitotali,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"10dp",
text:"COLLI MANCANTI: "+(parseInt(ncollitotali,10)-parseInt(ncolliletti,10)).toString(),
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageEccedenzeSedeForm(onCancelCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"ECCEDENTE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"LASCIA IN MAGAZZINO",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, FATTO"});














































return okButton.addEventListener("click",onCancelCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"Sar\xE0 assegnata al cod. 9004",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageEccedenzePuntoForm(onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"ECCEDENTE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"LASCIA IN MAGAZZINO",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Scegliere il codice corretto",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:100,
top:20}),


oneButton=Ti.UI.createButton({
top:10,
left:5,
width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"9104"});


oneButton.addEventListener("click",function(){
onButtonOneCallback("9104");
}),

viewButton.add(oneButton);

var twoButton=Ti.UI.createButton({
top:10,

width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"9204"});


twoButton.addEventListener("click",function(){
onButtonTwoCallback("9204");
}),

viewButton.add(twoButton);

var threeButton=Ti.UI.createButton({
top:10,
right:5,
width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"9304"});





































return threeButton.addEventListener("click",function(){onButtonThreeCallback("9304")}),viewButton.add(threeButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageDisguidoFotoFacoltativa(onButtonOneCallback,onButtonTwoCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"DISGUIDO",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:15,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Vuoi scattare foto del segnacollo?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:80,
top:20}),


oneButton=Ti.UI.createButton({
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onButtonOneCallback();
});

var twoButton=Ti.UI.createButton({
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});



































return twoButton.addEventListener("click",function(){onButtonTwoCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),whiteView.add(viewButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageDisguidoFotoObbligatoria(onCancelCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),


whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"DISGUIDO",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:12,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SCATTA FOTO ETICHETTA/DDT"});































return okButton.addEventListener("click",onCancelCallback),whiteView.add(okButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageEccedenzeMancataRegistrazione(onOkCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),


whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"MANCA REGISTRAZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:12,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SCATTA FOTO DEL SEGNACOLLO"});































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageRodMancanteForm(onCancelCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"MANCA DOCUMENTO",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"LASCIA IN MAGAZZINO",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, FATTO"});














































return okButton.addEventListener("click",onCancelCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"Sar\xE0 assegnata al cod. 9071",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageGDOSedeForm(onButtonOneCallback,onButtonTwoCallback,data,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"CONSEGNA PRENOTATA IL "+data,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:15,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Proseguire con l'assegnazione?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:80,
top:20}),


oneButton=Ti.UI.createButton({
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onButtonOneCallback();
});

var twoButton=Ti.UI.createButton({
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});



















































return twoButton.addEventListener("click",function(){onButtonTwoCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),whiteView.add(viewButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"Scegliendo NO, sar\xE0 assegnata al cod. 9074",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageGDOPuntoForm(onButtonYesCallback,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,data,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"CONSEGNA PRENOTATA IL "+data,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:15,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Proseguire con l'assegnazione?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:Ti.UI.SIZE,
top:20}),


oneButton=Ti.UI.createButton({
top:5,
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onButtonYesCallback();
});

var twoButton=Ti.UI.createButton({
top:5,
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO: 9174"});


twoButton.addEventListener("click",function(){
onButtonOneCallback("9174");
});

var threeButton=Ti.UI.createButton({
top:70,
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO: 9274"});


threeButton.addEventListener("click",function(){
onButtonTwoCallback("9274");
});

var fourButton=Ti.UI.createButton({
top:135,
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO: 9374"});












































return fourButton.addEventListener("click",function(){onButtonThreeCallback("9374")}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),viewButton.add(threeButton),viewButton.add(fourButton),viewButton.add(Ti.UI.createView({top:195,right:5,height:5,width:10})),whiteView.add(viewButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageScondizionatoSedeForm(onButtonOneCallback,onButtonTwoCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SCONDIZIONATO DA NON CONSEGNARE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:16,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Proseguire con l'assegnazione?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var



viewButton=Ti.UI.createView({
left:0,
right:0,
height:80,
top:20}),


oneButton=Ti.UI.createButton({
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onButtonOneCallback();
});

var twoButton=Ti.UI.createButton({
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});


















































return twoButton.addEventListener("click",function(){onButtonTwoCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),whiteView.add(viewButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"Selezionando NO, sar\xE0 assegnata al cod. 9002",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageScondizionatoPuntoForm(onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,onButtonFourCallback,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SCONDIZIONATO DA NON CONSEGNARE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:16,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Proseguire con l'assegnazione?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var



viewButton=Ti.UI.createView({
left:0,
right:0,
height:Ti.UI.SIZE,
top:20}),


oneButton=Ti.UI.createButton({
top:5,
left:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


oneButton.addEventListener("click",function(){
onButtonOneCallback();
});

var twoButton=Ti.UI.createButton({
top:5,
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO: 9102"});


twoButton.addEventListener("click",function(){
onButtonTwoCallback();
});

var threeButton=Ti.UI.createButton({
top:70,
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO: 9202"});


threeButton.addEventListener("click",function(){
onButtonThreeCallback();
});

var fourButton=Ti.UI.createButton({
top:135,
right:5,
width:130,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO: 9302"});












































return fourButton.addEventListener("click",function(){onButtonFourCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewButton.add(oneButton),viewButton.add(twoButton),viewButton.add(threeButton),viewButton.add(fourButton),viewButton.add(Ti.UI.createView({top:195,right:5,height:5,width:10})),whiteView.add(viewButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageAssegnataAltroAutistaForm(onCancelCallback,autista,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"ERA ASSEGNATO A "+autista,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"ORA ASSEGNATO A TE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageReclamoTopForm(onCancelCallback,message,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"RECLAMO TOP",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:message,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getMessageSprinterForm(onCancelCallback,title,sprinterList,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/Info.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:title+" "+sprinterList.toUpperCase(),
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};




function getMessageRientroBloccanteForm(onCancelCallback,info_rientro,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"});


""!=info_rientro.comunicazione&&

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:info_rientro.comunicazione,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));





var iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:info_rientro.risposta,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));



















var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};


function getMessageRientroNonRiconosciutoBloccanteForm(onCancelCallback,info_rientro,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"});


""!=info_rientro.comunicazione&&

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:info_rientro.comunicazione,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));





var iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/do_not_enter.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:info_rientro.risposta,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"IMPOSSIBILE PROCEDERE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};


function getMessageRientroNonBloccanteForm(onCancelCallback,info_rientro,container){








function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"});


""!=info_rientro.comunicazione&&

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:info_rientro.comunicazione,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));





var iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/alert.png"});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:info_rientro.risposta,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));





























var okButton=Ti.UI.createButton({
top:20,
bottom:20,
width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});






























return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};





function getTrafficLightMessageForm(onOkCallback,container,light_color,risposta){








































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="red"===light_color?"uiConfigs/common/tlight_red.png":"green"===light_color?"uiConfigs/common/tlight_green.png":"yellow"===light_color?"uiConfigs/common/tlight_yellow.png":"uiConfigs/common/tlight_yellow.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"60dp",
height:"160dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK"});














































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:20,top:"10dp",text:"",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};





function getGiacenzeNoConnessioneMessageForm(onOkCallback,container,iconType,risposta){










































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var msg_final="",iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
left:40,
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));






var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});














































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGiacenzeGenericMessageForm(onOkCallback,container,iconType,risposta){

















































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="";if(!missing(risposta)){var parts=risposta.split("|");if(1<parts.length)for(var counter=0,ln=parts.length;counter<ln;counter++)msg_black=0==counter?parts[counter].trim():msg_black+"\r\n"+parts[counter].trim();else 1==parts.length&&(msg_black=parts[0].trim())}var msg_final="",iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});














































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};





function getSegnacollaturaGenericYesNoMessageForm(onYesCallback,onNoCallback,container,iconType,risposta){








































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"ATTENZIONE:",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));var



viewButton=Ti.UI.createView({
left:0,
right:0,
height:100,
top:20}),


yesButton=Ti.UI.createButton({
top:5,

left:5,
width:120,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


yesButton.addEventListener("click",onYesCallback),

viewButton.add(yesButton);

var noButton=Ti.UI.createButton({
top:5,

right:5,
width:120,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});

































return noButton.addEventListener("click",onNoCallback),viewButton.add(noButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getSegnacollaturaGenericMessageForm(onOkCallback,container,iconType,risposta){

















































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="";if(!missing(risposta)){var parts=risposta.split("|");if(1<parts.length)for(var counter=0,ln=parts.length;counter<ln;counter++)msg_black=0==counter?parts[counter].trim():msg_black+"\r\n"+parts[counter].trim();else 1==parts.length&&(msg_black=parts[0].trim())}var msg_final="",iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"ATTENZIONE:",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));



var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});














































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getSegnacollaturaNoConnessioneMessageForm(onOkCallback,container,iconType,risposta){










































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var msg_final="",iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:"ATTENZIONE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:"SERVER NON RAGGIUNGIBILE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
left:40,
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:"black",
font:{
fontSize:18,
fontFamily:"Arial",
fontWeight:"bold"}}));






var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});














































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};






function getGenericMessageForm(onOkCallback,container,iconType,risposta,codice_assegnato){















































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var msg_final="";missing(codice_assegnato)||""==codice_assegnato||(msg_final="Sar\xE0 assegnata al cod. "+codice_assegnato);var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});














































return okButton.addEventListener("click",onOkCallback),whiteView.add(okButton),whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:msg_final,verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGenericPuntoMessageForm(onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,container,iconType,risposta,codice_uno,codice_due,codice_tre){








































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Scegliere il codice corretto",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:100,
top:20}),


oneButton=Ti.UI.createButton({
top:5,
left:5,
width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_uno});


oneButton.addEventListener("click",function(){
onButtonOneCallback(codice_uno);
}),

viewButton.add(oneButton);

var twoButton=Ti.UI.createButton({
top:5,

width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_due});


twoButton.addEventListener("click",function(){
onButtonTwoCallback(codice_due);
}),

viewButton.add(twoButton);

var threeButton=Ti.UI.createButton({
top:5,
right:5,
width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_tre});






































return threeButton.addEventListener("click",function(){onButtonThreeCallback(codice_tre)}),viewButton.add(threeButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGenericFDSedeMessageForm(onCancelCallback,container,iconType,risposta,codiceAut,firstLineRed,buttonTitle){















































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var title="OK, CAPITO";missing(buttonTitle)||(title=buttonTitle);;viewBaseClear.addEventListener("open",onOpen),

viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"black":"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));




var okButton=Ti.UI.createButton({
top:30,

width:200,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:title});



































































return okButton.addEventListener("click",onCancelCallback),whiteView.add(okButton),""==codiceAut?whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"   ",verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})):whiteView.add(Titanium.UI.createLabel({width:"100%",height:60,top:"10dp",text:"Sar\xE0 assegnata al cod. "+codiceAut,verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_CENTER,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:18,fontFamily:"Arial",fontWeight:"bold"}})),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGenericFDPuntoMessageForm(onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,container,iconType,risposta,codice_uno,codice_due,codice_tre,firstLineRed){








































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"black":"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Scegliere il codice corretto",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({
left:0,
right:0,
height:100,
top:20}),


oneButton=Ti.UI.createButton({
top:5,
left:5,
width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_uno});


oneButton.addEventListener("click",function(){
onButtonOneCallback(codice_uno);
}),

viewButton.add(oneButton);

var twoButton=Ti.UI.createButton({
top:5,

width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_due});


twoButton.addEventListener("click",function(){
onButtonTwoCallback(codice_due);
}),

viewButton.add(twoButton);

var threeButton=Ti.UI.createButton({
top:5,
right:5,
width:90,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_tre});






































return threeButton.addEventListener("click",function(){onButtonThreeCallback(codice_tre)}),viewButton.add(threeButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGenericFDPuntoMessageFormFour(onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,onButtonFourCallback,container,iconType,risposta,codice_uno,codice_due,codice_tre,codice_quattro,firstLineRed){








































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"black":"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(Titanium.UI.createLabel({
width:"98%",
height:Ti.UI.SIZE,
top:"10dp",
text:"Scegliere il codice corretto",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:21,
fontFamily:"Arial",
fontWeight:"bold"}}));var




viewButton=Ti.UI.createView({


width:Ti.UI.SIZE,
height:100,
top:20,
layout:"horizontal"}),


oneButton=Ti.UI.createButton({
top:5,
left:0,
width:70,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_uno});


oneButton.addEventListener("click",function(){
onButtonOneCallback(codice_uno);
}),

viewButton.add(oneButton);

var twoButton=Ti.UI.createButton({
top:5,
left:5,
width:70,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_due});


twoButton.addEventListener("click",function(){
onButtonTwoCallback(codice_due);
}),

viewButton.add(twoButton);

var threeButton=Ti.UI.createButton({
top:5,
left:5,
width:70,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_tre});


threeButton.addEventListener("click",function(){
onButtonThreeCallback(codice_tre);
}),

viewButton.add(threeButton);

var fourButton=Ti.UI.createButton({
top:5,
left:5,
width:70,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:codice_quattro});






































return fourButton.addEventListener("click",function(){onButtonFourCallback(codice_quattro)}),viewButton.add(fourButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGenericYesNoMessageForm(onYesCallback,onNoCallback,container,iconType,risposta,codice_assegnato){








































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim()):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));var



viewButton=Ti.UI.createView({
left:0,
right:0,
height:100,
top:20}),


yesButton=Ti.UI.createButton({
top:5,

left:5,
width:120,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});


yesButton.addEventListener("click",onYesCallback),

viewButton.add(yesButton);

var noButton=Ti.UI.createButton({
top:5,

right:5,
width:120,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});

































return noButton.addEventListener("click",onNoCallback),viewButton.add(noButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};

function getGenericYesNoMultilineMessageForm(onYesCallback,onNoCallback,container,iconType,risposta,firstLineRed){




















































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="",lineTwo="",lineThree="",lineFour="",lineFive="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim(),2<parts.length&&(lineTwo=parts[2].trim()),3<parts.length&&(lineThree=parts[3].trim()),4<parts.length&&(lineFour=parts[4].trim()),5<parts.length&&(lineFive=parts[5].trim())):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:!1==firstLineRed?"black":"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}}));



var viewText=Ti.UI.createView({
left:5,

height:Ti.UI.SIZE,

top:10,
layout:"vertical"});


viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),



""!=lineTwo&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineTwo,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




""!=lineThree&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineThree,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




""!=lineFour&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineFour,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




""!=lineFive&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineFive,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:!1==firstLineRed?"red":"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(viewText),

whiteView.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"15dp",
text:"Procedi con questo autista?",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));var





viewButton=Ti.UI.createView({
left:0,
right:0,
height:100,
top:20}),


yesButton=Ti.UI.createButton({
top:5,

left:5,
width:120,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK"});


yesButton.addEventListener("click",onYesCallback),

viewButton.add(yesButton);

var noButton=Ti.UI.createButton({
top:5,

right:5,
width:120,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});

































return noButton.addEventListener("click",onNoCallback),viewButton.add(noButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};


function getGenericOkMultilineMessageForm(onYesCallback,container,iconType,risposta){




















































function onOpen(){

playSound("600_1000.wav"),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){

}var viewBaseClear=createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;var msg_black="",msg_red="",lineTwo="",lineThree="",lineFour="",lineFive="";if(!missing(risposta)){var parts=risposta.split("|");1<parts.length?(msg_black=parts[0].trim(),msg_red=parts[1].trim(),2<parts.length&&(lineTwo=parts[2].trim()),3<parts.length&&(lineThree=parts[3].trim()),4<parts.length&&(lineFour=parts[4].trim()),5<parts.length&&(lineFive=parts[5].trim())):1==parts.length&&(msg_black=parts[0].trim())}var iconImage="";iconImage="stop"===iconType?"uiConfigs/common/do_not_enter.png":"alert"===iconType?"uiConfigs/common/alert.png":"info"===iconType?"uiConfigs/common/Info.png":"uiConfigs/common/alert.png";;viewBaseClear.addEventListener("open",onOpen),


viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:Ti.UI.SIZE,
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",
height:Ti.UI.SIZE,
touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp",
layout:"vertical"}),


iconImage=Ti.UI.createImageView({
top:"20dp",
width:"80dp",
height:"80dp",
image:Ti.Filesystem.resourcesDirectory+iconImage});



whiteView.add(iconImage),

whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:msg_black,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}})),



whiteView.add(Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"5dp",
text:msg_red,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}}));



var viewText=Ti.UI.createView({
left:5,

height:Ti.UI.SIZE,

top:10,
layout:"vertical"});


""!=lineTwo&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineTwo,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




""!=lineThree&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineThree,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




""!=lineFour&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineFour,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




""!=lineFive&&
viewText.add(Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"5dp",
text:lineFive,
textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,
color:"black",
font:{
fontSize:24,
fontFamily:"Arial",
fontWeight:"bold"}})),




whiteView.add(viewText);var


viewButton=Ti.UI.createView({


height:100,
top:20}),


yesButton=Ti.UI.createButton({
top:5,


width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});

































return yesButton.addEventListener("click",onYesCallback),viewButton.add(yesButton),whiteView.add(viewButton),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};




fuoriTuttiCustomMessages.prototype.showNoConnessioneRientriMessage=function(win,onOKCallback,onCloseCallback){

var viewMenu=getMessageNoConnessioneRientriForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOKCallback&&
onOKCallback();


},win);

viewMenu.openAsModal();

},





fuoriTuttiCustomMessages.prototype.showShopBlockingPuntoMessage=function(win,iconType,risposta,codice_uno,codice_due,codice_tre,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){

var viewMenu=getGenericFDPuntoMessageForm(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},win,iconType,risposta,codice_uno,codice_due,codice_tre,!1);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showShopBlockingSedeMessage=function(win,iconType,risposta,codiceAut,onCloseCallback){

var viewMenu=getGenericFDSedeMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codiceAut,!0);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showNoConnessionShopMessage=function(win,onOKCallback,onCloseCallback){

var viewMenu=getMessageNoConnessioneShopForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOKCallback&&
onOKCallback();


},win);

viewMenu.openAsModal();

},



fuoriTuttiCustomMessages.prototype.showNoConnessioneMessage=function(win,onOKCallback,onCloseCallback){

var viewMenu=getMessageNoConnessioneForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOKCallback&&
onOKCallback();


},win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showNoConnessioneUscitaMessage=function(win,onOKCallback){

var viewMenu=getMessageNoConnessioneUscitaForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOKCallback&&
onOKCallback();


},win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showNoConnessioneUscitaRientriMessage=function(win,onOKCallback){

var viewMenu=getMessageNoConnessioneUscitaRientriForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOKCallback&&
onOKCallback();


},win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showMulticolloNonCompletaMessage=function(win,onCloseCallback,ncolliletti,ncollitotali){

var viewMenu=getMessageMulticolloNonCompletaForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},ncolliletti,ncollitotali,win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showMulticolloCompletaMessage=function(win,onCloseCallback,ncolli){

var viewMenu=getMessageMulticolloCompletaForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},ncolli,win);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showEccedenzeMessage=function(win,onCloseCallback){

var viewMenu=getMessageEccedenzeSedeForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showEccedenzeSedeMessage=function(win,onCloseCallback){

var viewMenu=getMessageEccedenzeSedeForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showEccedenzePuntoMessage=function(win,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){

var viewMenu=getMessageEccedenzePuntoForm(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},win);

viewMenu.openAsModal();

},



fuoriTuttiCustomMessages.prototype.showEccedenzeMancataRegistrazioneMessage=function(win,onOkCallback){

var viewMenu=getMessageEccedenzeMancataRegistrazione(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOkCallback&&
onOkCallback();


},win);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showDisguidoFotoObbligatoriaMessage=function(win,onCloseCallback){

var viewMenu=getMessageDisguidoFotoObbligatoria(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showDisguidoFotoFacoltativaMessage=function(win,onButtonOneCallback,onButtonTwoCallback){

var viewMenu=getMessageDisguidoFotoFacoltativa(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback();


},win);

viewMenu.openAsModal();

},




fuoriTuttiCustomMessages.prototype.showRodMancanteMessage=function(win,onCloseCallback){

var viewMenu=getMessageRodMancanteForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showGDOSedeMessage=function(win,data,onButtonOneCallback,onButtonTwoCallback){

var viewMenu=getMessageGDOSedeForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback();


},data,win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showGDOPuntoMessage=function(win,data,onButtonYesCallback,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){

var viewMenu=getMessageGDOPuntoForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonYesCallback&&
onButtonYesCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback();


},data,win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showScondizionatoSedeMessage=function(win,onButtonOneCallback,onButtonTwoCallback){

var viewMenu=getMessageScondizionatoSedeForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback();


},win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showScondizionatoPuntoMessage=function(win,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,onButtonFourCallback){

var viewMenu=getMessageScondizionatoPuntoForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonFourCallback&&
onButtonFourCallback();


},win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showAssegnatoAltroAutistaMessage=function(win,autista,onCloseCallback){

var viewMenu=getMessageAssegnataAltroAutistaForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},autista,win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showSprinterMessage=function(win,title,sprinterList,onCloseCallback){

var viewMenu=getMessageSprinterForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},title,sprinterList,win);

viewMenu.openAsModal();

},



fuoriTuttiCustomMessages.prototype.showRientriBloccanteNonRiconosciutoMessage=function(win,rientro_info,onCloseCallback){

var viewMenu=getMessageRientroNonRiconosciutoBloccanteForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},rientro_info,win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showRientriBloccanteMessage=function(win,rientro_info,onCloseCallback){

var viewMenu=getMessageRientroBloccanteForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},rientro_info,win);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showRientriNonBloccanteMessage=function(win,rientro_info,onCloseCallback){

var viewMenu=getMessageRientroNonBloccanteForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},rientro_info,win);

viewMenu.openAsModal();

},










fuoriTuttiCustomMessages.prototype.showGenericMessage=function(win,iconType,risposta,codice_assegnato,onCloseCallback){

var viewMenu=getGenericMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codice_assegnato);

viewMenu.openAsModal();

},





fuoriTuttiCustomMessages.prototype.showGiacenzeGenericMessage=function(win,iconType,risposta,onCloseCallback){

var viewMenu=getGiacenzeGenericMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showGiacenzeNoConnessioneMessage=function(win,iconType,risposta,onCloseCallback){

var viewMenu=getGiacenzeNoConnessioneMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta);

viewMenu.openAsModal();

},





fuoriTuttiCustomMessages.prototype.showSegnacollaturaPrintMessage=function(win,iconType,risposta,onYesCallback,onNoCallback){

var viewMenu=getSegnacollaturaGenericYesNoMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onYesCallback&&
onYesCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onNoCallback&&
onNoCallback();


},win,iconType,risposta);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showSegnacollaturaGenericMessage=function(win,iconType,risposta,onCloseCallback){

var viewMenu=getSegnacollaturaGenericMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showSegnacollaturaNoConnessioneMessage=function(win,iconType,risposta,onCloseCallback){

var viewMenu=getSegnacollaturaNoConnessioneMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta);

viewMenu.openAsModal();

},





fuoriTuttiCustomMessages.prototype.showTrafficLightMessage=function(win,light_color,message,onCloseCallback){

var viewMenu=getTrafficLightMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,light_color,message);

viewMenu.openAsModal();

},





fuoriTuttiCustomMessages.prototype.showEcomSedeMessage=function(win,iconType,risposta,codice_assegnato,onCloseCallback){

var viewMenu=getGenericMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codice_assegnato);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showEcomPuntoMessage=function(win,iconType,risposta,codice_uno,codice_due,codice_tre,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){



var viewMenu=getGenericPuntoMessageForm(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},win,iconType,risposta,codice_uno,codice_due,codice_tre);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showPreassegnazioneMessage=function(win,iconType,risposta,codice_assegnato,onYesCallback,onNoCallback){

var viewMenu=getGenericYesNoMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onYesCallback&&
onYesCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onNoCallback&&
onNoCallback();


},win,iconType,risposta,codice_assegnato);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showPreassegnazioneNoChoiceMessage=function(win,iconType,risposta,codice_assegnato,onOkCallback){



var viewMenu=getGenericMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onOkCallback&&
onOkCallback();


},win,iconType,risposta,codice_assegnato);

viewMenu.openAsModal();

},







fuoriTuttiCustomMessages.prototype.showSvincolatoConsegnareOggiMessage=function(win,iconType,risposta,codiceAut,onCloseCallback){

var viewMenu=getGenericFDSedeMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codiceAut,!1);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showDataPrenotazioneSedeMessage=function(win,iconType,risposta,codiceAut,onCloseCallback){

var viewMenu=getGenericFDSedeMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codiceAut,!1);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showDataPrenotazionePuntoMessage=function(win,iconType,risposta,codice_uno,codice_due,codice_tre,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){



var viewMenu=getGenericFDPuntoMessageForm(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},win,iconType,risposta,codice_uno,codice_due,codice_tre,!1);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showPuntoRitiroFDSedeMessage=function(win,iconType,risposta,codiceAut,onCloseCallback){

var viewMenu=getGenericFDSedeMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codiceAut,!0);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showPuntoRitiroFDPuntoMessage=function(win,iconType,risposta,codice_uno,codice_due,codice_tre,codice_quattro,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback,onButtonFourCallback){

var viewMenu=getGenericFDPuntoMessageFormFour(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonFourCallback&&
onButtonFourCallback(res);


},win,iconType,risposta,codice_uno,codice_due,codice_tre,codice_quattro,!0);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showRifiutatoSedeMessage=function(win,iconType,risposta,codiceAut,onCloseCallback){

var viewMenu=getGenericFDSedeMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codiceAut,!1);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showRifiutatoPuntoMessage=function(win,iconType,risposta,codice_uno,codice_due,codice_tre,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){



var viewMenu=getGenericFDPuntoMessageForm(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},win,iconType,risposta,codice_uno,codice_due,codice_tre,!1);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showNessunoSvincoloDopoSedeMessage=function(win,iconType,risposta,codiceAut,buttonTitle,onCloseCallback){

var viewMenu=getGenericFDSedeMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,iconType,risposta,codiceAut,!1,buttonTitle);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showNessunoSvincoloDopoPuntoMessage=function(win,iconType,risposta,codice_uno,codice_due,codice_tre,onButtonOneCallback,onButtonTwoCallback,onButtonThreeCallback){



var viewMenu=getGenericFDPuntoMessageForm(function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonOneCallback&&
onButtonOneCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonTwoCallback&&
onButtonTwoCallback(res);


},function(res){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onButtonThreeCallback&&
onButtonThreeCallback(res);


},win,iconType,risposta,codice_uno,codice_due,codice_tre,!1);

viewMenu.openAsModal();

},


fuoriTuttiCustomMessages.prototype.showOkNoMessage=function(win,iconType,risposta,onYesCallback,onNoCallback){

var viewMenu=getGenericYesNoMultilineMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onYesCallback&&
onYesCallback();


},function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onNoCallback&&
onNoCallback();


},win,iconType,risposta,!0);

viewMenu.openAsModal();

},

fuoriTuttiCustomMessages.prototype.showOkMultilineMessage=function(win,iconType,risposta,onYesCallback){

var viewMenu=getGenericOkMultilineMessageForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onYesCallback&&
onYesCallback();


},win,iconType,risposta);

viewMenu.openAsModal();

},






fuoriTuttiCustomMessages.prototype.showReclamoTopMessage=function(win,messaggio,onCloseCallback){

var viewMenu=getMessageReclamoTopForm(function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},messaggio,win);

viewMenu.openAsModal();

},




exports.createFuoriTuttiCustomMessages=function(){
return new fuoriTuttiCustomMessages;
};