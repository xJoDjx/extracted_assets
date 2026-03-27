var









App=require("/lib/setup").App,
MVC=require("/lib/mvc").MVC,
_=require("/lib/components/underscore")._,


Controller=MVC.Controller.extend(

{








init:function(win,filename,params){
this._super(win),

this.controllerFileName=filename,
this.startupParams=params,
this.restoreParameters=params,


this.windowDisposable=!1,

this.layout();

},
isDisposable:function(){

return this.windowDisposable;
},
getModuleFilename:function(){
return this.controllerFileName;
},
getStartupParameters:function(){
return this.startupParams;
},
setRestoreParameters:function(restoreParams){

this.restoreParameters=restoreParams;
},
getRestoreParameters:function(){return(

void 0!==this.restoreParameters&&null!==this.restoreParameters?
this.restoreParameters:

null);
},
setAnimationCompletedAction:function(callback){
this.animationCompletedAction=callback;

},
onAnimationCompleted:function(params){

try{
this.animationCompletedAction!==void 0&&null!==this.animationCompletedAction&&
this.animationCompletedAction(params);

}catch(excp){
Ti.API.error("[frmLetturaAssegnazioneAutistaRientriScreenWindowAnimationCompleted] Exception:"+excp);
}

},
setAnimationStartingAction:function(callback){
this.animationStartingAction=callback;

},
onAnimationStarting:function(params){

try{
this.animationStartingAction!==void 0&&null!==this.animationStartingAction&&
this.animationStartingAction(params);

}catch(excp){
Ti.API.error("[frmLetturaAssegnazioneAutistaRientriScreenWindowAnimationCompleted] Exception:"+excp);
}

},




layout:function(){



















function doNothing(){

}





function onCompleted(){
container.onAnimationCompleted();
}



function onVolume(){
Ti.API.info("######### BYOD  androidvolup or  androidvoldown "),
container.onVolume();
}var controllerRef=this,notificationEnabled=!0,_isInitializing=!1,win=this.win,p=this.startupParams,componentName=!0===App.byod_release?"/ui/handheld/android/component/frmLetturaAssegnazioneAutistaRientriView_BYOD":"/ui/handheld/android/component/frmLetturaAssegnazioneAutistaRientriView",container=require(componentName).getCenterView(p);win.add(container);;win.addEventListener("androidback",doNothing),win.addEventListener("android:back",doNothing),this.setAnimationCompletedAction(onCompleted),

!0===App.byod_release&&(
win.addEventListener("androidvolup",onVolume),
win.addEventListener("androidvoldown",onVolume)),


win.innerClose=function(){
onCloseCleanup();
},

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{

function onLoad(){

container.load();

}

function onCloseCleanup(){

container.innerClose(),

win.removeEventListener("close",onCloseCleanup),
win.removeEventListener("open",onLoad),

win.removeEventListener("androidback",doNothing),
win.removeEventListener("android:back",doNothing),

!0===App.byod_release&&(
win.removeEventListener("androidvolup",onVolume),
win.removeEventListener("androidvoldown",onVolume));


};;




win.addEventListener("close",onCloseCleanup),

win.addEventListener("open",onLoad);



}
}});


module.exports.controller=Controller;