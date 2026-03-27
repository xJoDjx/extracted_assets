var notifierManager=function(){

};



function missing(obj){
return obj===void 0||null===obj;
};

function toastNotification(message){
var toastNotification=Ti.UI.createNotification({
top:"0dp",
height:"40dp",
width:Ti.Platform.displayCaps.platformWidth,
message:message,
duration:Ti.UI.NOTIFICATION_DURATION_LONG});


toastNotification.show();
};

notifierManager.prototype.showActivityIndicator=function(win,message,timeout){var

clearFormHelper=require("ui/handheld/android/component/activityIndicatorform"),

viewMenu=clearFormHelper.getActivityIndicatorForm(message,function(){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null);


},win,timeout);

return viewMenu;
},

notifierManager.prototype.showActivityIndicatorLongMessage=function(win,message,timeout){var

clearFormHelper=require("ui/handheld/android/component/activityIndicatorform"),

viewMenu=clearFormHelper.getActivityIndicatorFormLongMessage(message,function(){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null);


},win,timeout);

return viewMenu;
},

notifierManager.prototype.showActivityIndicatorForUpdate=function(win,message,data,timeout){var

clearFormHelper=require("ui/handheld/android/component/activityIndicatorformUpdate"),

viewMenu=clearFormHelper.getActivityIndicatorForm(message,data,function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null);

},win,timeout);

return viewMenu;
},

notifierManager.prototype.showMessage=function(win,message,onCloseCallback){var

clearFormHelper=require("ui/handheld/android/component/messageform"),

viewMenu=clearFormHelper.getMessageForm(message,function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,"black",{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"});


viewMenu.openAsModal();

},

notifierManager.prototype.showOKMessage=function(win,message,onCloseCallback){var

clearFormHelper=require("ui/handheld/android/component/messageform"),

viewMenu=clearFormHelper.getMessageOKForm(message,function(){
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),


"function"==typeof onCloseCallback&&
onCloseCallback();


},win,"black",{
fontSize:16,
fontFamily:"Arial"});


viewMenu.openAsModal();

},

notifierManager.prototype.showCustomDialog=function(win,message,onYesCallback,onNoCallback,noTitle,yesTitle,closeOnYes,closeOnNo){var

clearFormHelper=require("ui/handheld/android/component/messageform"),

viewMenu=clearFormHelper.getCustomDialogForm(message,function(){


!0===closeOnYes?(
!missing(viewMenu)&&(
viewMenu.closeAsModal(),
viewMenu=null),

"function"==typeof onYesCallback&&
onYesCallback()):



"function"==typeof onYesCallback&&

onYesCallback(function(){

missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null);


});







},function(){

!0!==closeOnNo||
missing(viewMenu)||(
viewMenu.closeAsModal(),
viewMenu=null),



"function"==typeof onNoCallback&&
onNoCallback();


},win,"black",{
fontSize:20,
fontFamily:"Arial",
fontWeight:"bold"},
noTitle,yesTitle);


viewMenu.openAsModal();

},

notifierManager.prototype.showDialog=function(win,message,onYesCallback,onNoCallback){var

clearFormHelper=require("ui/handheld/android/component/messageform"),

viewMenu=clearFormHelper.getDialogForm(message,function(){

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




},win,"black",{
fontSize:16,
fontFamily:"Arial"});



viewMenu.openAsModal();

},


notifierManager.prototype.notifyCustomMessage=function(win,message){

if("android"===Ti.Platform.name)
toastNotification(message);else
{var

notifier=require("libraries/notification/notifier"),

notifWindow=notifier.load({
top:7>parseFloat(Ti.Platform.version)?0:20,
height:40,
width:Ti.Platform.displayCaps.platformWidth,
borderRadius:0,
backgroundColor:"white",
opacity:.8,
hasImage:!1,
message:{
text:message,
color:"black",
font:{
fontSize:14,
fontFamily:"android"===Ti.Platform.name?"TheSans_B6_SemiBold":"TheSans-B6SemiBold"}},


image:{}});




notifier.show(!0,2e3,function(){

},notifWindow);
}

},

notifierManager.prototype.notifyPushMessage=function(win,messageFromPush){

if("android"===Ti.Platform.name)
toastNotification(messageFromPush);else
{var

notifier=require("libraries/notification/notifier"),

notifWindow=notifier.load({
top:7>parseFloat(Ti.Platform.version)?0:20,
height:40,
width:Ti.Platform.displayCaps.platformWidth,
borderRadius:0,
backgroundColor:"white",
opacity:.8,
hasImage:!1,
message:{
text:messageFromPush,
color:"black",
font:{
fontSize:14,
fontFamily:"android"===Ti.Platform.name?"TheSans_B6_SemiBold":"TheSans-B6SemiBold"}},


image:{}});




notifier.show(!0,2e3,function(){

},notifWindow);
}

},

exports.createNotifierManager=function(){
return new notifierManager;
};