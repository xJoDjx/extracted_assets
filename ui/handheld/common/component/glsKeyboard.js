(function(){var

App=require("/lib/setup").App,























constructor=function(keyboardType,buttonBorder,soundToPlay,playVibrate,enableSelection,parentWindow){






function onTouchCancel(e){
App.missing($this.tooltip)||(
$this.view.remove($this.tooltip),
$this.tooltip=null,

$this.touchedButton=null,

$this.touchedButton_x=0,
$this.touchedButton_y=0,
$this.touchedButton_height=0);

}

function onTouchEnd(e){var _Mathsqrt=



Math.sqrt,_Mathpow=Math.pow;$this.view.remove($this.tooltip),$this.tooltip=null;var d=_Mathsqrt(_Mathpow($this.touchedButton_x-e.x,2)+_Mathpow($this.touchedButton_y-e.y,2));

"Ti.UI.Button"===e.source.apiName&&

d<=$this.touchedButton_height&&(
$this.addInputValue($this.touchedButton),

"function"==typeof $this.soundToPlay&&
$this.soundToPlay(),


!0===playVibrate&&
Titanium.Media.vibrate([0,$this.vibrationDuration])),





$this.touchedButton=null;
}


function onTouchStart(e,firstChar,lastChar,topTooltip,backgroundColorTooltip,widthTooltip){



if(onTouchCancel(e),"Ti.UI.Button"===e.source.apiName){

$this.touchedButton=e.source.title,

$this.touchedButton_x=e.x,
$this.touchedButton_y=e.y,
$this.touchedButton_height=e.source.rect.height;

var tLeft=0;

tLeft=e.source.title===firstChar?0:
e.source.title===lastChar?
e.source.rect.x-6:

e.source.rect.x-4,


$this.tooltip=Ti.UI.createView({
top:topTooltip,
left:tLeft,
height:120,
width:widthTooltip,
zIndex:1e4,
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
elevation:24,
backgroundColor:backgroundColorTooltip}),


$this.tooltip.add(Ti.UI.createLabel({
font:{
fontFamily:e.source.font.fontFamily,
fontSize:34,
fontWeight:e.source.font.fontWeight},

text:e.source.title,
color:e.source.color,
top:"5dp",
left:"0dp",
right:"0dp",
textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER})),


$this.view.add($this.tooltip);

}

}var $this=this;this.vibrationDuration=50,

App.missing(keyboardType)&&(
keyboardType="alphanumber"),


"alphanumber"!=keyboardType&&"alphaonly"!=keyboardType&&"numbersonly"!=keyboardType&&(
keyboardType="alphanumber"),


App.missing(buttonBorder)&&(
buttonBorder=!1),


App.missing(soundToPlay)?
soundToPlay=null:

this.soundToPlay=soundToPlay,


App.missing(playVibrate)&&(
playVibrate=!1),




this.enableSelection=!App.missing(enableSelection)&&

enableSelection,





this.parentWindow=App.missing(parentWindow)?null:parentWindow,



this.mainParentView=null,

this.slidedUp=!1,

this.inputItem=null;

var int_height="alphanumber"===keyboardType?"395dp":"345dp";










































































if(this.view=Ti.UI.createView({bottom:"0dp",backgroundColor:"transparent",left:"0dp",right:"0dp",height:int_height,bubbleParent:!0,layout:"vertical",zIndex:1e3}),this.shadowKeyboardStripeView=Ti.UI.createView({top:"0dp",opacity:.3,left:"0dp",right:"0dp",height:"10dp",bubbleParent:!0,backgroundGradient:{type:"linear",startPoint:{x:"0%",y:"0%"},endPoint:{x:"0%",y:"100%"},colors:[{color:"transparent",offset:0},{color:"black",offset:1.4}]}}),this.balloonStripeView=Ti.UI.createView({top:"0dp",backgroundColor:"transparent",left:"0dp",right:"0dp",height:"100dp",bubbleParent:!0}),this.balloonStripeView.addEventListener("click",function(){$this.isVisible()&&$this.close()}),this.numberKeyboardStripeView=Ti.UI.createView({top:"0dp",backgroundColor:"#E0E2E7",left:"0dp",right:"0dp",height:"50dp",bubbleParent:!0,layout:"horizontal"}),this.baseKeyboardView=Ti.UI.createView({top:"0dp",backgroundColor:"#F4F5F7",left:"0dp",right:"0dp",height:"235dp",bubbleParent:!0,layout:"vertical"}),this.view.add(this.balloonStripeView),this.view.add(this.shadowKeyboardStripeView),this.tooltip=null,this.touchedButton=null,this.touchedButton_x=0,this.touchedButton_y=0,this.touchedButton_height=0,"alphanumber"===keyboardType){

for(var

btn,counter=1;10>counter;counter++)btn=Ti.UI.createButton({
backgroundColor:"#E0E2E7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:counter.toString(),
top:"2dp",
bottom:"2dp",
left:1==counter?"2dp":"4dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"}}),



this.numberKeyboardStripeView.add(btn);


var btn=Ti.UI.createButton({
backgroundColor:"#E0E2E7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:"0",
top:"2dp",
bottom:"2dp",
left:"4dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"bold"}});



this.numberKeyboardStripeView.add(btn),

this.numberKeyboardStripeView.addEventListener("touchstart",function(e){

onTouchStart(e,"1","0",-356,$this.numberKeyboardStripeView.backgroundColor,40);
}),

this.numberKeyboardStripeView.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.numberKeyboardStripeView.addEventListener("touchcancel",function(e){
onTouchCancel(e);
}),


this.view.add(this.numberKeyboardStripeView);
}

if("numbersonly"===keyboardType){

this.lineOne=Ti.UI.createView({
top:"0dp",
backgroundColor:"#F4F5F7",
left:"0dp",
right:"0dp",
height:"57dp",
bubbleParent:!0,
layout:"horizontal"}),


this.lineTwo=Ti.UI.createView({
top:"0dp",
backgroundColor:"#F4F5F7",
left:"0dp",
right:"0dp",
height:"57dp",
bubbleParent:!0,
layout:"horizontal"}),


this.lineThree=Ti.UI.createView({
top:"0dp",
backgroundColor:"#F4F5F7",
left:"0dp",
right:"0dp",
height:"57dp",
bubbleParent:!0,
layout:"horizontal"});






for(var

btn,charsLineOne=["1","2","3"],counter=0,ln=charsLineOne.length;counter<ln;counter++)btn=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:charsLineOne[counter],
top:"5dp",
bottom:"2dp",
left:0==counter?"77dp":"42dp",
width:"40dp",
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"}}),



this.lineOne.add(btn);


this.lineOne.addEventListener("touchstart",function(e){
onTouchStart(e,"","",-302,$this.lineOne.backgroundColor,48);
}),

this.lineOne.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineOne.addEventListener("touchcancel",function(e){
onTouchCancel(e);
});





for(var

btn,charsLineTwo=["4","5","6"],counter=0,ln=charsLineTwo.length;counter<ln;counter++)btn=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:charsLineTwo[counter],
top:"4dp",
bottom:"2dp",
left:0==counter?"77dp":"42dp",
width:"40dp",
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"}}),



this.lineTwo.add(btn);


this.lineTwo.addEventListener("touchstart",function(e){
onTouchStart(e,"","",-246,$this.lineTwo.backgroundColor,48);
}),

this.lineTwo.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineTwo.addEventListener("touchcancel",function(e){
onTouchCancel(e);
});





for(var

btn,charsLineThree=["7","8","9"],counter=0,ln=charsLineThree.length;counter<ln;counter++)btn=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:charsLineThree[counter],
top:"3dp",
bottom:"2dp",
left:0==counter?"77dp":"42dp",
width:"40dp",
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"}}),



this.lineThree.add(btn);


this.bkspKeyboard=Ti.UI.createView({
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/keyb_bksp.png",
left:"23dp",
top:"4dp",
height:"50dp",
width:"50dp"}),


this.intervalID=-1,

this.bkspKeyboard.addEventListener("touchend",function(e){

-1<$this.intervalID&&
clearInterval($this.intervalID);

}),

this.bkspKeyboard.addEventListener("longpress",function(e){

$this.intervalID=setInterval(function(){
$this.removeLastInputValue(),

"function"==typeof $this.soundToPlay&&
$this.soundToPlay(),


!0===playVibrate&&
Titanium.Media.vibrate([0,$this.vibrationDuration]);


},200);

}),

this.bkspKeyboard.addEventListener("click",function(e){

$this.removeLastInputValue(),

"function"==typeof $this.soundToPlay&&
$this.soundToPlay(),


!0===playVibrate&&
Titanium.Media.vibrate([0,$this.vibrationDuration]);



}),
this.lineThree.add(this.bkspKeyboard),

this.lineThree.addEventListener("touchstart",function(e){
onTouchStart(e,"","",-189,$this.lineThree.backgroundColor,48);
}),

this.lineThree.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineThree.addEventListener("touchcancel",function(e){
onTouchCancel(e);
}),


this.baseKeyboardView.add(this.lineOne),
this.baseKeyboardView.add(this.lineTwo),
this.baseKeyboardView.add(this.lineThree);

}else{



this.lineOne=Ti.UI.createView({
top:"0dp",
backgroundColor:"#F4F5F7",
left:"0dp",
right:"0dp",
height:"57dp",
bubbleParent:!0,
layout:"horizontal"}),


this.lineTwo=Ti.UI.createView({
top:"0dp",
backgroundColor:"#F4F5F7",
left:"0dp",
right:"0dp",
height:"57dp",
bubbleParent:!0,
layout:"horizontal"}),


this.lineThree=Ti.UI.createView({
top:"0dp",
backgroundColor:"#F4F5F7",
left:"0dp",
right:"0dp",
height:"57dp",
bubbleParent:!0,
layout:"horizontal"});






for(var

btn,charsLineOne=["Q","W","E","R","T","Y","U","I","O","P"],counter=0,ln=charsLineOne.length;counter<ln;counter++)btn=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:charsLineOne[counter],
top:"5dp",
bottom:"2dp",
left:0==counter?"2dp":"4dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"regular"}}),



this.lineOne.add(btn);


this.lineOne.addEventListener("touchstart",function(e){
onTouchStart(e,"Q","P",-302,$this.lineOne.backgroundColor,40);
}),

this.lineOne.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineOne.addEventListener("touchcancel",function(e){
onTouchCancel(e);
});





for(var

btn,charsLineTwo=["A","S","D","F","G","H","J","K","L"],counter=0,ln=charsLineTwo.length;counter<ln;counter++)btn=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:charsLineTwo[counter],
top:"4dp",
bottom:"2dp",
left:0==counter?"20dp":"4dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"regular"}}),



this.lineTwo.add(btn);


this.lineTwo.addEventListener("touchstart",function(e){
onTouchStart(e,"","",-246,$this.lineTwo.backgroundColor,40);
}),

this.lineTwo.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineTwo.addEventListener("touchcancel",function(e){
onTouchCancel(e);
});





for(var

btn,charsLineThree=["'","Z","X","C","V","B","N","M"],counter=0,ln=charsLineThree.length;counter<ln;counter++)btn=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:charsLineThree[counter],
top:"3dp",
bottom:"2dp",
left:0==counter?"20dp":"4dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24,
fontWeight:"regular"}}),



this.lineThree.add(btn);


this.bkspKeyboard=Ti.UI.createView({
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/keyb_bksp.png",
left:"4dp",
top:"4dp",
height:"50dp",
width:"50dp"}),


this.intervalID=-1,

this.bkspKeyboard.addEventListener("touchend",function(e){

-1<$this.intervalID&&
clearInterval($this.intervalID);

}),

this.bkspKeyboard.addEventListener("longpress",function(e){

$this.intervalID=setInterval(function(){
$this.removeLastInputValue(),

"function"==typeof $this.soundToPlay&&
$this.soundToPlay(),


!0===playVibrate&&
Titanium.Media.vibrate([0,$this.vibrationDuration]);


},200);

}),

this.bkspKeyboard.addEventListener("click",function(e){

$this.removeLastInputValue(),

"function"==typeof $this.soundToPlay&&
$this.soundToPlay(),


!0===playVibrate&&
Titanium.Media.vibrate([0,$this.vibrationDuration]);



}),
this.lineThree.add(this.bkspKeyboard),

this.lineThree.addEventListener("touchstart",function(e){
onTouchStart(e,"","",-189,$this.lineThree.backgroundColor,40);
}),

this.lineThree.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineThree.addEventListener("touchcancel",function(e){
onTouchCancel(e);
}),

this.baseKeyboardView.add(this.lineOne),
this.baseKeyboardView.add(this.lineTwo),
this.baseKeyboardView.add(this.lineThree);
}































if(this.lineFour=Ti.UI.createView({top:"5dp",backgroundColor:"#F4F5F7",left:"0dp",right:"0dp",height:"57dp",bubbleParent:!0,layout:"horizontal"}),this.closeKeyboard=Ti.UI.createView({backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/keyb_close.png",left:"6dp",top:"5dp",height:"50dp",width:"50dp"}),this.closeKeyboard.addEventListener("click",function(e){$this.close(),"function"==typeof $this.closeCallback&&$this.closeCallback()}),this.lineFour.add(this.closeKeyboard),"numbersonly"===keyboardType){



var btnZero=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:"0",
top:"2dp",
bottom:"2dp",
left:"103dp",
width:"40dp",
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"}});



this.lineFour.add(btnZero);



var btnPoint=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:".",
top:"2dp",
bottom:"2dp",
left:"42dp",
width:"40dp",
font:{
fontFamily:"Arial",
fontSize:30,
fontWeight:"bold"}});




this.lineFour.add(btnPoint);


}else{



var btnMinus=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:"-",
top:"2dp",
bottom:"2dp",
left:"18dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24}});



this.lineFour.add(btnMinus),



this.spacebar=Ti.UI.createView({
backgroundColor:"#D7D9DE",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
borderRadius:5,
left:"13dp",
top:"10dp",
height:"35dp",
width:"142dp"}),


this.spacebar.addEventListener("click",function(){
$this.addInputValue(" "),

"function"==typeof $this.soundToPlay&&
$this.soundToPlay(),


!0===playVibrate&&
Titanium.Media.vibrate([0,$this.vibrationDuration]);

}),


this.lineFour.add(this.spacebar);



var btnPoint=Ti.UI.createButton({
backgroundColor:"#F4F5F7",
color:"black",
borderColor:"#5C696F",
borderWidth:!0===buttonBorder?1:0,
title:".",
top:"2dp",
bottom:"2dp",
left:"12dp",
width:"32dp",
font:{
fontFamily:"Arial",
fontSize:24}});



this.lineFour.add(btnPoint);

}


this.lineFour.addEventListener("touchstart",function(e){
onTouchStart(e,"1","0",-125,$this.lineFour.backgroundColor,"numbersonly"===keyboardType?48:40);
}),

this.lineFour.addEventListener("touchend",function(e){
onTouchEnd(e);
}),

this.lineFour.addEventListener("touchcancel",function(e){
onTouchCancel(e);
}),



this.enterKeyboard=Ti.UI.createView({
backgroundImage:Ti.Filesystem.resourcesDirectory+"uiConfigs/common/keyb_enter.png",
left:"numbersonly"===keyboardType?"23dp":"4dp",
top:"3dp",
height:"50dp",
width:"50dp"}),

this.enterKeyboard.addEventListener("click",function(e){
$this.close(),

"function"==typeof $this.enterCallback&&
$this.enterCallback();

}),
this.lineFour.add(this.enterKeyboard),


this.baseKeyboardView.add(this.lineFour),

this.view.add(this.baseKeyboardView),

this.added=!1,

this.closeCallback=null,
this.enterCallback=null,
this.keypressCallback=null;

};

