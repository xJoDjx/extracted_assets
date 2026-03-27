var










that,App=require("/lib/setup").App,NavigationController=function(){this.windowStack=[],this.openParams=null},


prev_window_closeDelay=400,
fadingAnimationDelay=200,
slidingDuration=300,

androidClosureTimeout=300,

slidingDurationHomeLeftRight=300,
slidingDurationCurrentLeftRight=300,

debugOn=!1;



NavigationController.prototype.ANIMATION_MODE_FADE=0,

NavigationController.prototype.ANIMATION_MODE_SLIDE=1,






NavigationController.prototype.createHome=function(windowToOpen,windowController,animationMode){

debugOn&&
Ti.API.info("[NAVIGATION][CREATE] Stack length before create new window: "+this.windowStack.length),

debugOn&&
Ti.API.info("[NAVIGATION][CREATE] Available Memory before creating:"+Titanium.Platform.availableMemory);var

currentWindow=null,


currentWindowForAnimation=null;



if(!(0<this.getCurrentLength()))



























return this.windowStack.push({windowRef:windowToOpen,controllerRef:windowController}),void 0!==windowController.onAnimationCompleted&&null!==windowController.onAnimationCompleted&&windowController.onAnimationCompleted(),debugOn&&Ti.API.info("[NAVIGATION][OPEN] New Window placed into the stack: "+windowController.getModuleFilename()),debugOn&&Ti.API.info("[NAVIGATION][OPEN] Available Memory after opening:"+Titanium.Platform.availableMemory),windowToOpen;
},






