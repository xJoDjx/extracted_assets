var App=require("/lib/setup").App;

exports.createBasePanels=function(panelBackgroundColor){var


blackView=Ti.UI.createView({
backgroundColor:panelBackgroundColor}),



arrowLeft=Ti.UI.createImageView({
left:-35,
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/black_down_arrow.png",
opacity:.2,
zIndex:100});


blackView.add(arrowLeft);

var arrowRight=Ti.UI.createImageView({
right:-35,
image:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/black_down_arrow.png",
opacity:.2,
zIndex:100});


blackView.add(arrowRight);


var baseView=Ti.UI.createScrollView({
scrollingEnabled:!0,
showVerticalScrollIndicator:!0,
left:0,
right:0,
top:0,
bottom:0,
borderColor:"white",
borderWidht:1,
backgroundColor:"transparent",
scrollType:"vertical",
layout:"vertical",
contentHeight:Ti.UI.SIZE});


blackView.add(baseView);

var views={
baseView:blackView,
messageView:baseView};


return views;
},

exports.createTitleAttention=function(){

var labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"30dp",
text:"RIEPILOGO ANOMALIE",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:28,
fontFamily:"Arial",
fontWeight:"bold"}});



return labelAttenzione;
},

exports.createMessageAttention=function(message){

var labelAttenzione=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:"20dp",
text:message,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"}});



return labelAttenzione;
},

exports.createInfoTitle=function(message){

var labelSubtitle=Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:message,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:14,
fontFamily:"Arial"}});



return labelSubtitle;
},

exports.createSubtitle=function(message){

var labelSubtitle=Titanium.UI.createLabel({
width:"90%",
height:Ti.UI.SIZE,
top:20,
text:message,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:22,
fontFamily:"Arial",
fontWeight:"bold"}});



return labelSubtitle;
},

exports.createListHeader=function(){

var view=Ti.UI.createView({
left:0,
right:0,
top:10,
backgroundColor:"gray",
layout:"horizontal",
height:40});


































































return view.add(Ti.UI.createLabel({height:40,width:39,left:1,backgroundColor:"gray",borderColor:"black",borderWidth:1,text:" SM ",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view.add(Ti.UI.createLabel({height:40,width:110,left:0,backgroundColor:"gray",borderColor:"black",borderWidth:1,text:" NUM SP ",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view.add(Ti.UI.createLabel({height:40,width:40,left:0,backgroundColor:"gray",borderColor:"black",borderWidth:1,text:" PC ",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view.add(Ti.UI.createLabel({height:40,width:169,left:0,backgroundColor:"gray",borderColor:"black",borderWidth:1,text:" TIPO ANOMALIA ",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view;
},

exports.createListRow=function(sedemittente,numerospedizione,colli,anomalia){

var view=Ti.UI.createView({
left:0,
right:0,
top:0,
backgroundColor:"white",
layout:"horizontal",
height:40});


































































return view.add(Ti.UI.createLabel({height:40,width:39,left:1,backgroundColor:"white",borderColor:"black",borderWidth:1,text:sedemittente,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view.add(Ti.UI.createLabel({height:40,width:110,left:0,backgroundColor:"white",borderColor:"black",borderWidth:1,text:numerospedizione,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view.add(Ti.UI.createLabel({height:40,width:40,left:0,backgroundColor:"white",borderColor:"black",borderWidth:1,text:colli,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view.add(Ti.UI.createLabel({height:40,width:169,left:0,backgroundColor:"white",borderColor:"black",borderWidth:1,text:anomalia,textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,color:"black",font:{fontSize:16,fontFamily:"Arial"}})),view;
},

exports.createLineSeparator=function(){
var line=Ti.UI.createView({
top:5,
left:10,
right:10,
height:1,
backgroundColor:"black"});


return line;
},


exports.createMessageRow=function(message){

var labelMessage=Titanium.UI.createLabel({
width:"100%",
height:Ti.UI.SIZE,
top:"10dp",
text:message,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:17,
fontFamily:"Arial",
fontWeight:"bold"}});




return labelMessage;
},

exports.createOkButton=function(){

var okButton=Ti.UI.createButton({
top:20,
width:180,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"OK, CAPITO"});


return okButton;
},

exports.createBaseButtonView=function(){

var baseView=Ti.UI.createView({
top:20,
left:0,
right:0,
height:100,
backgroundColor:"transparent"});


return baseView;
},

exports.createYesButton=function(){

var okButton=Ti.UI.createButton({
top:0,
left:10,
width:160,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"SI, RILEGGO"});


return okButton;
},

exports.createNoButton=function(){

var okButton=Ti.UI.createButton({
top:0,
right:10,
width:160,
height:70,
backgroundColor:"darkgray",
borderRadius:5,
color:"white",
font:{
fontSize:25,
fontFamily:"Arial",
fontWeight:"bold"},

title:"NO, ESCO"});


return okButton;
};