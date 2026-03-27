
var messageWin,messageView,messageLabel,messageIcon;


exports.load=function(params){



















































return messageWin=params.width?Titanium.UI.createWindow({orientationModes:[Ti.UI.PORTRAIT],navBarHidden:!0,tabBarHidden:!0,top:params.top,height:params.height,width:params.width,borderRadius:params.borderRadius,touchEnabled:!1,statusBarStyle:"android"===Ti.Platform.osname?0:7>parseFloat(Ti.Platform.version)?Titanium.UI.iPhone.StatusBar.DEFAULT:Titanium.UI.iOS.StatusBar.LIGHT_CONTENT}):Titanium.UI.createWindow({orientationModes:[Ti.UI.PORTRAIT],navBarHidden:!0,tabBarHidden:!0,top:params.top,left:params.left,right:params.right,height:params.height,borderRadius:params.borderRadius,touchEnabled:!1,statusBarStyle:"android"===Ti.Platform.osname?0:7>parseFloat(Ti.Platform.version)?Titanium.UI.iPhone.StatusBar.DEFAULT:Titanium.UI.iOS.StatusBar.LIGHT_CONTENT}),messageView=Titanium.UI.createView({height:params.height,width:params.width,borderRadius:params.borderRadius,backgroundColor:params.backgroundColor,opacity:params.opacity,touchEnabled:!1}),messageLabel=Titanium.UI.createLabel(params.message),params.hasImage&&(messageIcon=Titanium.UI.createImageView(params.image)),messageWin.add(messageView),params.hasImage&&messageWin.add(messageIcon),messageWin.add(messageLabel),messageWin;
},


exports.show=function(automaticClosure,duration,callback,messageWindow){var

_duration=duration||5e3,

_automaticClosure=automaticClosure||!0;


messageWindow.transform=Ti.UI.create2DMatrix().scale(.001);


var scaleInTransform=Ti.UI.create2DMatrix();
scaleInTransform=scaleInTransform.scale(1);

var scaleIn=Titanium.UI.createAnimation();








































return scaleIn.transform=scaleInTransform,scaleIn.duration=250,null!==messageWindow&&(messageWindow.animate(scaleIn),messageWindow.open(),_automaticClosure&&setTimeout(function(){var scaleOutTransform=Ti.UI.create2DMatrix();scaleOutTransform=scaleOutTransform.scale(.001);var scaleOut=Titanium.UI.createAnimation();scaleOut.transform=scaleOutTransform,scaleOut.duration=250,messageWindow.animate(scaleOut),scaleOut.addEventListener("complete",function(){messageWindow.close(),messageWindow=null,callback&&callback()})},_duration)),exports;
},

exports.changeMessage=function(message){

var msg=message||"";




return messageLabel.text=msg,exports;

},


exports.hide=function(messageWindow){

var scaleOutTransform=Ti.UI.create2DMatrix();
scaleOutTransform=scaleOutTransform.scale(.001);

var scaleOut=Titanium.UI.createAnimation();














return scaleOut.transform=scaleOutTransform,scaleOut.duration=250,messageWindow.animate(scaleOut),scaleOut.addEventListener("complete",function(){messageWindow.close(),messageWindow=null}),exports;
};