constructor.prototype={
setEnterCallback:function(onEnterCallback){
"function"==typeof onEnterCallback&&(
this.enterCallback=onEnterCallback);

},
resetEnterCallback:function(){
this.enterCallback=null;
},
setCloseCallback:function(onCloseCallback){
"function"==typeof onCloseCallback&&(
this.closeCallback=onCloseCallback);

},
resetCloseCallback:function(){
this.closeCallback=null;
},
setKeypressCallback:function(onKeypressCallback){
"function"==typeof onKeypressCallback&&(
this.keypressCallback=onKeypressCallback);

},
resetKeypressCallback:function(){
this.keypressCallback=null;
},
setInputComponent:function(inputItem){














this.inputItem=App.missing(inputItem)?null:App.missing(inputItem.apiName)?null:"Ti.UI.TextField"===inputItem.apiName||"Ti.UI.TextArea"===inputItem.apiName?inputItem:null;


},
resetInputComponent:function(){
this.inputItem=null;
},
getInputComponent:function(){
return this.inputItem;
},
isVisible:function(){
return this.added;
},
setSelection:function(){
if(!App.missing(this.inputItem)&&!App.missing(this.inputItem.value)){var


ln=0,
start=0,
end=0;
try{
ln=parseInt(this.inputItem.value.length),
0<ln&&(
start=ln-1,
end=ln);

}catch(exc){
start=0,
end=0,
Ti.API.info("@@@@@ EXCEPTION in glsKeyboard "+exc.message);
}

Ti.API.info("@@@@@ setSelection in glsKeyboard with (start,end) -- ("+start+","+end+")"),

this.enableSelection?

this.inputItem.setSelection(start,end):


this.inputItem.setSelection(end,end),


this.inputItem.borderWidth=2,

Ti.API.info("@@@@@ selection in glsKeyboard "+JSON.stringify(this.inputItem.selection));

}else
Ti.API.info("@@@@@ MISSING this.inputItem "+this.inputItem);

},
removeSelection:function(){
if(!App.missing(this.inputItem)&&!App.missing(this.inputItem.value)){var

ln=0,
start=0,
end=0;
try{
ln=parseInt(this.inputItem.value.length),
0<ln&&(
start=ln-1,
end=ln);

}catch(exc){
start=0,
end=0,
Ti.API.info("@@@@@ EXCEPTION in glsKeyboard "+exc.message);
}

this.inputItem.setSelection(end,end),

this.inputItem.borderWidth=1;
}
},
setInputValue:function(value){
App.missing(value)||(
!App.missing(this.inputItem)&&!App.missing(this.inputItem.value)&&(
this.inputItem.value=value,
this.inputItem.fireEvent("change"),
this.setSelection()),

"function"==typeof this.keypressCallback&&
this.keypressCallback(value));


},
removeLastInputValue:function(){
if(!App.missing(this.inputItem)&&!App.missing(this.inputItem.value)&&""!=this.inputItem.value){

var txt=this.inputItem.value;

this.inputItem.value=txt.substring(0,txt.length-1),
this.inputItem.fireEvent("change"),
this.setSelection(),

"function"==typeof this.keypressCallback&&
this.keypressCallback(this.inputItem.value);

}

},
addInputValue:function(value){

App.missing(value)||(
!App.missing(this.inputItem)&&!App.missing(this.inputItem.value)&&(

App.missing(this.inputItem.maxLength)||-1==this.inputItem.maxLength?(










this.inputItem.value+=value,

this.inputItem.fireEvent("change"),

this.setSelection()):this.inputItem.value.length<this.inputItem.maxLength&&(this.inputItem.value+=value,this.inputItem.fireEvent("change"),this.setSelection())),



"function"==typeof this.keypressCallback&&
this.keypressCallback(value));



},
slideUp:function(){

try{

App.missing(this.mainParentView)&&(
App.missing(this.parentWindow)?
0<App.UI.navController.getCurrentWindowRef().children.length?
this.mainParentView=App.UI.navController.getCurrentWindowRef().children[0]:

this.mainParentView=null:


0<this.parentWindow.children.length?
this.mainParentView=this.parentWindow.children[0]:

this.mainParentView=null),




App.missing(this.inputItem)||App.missing(this.mainParentView)?

















Ti.API.info("### in slideUp App.missing(this.inputItem) "+App.missing(this.inputItem)+" and App.missing(this.mainParentView) "+App.missing(this.mainParentView)):this.inputItem.rect.absoluteY+this.inputItem.rect.height>Ti.Platform.displayCaps.platformHeight/Ti.Platform.displayCaps.logicalDensityFactor-this.view.height?(this.mainParentView.top=this.mainParentView.rect.y-(this.inputItem.rect.height+this.inputItem.rect.height/2),this.slidedUp=!0):Ti.API.info("## in slideUp - inputItem visible - no need to slideup");

}catch(excp){
Ti.API.info("### exception in slideUp "+excp.message);
}


},
slideDown:function(){
try{

App.missing(this.mainParentView)&&(
App.missing(this.parentWindow)?
0<App.UI.navController.getCurrentWindowRef().children.length?
this.mainParentView=App.UI.navController.getCurrentWindowRef().children[0]:

this.mainParentView=null:


0<this.parentWindow.children.length?
this.mainParentView=this.parentWindow.children[0]:

this.mainParentView=null),




App.missing(this.inputItem)||App.missing(this.mainParentView)?





Ti.API.info("### in SlideUp App.missing(this.inputItem) "+App.missing(this.inputItem)+" and App.missing(this.mainParentView) "+App.missing(this.mainParentView)):!0===this.slidedUp&&(this.mainParentView.top+=this.inputItem.rect.height+this.inputItem.rect.height/2,this.slidedUp=!1);

}catch(excp){
Ti.API.info("### exception in slideUp "+excp.message);
}

},
show:function(){
this.added||(
App.missing(this.parentWindow)?


App.UI.navController.getCurrentWindowRef().add(this.view):this.parentWindow.add(this.view),


this.slideUp(),

this.added=!0,
this.setSelection());


},
close:function(){
!0===this.added&&(
App.missing(this.parentWindow)?


App.UI.navController.getCurrentWindowRef().remove(this.view):this.parentWindow.remove(this.view),


this.slideDown(),

this.removeSelection(),
this.added=!1,
this.inputItem=null);

},
dispose:function(){
!0===this.added&&(
App.missing(this.parentWindow)?


App.UI.navController.getCurrentWindowRef().remove(this.view):this.parentWindow.remove(this.view),

this.slideDown(),
this.removeSelection(),
this.view=null,
this.added=!1,
this.parentWindow=null),



this.keypressCallback=null,
this.enterCallback=null,
this.closeCallback=null,
this.inputItem=null,
this.soundToPlay=null;

}},


module.exports=constructor;
})();