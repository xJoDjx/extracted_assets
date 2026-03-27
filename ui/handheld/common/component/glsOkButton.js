var App=require("/lib/setup").App;

exports.createOkButton=function(callbackSelect,buttonBackgroundColor){var

baseView=Ti.UI.createView({
height:"40dp",
width:"27%",
backgroundColor:buttonBackgroundColor,

zIndex:1e3}),




icon=Ti.UI.createImageView({

width:"25dp",
height:"20dp",
image:App.isAndroid?Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/check@2x.png":Titanium.Filesystem.resourcesDirectory+"uiConfigs/common/check.png"});












return baseView.addEventListener("click",function(){void 0!==callbackSelect&&null!==callbackSelect&&callbackSelect()}),baseView.add(icon),baseView;

};