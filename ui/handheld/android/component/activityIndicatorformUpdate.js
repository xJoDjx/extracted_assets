var App=require("/lib/setup").App;

exports.getActivityIndicatorForm=function(message,data,onCancelCallback,container,timeout){























function onBack(event){

return;

_closeTimeout?(

Titanium.Android.currentActivity.finish(),
event.cancelBubble=!1):


event.cancelBubble=!0;


}var _closeTimeout=timeout,viewBaseClear=null;viewBaseClear=Ti.UI.createWindow({top:0,left:0,right:0,top:0,bottom:0,title:"",fullscreen:!0,exitOnClose:!1,backgroundColor:"transparent",keepScreenOn:!0,orientationModes:[Ti.UI.PORTRAIT]}),


viewBaseClear.addEventListener("androidback",onBack),
viewBaseClear.addEventListener("android:back",onBack);var

viewClear=Ti.UI.createView({
backgroundColor:"white",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"white",
opacity:.7}),


messageView=Titanium.UI.createView({
height:"250dp",
width:"300dp",
backgroundColor:"#172154",
borderRadius:29}),


labelMessage=Ti.UI.createLabel({
color:"white",
font:{
fontFamily:"Arial",
fontSize:26},

left:0,
right:0,
text:message,
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
top:"10dp"});


messageView.add(labelMessage);

var activityIndicator=Ti.UI.createActivityIndicator({
width:"30dp",
height:"30dp",
bottom:"10dp",
style:Ti.UI.ActivityIndicatorStyle.BIG});


















































return messageView.add(activityIndicator),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(execute){container.add(viewClear),viewBaseClear.addEventListener("open",function(){execute&&execute(viewBaseClear)}),viewBaseClear.open(),activityIndicator.show()},viewBaseClear.closeAsModal=function(){var animationOpacity=Ti.UI.createAnimation({opacity:0,duration:200}),onAnimationOpacity=function(){container.remove(viewClear),viewBaseClear.close(),viewBaseClear=null};animationOpacity.addEventListener("complete",onAnimationOpacity),viewClear.animate(animationOpacity)},viewBaseClear;

};									