NavigationController.prototype.open=function(windowToOpen,windowController,animationMode){

debugOn&&
Ti.API.info("[NAVIGATION][OPEN] Stack length before open new window: "+this.windowStack.length),

debugOn&&
Ti.API.info("[NAVIGATION][OPEN] Available Memory before opening:"+Titanium.Platform.availableMemory);var

currentWindow=null,


currentWindowForAnimation=null;

















if(0<this.getCurrentLength()&&this.getCurrentWindow().controllerRef.isDisposable()?(currentWindow=this.getCurrentWindow(),debugOn&&Ti.API.info("[NAVIGATION][OPEN] Current Window is disposable: "+currentWindow.controllerRef.getModuleFilename())):0<this.getCurrentLength()&&(currentWindowForAnimation=this.getCurrentWindow()),that=this,0===this.windowStack.length){
if("android"===Ti.Platform.osname)

this.openParams?

windowToOpen.open(this.openParams):



windowToOpen.open(),


void 0!==windowController.onAnimationStarting&&null!==windowController.onAnimationStarting&&

windowController.onAnimationStarting(),



void 0!==windowController.onAnimationCompleted&&null!==windowController.onAnimationCompleted&&

windowController.onAnimationCompleted();else



{









function onFading(){



try{
"android"!==Titanium.Platform.osname.toLowerCase()&&
windowOpenAnimation.removeEventListener("complete",onFading);
}catch(exception){
Ti.API.error("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==windowController.onAnimationCompleted&&null!==windowController.onAnimationCompleted&&

windowController.onAnimationCompleted();


}windowToOpen.opacity=.2;var windowOpenAnimation=Ti.UI.createAnimation({opacity:1,duration:600});


windowOpenAnimation.addEventListener("complete",onFading),

void 0!==windowToOpen.onAnimationStarting&&null!==windowToOpen.onAnimationStarting&&

windowToOpen.onAnimationStarting(),



windowToOpen.open(windowOpenAnimation);

}}else



if("android"===Ti.Platform.osname){

void 0!==windowToOpen.onAnimationStarting&&null!==windowToOpen.onAnimationStarting&&

windowToOpen.onAnimationStarting(),





windowToOpen.open();
















var that=this;

setTimeout(function(){
clearWindow(currentWindow,that);
},androidClosureTimeout),



void 0!==windowController.onAnimationCompleted&&null!==windowController.onAnimationCompleted&&

windowController.onAnimationCompleted();



}else


if(animationMode===this.ANIMATION_MODE_FADE){








function onFading(){

try{
"android"!==Titanium.Platform.osname.toLowerCase()&&
windowOpenAnimation.removeEventListener("complete",onFading);
}catch(exception){
Ti.API.error("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==windowController.onAnimationCompleted&&null!==windowController.onAnimationCompleted&&

windowController.onAnimationCompleted();


var that=this;
clearWindow(currentWindow,that);

}windowToOpen.opacity=.2;var windowOpenAnimation=Ti.UI.createAnimation({opacity:1,duration:fadingAnimationDelay});


windowOpenAnimation.addEventListener("complete",onFading),

void 0!==windowToOpen.onAnimationStarting&&null!==windowToOpen.onAnimationStarting&&

windowToOpen.onAnimationStarting(),



windowToOpen.open(),

windowToOpen.animate(windowOpenAnimation);

}else{


var windowOpenAnimationLeftRight;

null===currentWindow?











null!==currentWindowForAnimation&&(

windowOpenAnimationLeftRight=Ti.UI.createAnimation({
left:-1*Titanium.Platform.displayCaps.platformWidth,
right:0,
duration:slidingDuration}),


currentWindowForAnimation.windowRef.top=0,

currentWindowForAnimation.windowRef.width=Titanium.Platform.displayCaps.platformWidth):(windowOpenAnimationLeftRight=Ti.UI.createAnimation({left:-1*Titanium.Platform.displayCaps.platformWidth,right:0,duration:slidingDuration}),currentWindow.windowRef.top=0,currentWindow.windowRef.width=Titanium.Platform.displayCaps.platformWidth);




var windowOpenAnimationNew=Ti.UI.createAnimation({
left:0,
right:0,
opacity:1,
duration:slidingDuration});


windowToOpen.top=0,

windowToOpen.width=Titanium.Platform.displayCaps.platformWidth,
windowToOpen.left=Titanium.Platform.displayCaps.platformWidth,
windowToOpen.opacity=1;

var f_Complete_OpenLeftNew=function(){

try{
"android"!==Titanium.Platform.osname.toLowerCase()&&
windowOpenAnimationNew.removeEventListener("complete",f_Complete_OpenLeftNew);
}catch(exception){
Ti.API.debug("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==windowController.onAnimationCompleted&&null!==windowController.onAnimationCompleted&&

windowController.onAnimationCompleted();



};













if(windowOpenAnimationNew.addEventListener("complete",f_Complete_OpenLeftNew),void 0!==windowToOpen.onAnimationStarting&&null!==windowToOpen.onAnimationStarting&&windowToOpen.onAnimationStarting(),windowToOpen.open(),windowToOpen.animate(windowOpenAnimationNew),null!==currentWindow){var

that=this,
onSlideOutCompleted=function(){
windowOpenAnimationLeftRight.removeEventListener("complete",onSlideOutCompleted),

clearWindow(currentWindow,that);
};

windowOpenAnimationLeftRight.addEventListener("complete",onSlideOutCompleted),

currentWindow.windowRef.animate(windowOpenAnimationLeftRight);

}else null!==currentWindowForAnimation&&
currentWindowForAnimation.windowRef.animate(windowOpenAnimationLeftRight);


}







this.windowStack.push({
windowRef:windowToOpen,
controllerRef:windowController}),


debugOn&&
Ti.API.info("[NAVIGATION][OPEN] New Window placed into the stack: "+windowController.getModuleFilename()),

debugOn&&
Ti.API.info("[NAVIGATION][OPEN] Available Memory after opening:"+Titanium.Platform.availableMemory);

};

function clearWindow(windowToClear,that){
windowToClear&&null!==windowToClear.windowRef&&(

debugOn&&
Ti.API.info("[NAVIGATION][OPEN] Current Window is disposable and now we can close it: "+windowToClear.controllerRef.getModuleFilename()),

null!==windowToClear.windowRef&&(
windowToClear.windowRef.close&&
windowToClear.windowRef.close(),

windowToClear.windowRef=null),


windowToClear.moduleFilename=windowToClear.controllerRef.getModuleFilename(),
windowToClear.params=windowToClear.controllerRef.getStartupParameters?windowToClear.controllerRef.getStartupParameters():"{}",
windowToClear.restoreParams=windowToClear.controllerRef.getRestoreParameters?windowToClear.controllerRef.getRestoreParameters():"{}",
windowToClear.isDisposable=!0,


null!==windowToClear.controllerRef.win&&
windowToClear.controllerRef.win.close&&
windowToClear.controllerRef.win.close(),


windowToClear.controllerRef.win=null,
windowToClear.controllerRef=null,

debugOn&&
Ti.API.info("[NAVIGATION][OPEN] Current Window has been closed"),

debugOn&&
Ti.API.info("[NAVIGATION][OPEN] Stack length: "+that.windowStack.length));


}





NavigationController.prototype.home=function(animationMode){
this.goPosition(0,animationMode);
},





NavigationController.prototype.goBack=function(step,animationMode){
this.goPosition(this.windowStack.length-1-step,animationMode);
},

NavigationController.prototype.goPosition=function(page,animationMode){

var l=this.windowStack.length;




if(debugOn&&Ti.API.info("[NAVIGATION][GOPOSITION] Required opening window: "+page),!(0>page||page>=l-1)){var






baseWin,requiredWindow=this.windowStack[page],


currentWindow=null;












if(0<this.getCurrentLength()&&(currentWindow=this.getCurrentWindow(),debugOn&&Ti.API.info("[NAVIGATION][GOPOSITION] Current Window is disposable: "+currentWindow.controllerRef.getModuleFilename())),0<this.windowStack.length&&null!==requiredWindow&&null===requiredWindow.controllerRef&&null===requiredWindow.windowRef&&
!0===requiredWindow.isDisposable){



baseWin=App.createBaseControllerWindow();

var baseController=App.createController(requiredWindow.moduleFilename,baseWin,{
params:null===requiredWindow.params?null:requiredWindow.params.params,
restoreParams:null===requiredWindow.restoreParams?null:requiredWindow.restoreParams.restoreParams});










if(requiredWindow.windowRef=baseWin,requiredWindow.controllerRef=null,requiredWindow.controllerRef=baseController,debugOn&&Ti.API.info("***** NUMERO WINDOW IN STACK: "+this.windowStack.length),App.isAndroid){

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Opening window in Android platform."),

void 0!==baseWin.onAnimationStarting&&null!==baseWin.onAnimationStarting&&
baseWin.onAnimationStarting(),




baseWin.open();













var thatA=this;

setTimeout(function(){
clearWindowStack(currentWindow,page,thatA,l);
},androidClosureTimeout),

void 0!==baseController.onAnimationCompleted&&null!==baseController.onAnimationCompleted&&

baseController.onAnimationCompleted();



}else




if(debugOn&&Ti.API.info("[NAVIGATION][GOPOSITION] Opening window in IOS platform."),2<this.windowStack.length&&0<page){

if(animationMode===this.ANIMATION_MODE_FADE){









function onFading(){

try{
"android"!==Titanium.Platform.osname.toLowerCase()&&
windowOpenAnimation.removeEventListener("complete",onFading);
}catch(exception){
Ti.API.error("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==baseController.onAnimationCompleted&&null!==baseController.onAnimationCompleted&&

baseController.onAnimationCompleted(),





clearWindowStack(currentWindow,page,thatA,l);

}baseWin.opacity=.2;var windowOpenAnimation=Ti.UI.createAnimation({opacity:1,duration:fadingAnimationDelay}),thatA=this;


windowOpenAnimation.addEventListener("complete",onFading),

void 0!==baseWin.onAnimationStarting&&null!==baseWin.onAnimationStarting&&

baseWin.onAnimationStarting(),



baseWin.open(),
baseWin.animate(windowOpenAnimation);

}else{


var windowOpenAnimationRightLeft;

if(null!==currentWindow){

windowOpenAnimationRightLeft=Ti.UI.createAnimation({
left:Titanium.Platform.displayCaps.platformWidth,
width:Titanium.Platform.displayCaps.platformWidth,
right:2*Titanium.Platform.displayCaps.platformWidth,
curve:Ti.UI.ANIMATION_CURVE_EASE_LINEAR,
duration:300}),


currentWindow.windowRef.top=0,

currentWindow.windowRef.width=Titanium.Platform.displayCaps.platformWidth;var
thatA=this,
animCompleted=function(){
try{
windowOpenAnimationRightLeft.removeEventListener("complete",animCompleted);
}catch(exception){

}



clearWindowStack(currentWindow,page,thatA,l);
};

windowOpenAnimationRightLeft.addEventListener("complete",animCompleted);
}

var windowOpenAnimationLeftRight=Ti.UI.createAnimation({
left:0,
right:0,
curve:Ti.UI.ANIMATION_CURVE_EASE_LINEAR,
duration:300});


baseWin.top=0,

baseWin.width=Titanium.Platform.displayCaps.platformWidth,
baseWin.right=Titanium.Platform.displayCaps.platformWidth,
baseWin.left=-1*Titanium.Platform.displayCaps.platformWidth;var

f_CompleteN=function(){
try{
"android"!==Titanium.Platform.osname.toLowerCase()&&(
windowOpenAnimationLeftRight.removeEventListener("complete",f_CompleteN),
windowOpenAnimationLeftRight.removeEventListener("start",f_onStart));

}catch(exception){
Ti.API.debug("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==baseController.onAnimationCompleted&&null!==baseController.onAnimationCompleted&&

baseController.onAnimationCompleted();


},

f_onStart=function(){
null!==currentWindow&&

currentWindow.windowRef.animate(windowOpenAnimationRightLeft);


};


windowOpenAnimationLeftRight.addEventListener("complete",f_CompleteN),

void 0!==baseWin.onAnimationStarting&&null!==baseWin.onAnimationStarting&&

baseWin.onAnimationStarting(),



baseWin.open(),

baseWin.animate(windowOpenAnimationLeftRight),

currentWindow.windowRef.animate(windowOpenAnimationRightLeft);

}}else





if(animationMode===this.ANIMATION_MODE_FADE){








function onFading(){

try{
"android"!==Titanium.Platform.osname.toLowerCase()&&
windowOpenAnimation.removeEventListener("complete",onFading);
}catch(exception){
Ti.API.error("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==baseController.onAnimationCompleted&&null!==baseController.onAnimationCompleted&&

baseController.onAnimationCompleted(),





clearWindowStack(currentWindow,page,thatA,l);
}baseWin.opacity=.2;var windowOpenAnimation=Ti.UI.createAnimation({opacity:1,duration:600}),thatA=this;


windowOpenAnimation.addEventListener("complete",onFading),

void 0!==baseWin.onAnimationStarting&&null!==baseWin.onAnimationStarting&&

baseWin.onAnimationStarting(),



baseWin.open(),
baseWin.animate(windowOpenAnimation);

}else{


var windowOpenAnimationRightLeft;

if(null!==currentWindow&&null!==currentWindow.windowRef){

windowOpenAnimationRightLeft=Ti.UI.createAnimation({
left:Titanium.Platform.displayCaps.platformWidth,
right:2*Titanium.Platform.displayCaps.platformWidth,
width:Titanium.Platform.displayCaps.platformWidth,
curve:Ti.UI.ANIMATION_CURVE_EASE_LINEAR,
duration:300}),


currentWindow.windowRef.top=0,

currentWindow.windowRef.width=Titanium.Platform.displayCaps.platformWidth;var
thatA=this,
animCompleted=function(){
try{
windowOpenAnimationRightLeft.removeEventListener("complete",animCompleted);
}catch(exception){

}



clearWindowStack(currentWindow,page,thatA,l);
};

windowOpenAnimationRightLeft.addEventListener("complete",animCompleted);
}

var windowOpenAnimationLeftRight=Ti.UI.createAnimation({
left:0,
right:0,
curve:Ti.UI.ANIMATION_CURVE_EASE_LINEAR,
duration:300});


baseWin.top=0,

baseWin.width=Titanium.Platform.displayCaps.platformWidth,
baseWin.left=-1*Titanium.Platform.displayCaps.platformWidth;var

f_CompleteN=function(){
try{
"android"!==Titanium.Platform.osname.toLowerCase()&&(
windowOpenAnimationLeftRight.removeEventListener("complete",f_CompleteN),
windowOpenAnimationLeftRight.removeEventListener("start",f_onStart));

}catch(exception){
Ti.API.debug("Errore durante la rimozione event listener: "+exception.message);
}

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Animation completed for new window."),

void 0!==baseController.onAnimationCompleted&&null!==baseController.onAnimationCompleted&&

baseController.onAnimationCompleted();



},

f_onStart=function(){
null!==currentWindow.windowRef&&

currentWindow.windowRef.animate(windowOpenAnimationRightLeft);


};



windowOpenAnimationLeftRight.addEventListener("complete",f_CompleteN),

void 0!==baseWin.onAnimationStarting&&null!==baseWin.onAnimationStarting&&

baseWin.onAnimationStarting(),



baseWin.open(),

baseWin.animate(windowOpenAnimationLeftRight),

null!==currentWindow&&null!==currentWindow.windowRef&&
currentWindow.windowRef.animate(windowOpenAnimationRightLeft);


}




}else if(0<this.windowStack.length&&null!==requiredWindow&&null!==requiredWindow.windowRef)
















if(void 0!==requiredWindow.controllerRef.onAnimationBeforeReshowAction&&null!==requiredWindow.controllerRef.onAnimationBeforeReshowAction&&requiredWindow.controllerRef.onAnimationBeforeReshowAction(),App.isAndroid){









if(debugOn&&Ti.API.info("[NAVIGATION][GOPOSITION] Going to non disposable window in Android platform."),2===this.windowStack.length){

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Going to non disposable window in Android platform with 2 window in stack."),















requiredWindow.windowRef.open();


var thatA=this;
setTimeout(function(){
clearWindowStack(currentWindow,page,thatA,l);
},androidClosureTimeout);

}else if(2<this.windowStack.length){

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Going to non disposable window in Android platform with "+this.windowStack.length+" windows in stack."),







requiredWindow.windowRef.open();




var thatA=this;

setTimeout(function(){

clearWindowStack(currentWindow,page,thatA,l);
},androidClosureTimeout);
}



void 0!==requiredWindow.controllerRef.onAnimationCompleted&&null!==requiredWindow.controllerRef.onAnimationCompleted&&

requiredWindow.controllerRef.onAnimationCompleted();



}else




if(debugOn&&Ti.API.info("[NAVIGATION][GOPOSITION] Animate existing window"),animationMode===this.ANIMATION_MODE_FADE){


var windowOpenAnimationRightLeft;

if(null!==currentWindow){

windowOpenAnimationRightLeft=Ti.UI.createAnimation({
left:Titanium.Platform.displayCaps.platformWidth,
right:2*Titanium.Platform.displayCaps.platformWidth,
width:Titanium.Platform.displayCaps.platformWidth,
duration:300}),


currentWindow.windowRef.top=0,

currentWindow.windowRef.width=Titanium.Platform.displayCaps.platformWidth;var
thatA=this,
animCompleted=function(){
try{
windowOpenAnimationRightLeft.removeEventListener("complete",animCompleted);
}catch(exception){

}



clearWindowStack(currentWindow,page,thatA,l);
};

windowOpenAnimationRightLeft.addEventListener("complete",animCompleted);
}

requiredWindow.windowRef.opacity=.2;var

windowOpenAnimation=Ti.UI.createAnimation({
opacity:1,
duration:600}),


f_completedFade=function(){
try{
"android"!==Titanium.Platform.osname.toLowerCase()&&
windowOpenAnimation.removeEventListener("complete",f_completedFade);
}catch(exception){
Ti.API.debug("Errore durante la rimozione event listener: "+exception.message);
}

void 0!==requiredWindow.controllerRef.onAnimationCompleted&&null!==requiredWindow.controllerRef.onAnimationCompleted&&

requiredWindow.controllerRef.onAnimationCompleted();







};

windowOpenAnimation.addEventListener("complete",f_completedFade),

void 0!==requiredWindow.controllerRef.onAnimationStarting&&null!==requiredWindow.controllerRef.onAnimationStarting&&

requiredWindow.controllerRef.onAnimationStarting(),



requiredWindow.windowRef.animate(windowOpenAnimation),

null!==currentWindow&&

currentWindow.windowRef.animate(windowOpenAnimationRightLeft);



}else{


var windowOpenAnimationRightLeft;

if(null!==currentWindow){

debugOn&&
Ti.API.info("@@@@ currenWindow is not null"),

windowOpenAnimationRightLeft=Ti.UI.createAnimation({
left:App.screen.width,
right:2*App.screen.width,
width:App.screen.width,
height:App.screen.height,
duration:slidingDurationCurrentLeftRight}),


currentWindow.windowRef.top=0,
currentWindow.windowRef.width=App.screen.width,

currentWindow.windowRef.height=App.screen.height;var


thatA=this,

animCompleted=function(){
try{
windowOpenAnimationRightLeft.removeEventListener("complete",animCompleted);
}catch(exception){

}

debugOn&&
Ti.API.info("@@@@ before clearWindowStack"),



clearWindowStack(currentWindow,page,thatA,l);
};

windowOpenAnimationRightLeft.addEventListener("complete",animCompleted);
}

var windowOpenAnimationLeftRight=Ti.UI.createAnimation({
left:0,
right:0,
zIndex:1,
duration:slidingDurationHomeLeftRight});


null!==requiredWindow&&(



requiredWindow.windowRef.width=App.screen.width,

requiredWindow.windowRef.right=App.screen.width-5,

requiredWindow.windowRef.left=-1*App.screen.width);var







f_CompleteN=function(){
try{
"android"!==Titanium.Platform.osname.toLowerCase()&&(
windowOpenAnimationLeftRight.removeEventListener("complete",f_CompleteN),
windowOpenAnimationLeftRight.removeEventListener("start",f_onStart));

}catch(exception){
Ti.API.debug("Errore durante la rimozione event listener: "+exception.message);
}

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] ** Animation completed for required existing window."),





void 0!==requiredWindow.controllerRef.onAnimationCompleted&&null!==requiredWindow.controllerRef.onAnimationCompleted&&

requiredWindow.controllerRef.onAnimationCompleted();



},

f_onStart=function(){

null!==currentWindow&&





currentWindow.windowRef.animate(windowOpenAnimationRightLeft);


};

windowOpenAnimationLeftRight.addEventListener("start",f_onStart),

windowOpenAnimationLeftRight.addEventListener("complete",f_CompleteN),

void 0!==requiredWindow.controllerRef.onAnimationStarting&&null!==requiredWindow.controllerRef.onAnimationStarting&&

requiredWindow.controllerRef.onAnimationStarting(),



requiredWindow.windowRef.animate(windowOpenAnimationLeftRight);

}}





};

function clearWindowStack(currentWindow,page,that,l){



for(var windows=that.windowStack.concat([]),i=page+1;i<l;i++)
debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Closing window:"+i),

windows[i]&&

null!==windows[i].windowRef&&(

windows[i].windowRef.close(),
windows[i].windowRef=null,

null!==windows[i].controllerRef.win&&(
windows[i].controllerRef.win.close(),
windows[i].controllerRef.win=null,
windows[i].controllerRef=null),

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Closed window:"+i)),




void 0===windows[i]||null===windows[i]||(

windows[i].windowRef=null,
windows[i].controllerRef=null,

windows[i]=null);




currentWindow=null,

that.windowStack.splice(page+1,l-page-1),

debugOn&&
Ti.API.info("Windows in stack: "+that.windowStack.length),

debugOn&&
Ti.API.info("[NAVIGATION][GOPOSITION] Available Memory:"+Titanium.Platform.availableMemory);
};






NavigationController.prototype.setOpenParams=function(openParams){
this.openParams=openParams;
},




NavigationController.prototype.closeAll=function(){





for(var windows=this.windowStack.concat([]),l=windows.length,i=0;i<l;i++)

this.windowStack[i].windowRef&&(

windows[i].windowRef.close&&
windows[i].windowRef.close(),

windows[i].windowRef=null,

null!==windows[i].controllerRef.win&&(

windows[i].controllerRef.win.close&&
windows[i].controllerRef.win.close(),

windows[i].controllerRef.win=null,
windows[i].controllerRef=null),


windows[i]=null);




this.windowStack=[],
this.openParams=null;

},





NavigationController.prototype.clearWindowStack=function(){





for(var windows=this.windowStack.concat([]),l=windows.length,i=0;i<l;i++)

this.windowStack[i].windowRef&&(



windows[i].windowRef=null,

null!==windows[i].controllerRef.win&&(

windows[i].controllerRef.win=null,
windows[i].controllerRef=null),


windows[i]=null);




this.windowStack=[],
this.openParams=null;
},





NavigationController.prototype.closeAllButNotLast=function(){





for(var windows=this.windowStack.concat([]),l=windows.length-1,i=0;i<l;i++)

this.windowStack[i].windowRef&&(

windows[i].windowRef.close&&
windows[i].windowRef.close(),

windows[i].windowRef=null,

null!==windows[i].controllerRef.win&&(
windows[i].controllerRef.win.close&&
windows[i].controllerRef.win.close(),

windows[i].controllerRef.win=null,
windows[i].controllerRef=null),


windows[i]=null);




this.windowStack=[],
this.openParams=null;

},





NavigationController.prototype.getCurrentLength=function(){
return this.windowStack.length;
},





NavigationController.prototype.getCurrentWindow=function(){return(

0<this.windowStack.length?
this.windowStack[this.windowStack.length-1]:

null);

},






NavigationController.prototype.getCurrentWindowRef=function(){

var currentWindow=this.getCurrentWindow();

return currentWindow.windowRef;
},






NavigationController.prototype.clearCurrentWindow=function(){var

currentWindow=this.getCurrentWindow(),

that=this;

clearWindow(currentWindow,that);

},






NavigationController.prototype.getWindow=function(winObject){

var l=this.windowStack.length;

if(0<l){



for(var winToReturn=null,counter=0;counter<l;counter++){
this.windowStack[counter].windowRef===winObject&&(
winToReturn=this.windowStack[counter]);
break;
}

return winToReturn;
}
return null;
},



exports.createNavigation=function(){
return new NavigationController;
};