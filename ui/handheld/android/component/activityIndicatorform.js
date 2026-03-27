var App=require("/lib/setup").App;

exports.getActivityIndicatorForm=function(message,onCancelCallback,container,timeout){


































function onBack(event){

return;

_closeTimeout?(

Titanium.Android.currentActivity.finish(),
event.cancelBubble=!1):


event.cancelBubble=!0;



}var _closeTimeout=timeout,viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],

viewBaseClear.addEventListener("androidback",onBack),
viewBaseClear.addEventListener("android:back",onBack);var

viewClear=Ti.UI.createView({
backgroundColor:"white",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"white",
opacity:.7}),


messageView=Titanium.UI.createView({
height:"120dp",
width:"240dp",
backgroundColor:"#172154",
borderRadius:29}),


labelMessage=Ti.UI.createLabel({
color:"white",
font:{
fontFamily:"Arial",
fontSize:26},

text:message,
top:"10dp"});


messageView.add(labelMessage);

var activityIndicator=Ti.UI.createActivityIndicator({
width:"30dp",
height:"30dp",
bottom:"10dp",
style:Ti.UI.ActivityIndicatorStyle.BIG});


























































return messageView.add(activityIndicator),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(execute){container.add(viewClear),viewBaseClear.open(),activityIndicator.show(),execute&&execute()},viewBaseClear.closeAsModal=function(){var animationOpacity=Ti.UI.createAnimation({opacity:0,duration:200}),onAnimationOpacity=function(){container.remove(viewClear),viewBaseClear.close(),viewBaseClear=null};animationOpacity.addEventListener("complete",onAnimationOpacity),viewClear.animate(animationOpacity)},viewBaseClear;

},

exports.getActivityIndicatorFormLongMessage=function(message,onCancelCallback,container,timeout){







function onBack(event){

return;

_closeTimeout?(

Titanium.Android.currentActivity.finish(),
event.cancelBubble=!1):


event.cancelBubble=!0;



}var _closeTimeout=timeout,viewBaseClear=App.createBaseControllerWindow();viewBaseClear.backgroundColor="transparent",viewBaseClear.orientationModes=[Ti.UI.PORTRAIT],

viewBaseClear.addEventListener("androidback",onBack),
viewBaseClear.addEventListener("android:back",onBack);var

viewClear=Ti.UI.createView({
backgroundColor:"white",
opacity:0}),


viewContainer=Ti.UI.createView({
backgroundColor:"white",
opacity:.7}),


messageView=Titanium.UI.createView({
height:"40%",
width:"90%",
backgroundColor:"#172154",
borderRadius:29}),


labelMessage=Ti.UI.createLabel({
color:"white",
font:{
fontFamily:"Arial",
fontSize:24},

text:message,
top:"10dp"});


labelMessage.textAlign=Ti.UI.TEXT_ALIGNMENT_CENTER,

messageView.add(labelMessage);

var activityIndicator=Ti.UI.createActivityIndicator({
width:"30dp",
height:"30dp",
bottom:"10dp",
style:Ti.UI.ActivityIndicatorStyle.BIG});











































return messageView.add(activityIndicator),viewBaseClear.add(viewContainer),viewBaseClear.add(messageView),viewBaseClear.openAsModal=function(execute){container.add(viewClear),viewBaseClear.open(),activityIndicator.show(),execute&&execute()},viewBaseClear.closeAsModal=function(){var animationOpacity=Ti.UI.createAnimation({opacity:0,duration:200}),onAnimationOpacity=function(){container.remove(viewClear),viewBaseClear.close(),viewBaseClear=null};animationOpacity.addEventListener("complete",onAnimationOpacity),viewClear.animate(animationOpacity)},viewBaseClear;

};