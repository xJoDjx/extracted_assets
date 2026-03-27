









var App=require("/lib/setup").App;

exports.getCenterView=function(){

















































































function showAndroidHourPicker(closeCallback,selectedHour,dialogTitle){







for(var selectedIndex=0,data=[],currentIndex=0,counter=0,
ln=24;counter<ln;counter++)
data[counter]=counter,

counter==selectedHour&&(
currentIndex=counter);var



opts={

options:data,
selectedIndex:currentIndex,
destructive:0,
title:dialogTitle},


dialog=Ti.UI.createOptionDialog(opts);






















return dialog.openAnimated=function(){function onSelectDialog(event){if(!event.cancel){var selectedIndex=event.source.selectedIndex;closeCallback&&closeCallback(selectedIndex)}}dialog.addEventListener("click",onSelectDialog),dialog.show()},dialog;

}

















































function showAndroidMinutePicker(closeCallback,selectedMinute,dialogTitle){







for(var selectedIndex=0,data=[],currentIndex=0,counter=0,
ln=60;counter<ln;counter++)
data[counter]=counter,