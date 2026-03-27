var App=require("/lib/setup").App;


exports.getCustomDialogForm=function(message,onYesCallback,onNoCallback,container,messageColor,messageFont,noTitle,yesTitle){









function onOpen(){

soundManager.play_600_1000(),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){



}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),

viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:"50%",
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",

touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp"}),


messageLabel=Titanium.UI.createLabel({
width:"85%",
height:"60%",
ellipsize:!0,
top:"15dp",
text:message,
color:messageColor,
font:messageFont});


whiteView.add(messageLabel);

var noButton=Ti.UI.createButton({
right:15,
bottom:15,
width:140,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"},

title:noTitle});


noButton.addEventListener("click",function(){
onNoCallback();

});

var yesButton=Ti.UI.createButton({
left:15,
bottom:15,
width:140,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"},

title:yesTitle});






































return yesButton.addEventListener("click",function(){onYesCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),messageView.add(noButton),messageView.add(yesButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

},

exports.getDialogForm=function(message,onYesCallback,onNoCallback,container,messageColor,messageFont){









function onOpen(){

soundManager.play_600_1000(),

viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){



}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),

viewBaseClear.onBack=onBack;var

viewClear=Ti.UI.createView({
backgroundColor:"black",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"black",
opacity:.9}),


messageView=Titanium.UI.createView({
height:"50%",
width:"90%",
backgroundColor:"white"}),


whiteView=Titanium.UI.createView({
top:"5dp",
bottom:"5dp",
left:"5dp",
right:"5dp",

touchEnabled:!1,
backgroundColor:"white",
borderColor:"black",
borderWidth:"1dp"}),


messageLabel=Titanium.UI.createLabel({
width:"85%",
height:"60%",
ellipsize:!0,
top:"15dp",
text:message,
color:messageColor,
font:messageFont});


whiteView.add(messageLabel);

var noButton=Ti.UI.createButton({
right:15,
bottom:15,
width:80,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO"});


noButton.addEventListener("click",function(){
onNoCallback();

});

var yesButton=Ti.UI.createButton({
left:15,
bottom:15,
width:80,
height:60,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI"});













































return yesButton.addEventListener("click",function(){onYesCallback()}),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),messageView.add(noButton),messageView.add(yesButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

},


exports.getMessageForm=function(message,onCancelCallback,container,messageColor,messageFont){









function onOpen(){


soundManager.play_600_1000(),




viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){









}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),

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



messageLabel=Titanium.UI.createLabel({
width:"70%",
height:Ti.UI.SIZE,

top:"10dp",
text:message,
color:messageColor,
font:messageFont});


whiteView.add(messageLabel);

var okButton=Ti.UI.createButton({
top:20,
bottom:10,
width:150,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"CHIUDI"});
































































return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

},

exports.getMessageOKForm=function(message,onCancelCallback,container,messageColor,messageFont){









function onOpen(){


soundManager.play_600_1000(),




viewBaseClear.removeEventListener("open",onOpen);
}



function onBack(event){









}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],viewBaseClear.exitOnClose=!1,viewBaseClear.modal=!0;;viewBaseClear.addEventListener("open",onOpen),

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



messageLabel=Titanium.UI.createLabel({
width:"70%",
height:Ti.UI.SIZE,

top:"20dp",
text:message,
color:messageColor,
font:messageFont});


whiteView.add(messageLabel);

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






































return okButton.addEventListener("click",onCancelCallback),messageView.add(whiteView),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),whiteView.add(okButton),viewBaseClear.openAsModal=function(){container.add(viewClear),viewBaseClear.open()},viewBaseClear.closeAsModal=function(){viewClear.visible=!1,container.remove(viewClear),viewClear=null,viewBaseClear.close(),viewBaseClear=null},viewBaseClear;

};									