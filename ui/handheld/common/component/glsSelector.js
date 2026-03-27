var App=require("/lib/setup").App;

exports.createSelector=function(descriptionTitle,descriptionTitleColor,descriptionTitleFont,callbackSelect,callbackUnselect,buttonBackgroundColorNotActive,buttonBackgroundColorActive,buttonBackgroundColor,descriptionTitleColorNoActive,descriptionTitleColorActive){var

baseView=Ti.UI.createView({
height:App.UI.settingsManager.heightConverter(50),
width:"27%",
backgroundColor:"transparent",
layout:"vertical",
zIndex:100}),


buttonView=Ti.UI.createView({
top:"5dp",
height:"60%",
width:"88%",
backgroundColor:buttonBackgroundColor,
zIndex:100});


baseView.add(buttonView);

var icon=Ti.UI.createImageView({
width:"25dp",
height:"20dp",
image:Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/check.png"});


baseView.addEventListener("click",function(){

buttonView.backgroundColor=buttonBackgroundColorActive,
lblDescription.color=descriptionTitleColorActive,

void 0!==callbackSelect&&null!==callbackSelect&&
callbackSelect();


}),

buttonView.add(icon);

var lblDescription=Ti.UI.createLabel({
top:"3dp",
width:Ti.UI.SIZE,
color:descriptionTitleColor,
font:descriptionTitleFont,
text:descriptionTitle,
textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,
verticalAlign:Ti.UI.TEXT_VERTICAL_ALIGNMENT_CENTER});














return baseView.add(lblDescription),baseView.unSelect=function(){buttonView.backgroundColor=buttonBackgroundColorNotActive,lblDescription.color=descriptionTitleColorNoActive,void 0!==callbackUnselect&&null!==callbackUnselect&&callbackUnselect()},baseView;

};