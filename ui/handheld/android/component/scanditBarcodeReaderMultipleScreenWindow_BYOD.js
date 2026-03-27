

exports.showBarcodeReader=function(colliLettiStartupCount,onBarcodeSuccess,onBarcodeCancel,onBarcodeFailure){







function missing(obj){
return obj===void 0||null===obj;
}var scanditsdk=null,App=require("/lib/setup").App,GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();;

try{

var permissionMgr=require("/libraries/permissionManager/permissionManager");

permissionMgr.cameraPermission(function(){

































































function onCancel(e){
missing(picker)||(

picker.stopScanning(),
window.remove(picker)),


reset(),
missing(window)||(
window.removeEventListener("open",onWindowOpen),
window.removeEventListener("androidvolup",onCancel),
window.removeEventListener("androidvoldown",onCancel),
window.close()),


window=null,
scanditsdk=null,
picker=null,

"function"==typeof onBarcodeCancel&&
onBarcodeCancel();

}

























































































































function onWindowOpen(){

reset(),


picker.startScanning();
}












function reset(){
scannedBarcodes={},
scannedBarcodesCount=0;
}




function onSuccess(e){
b_read||(



b_read=!0,



picker.pauseScanning(),



setTimeout(function(){

labelWorkingMessage.visible=!0;

var barco=GlsGeneral.IsGls2D(e.barcode);









if(""==barco&&(barco=e.barcode),labelBarcodeMessage.text="BARCODE "+barco,Ti.API.info("######### SCANDIT BYOD  Success called with barcode: "+e.barcode+" + and type "+e.symbology),!scannedBarcodes[""+e.barcode.toUpperCase()]){

Ti.API.info("######### SCANDIT BYOD barcode: "+e.barcode),

scannedBarcodes[e.barcode.toUpperCase()]=!0,
scannedBarcodesCount+=1;

var barcode=e.barcode.toUpperCase();

last_scan=barcode,

"function"==typeof onBarcodeSuccess&&(

labelStatusMessage.text="ATTENDERE PREGO...",

onBarcodeSuccess(barcode,function(info){


"close"===info.action?(

Ti.API.info("######### SCANDIT BYOD  response callback with: "+JSON.stringify(info)),

picker.stopScanning(),
reset(),
setTimeout(function(){
window.remove(picker),

window.removeEventListener("open",onWindowOpen),

window.removeEventListener("androidvolup",onCancel),
window.removeEventListener("androidvoldown",onCancel),

window.close(),

window=null,
scanditsdk=null,
picker=null;
},1e3)):



!0===info.status?(
labelStatusMessage.text="INQUADRARE IL CODICE A BARRE PER LA LETTURA",
labelCounterMessage.text="Colli letti: "+info.count,

setTimeout(function(){
labelBarcodeMessage.text="",
labelWorkingMessage.visible=!1,

picker.resumeScanning(),

b_read=!1;
},500)):(


labelStatusMessage.text=info.message,
setTimeout(function(){
labelBarcodeMessage.text="",
labelWorkingMessage.visible=!1,
labelStatusMessage.text="INQUADRARE IL CODICE A BARRE PER LA LETTURA",


b_read=!1;
},500));




}));



}else



if(Ti.API.info("######### SCANDIT BYOD  VECCHIO barcode: "+e.barcode+" last_scan "+last_scan),!1)

Ti.API.info("######### SCANDIT BYOD second read of barcode: "+e.barcode+" + and type "+e.symbology+" last_scan "+last_scan),

labelStatusMessage.text="INQUADRARE IL CODICE A BARRE PER LA LETTURA",

labelBarcodeMessage.text="",
labelWorkingMessage.visible=!1,

setTimeout(function(){


picker.resumeScanning(),

b_read=!1;
},1e3);else

{
var barcode=e.barcode.toUpperCase();

last_scan=barcode,
App.UI.notification.showMessage(window,"Codice gi\xE0 letto",function(){
labelStatusMessage.text="INQUADRARE IL CODICE A BARRE PER LA LETTURA",
labelBarcodeMessage.text="",
labelWorkingMessage.visible=!1,

setTimeout(function(){


picker.resumeScanning(),

b_read=!1;
},1e3);

});
}



},500));


}scanditsdk=require("com.mirasense.scanditsdk"),scanditsdk.appKey="AYjvV7yBKJpZGtmGnSpv6wklGVUpLf4lbS51yPh8A8LsZqfiQGmTX79/gc1WaMWckBvkQupjqbWBReYzEGsA0FNGJ+OYUI8ZAxA4aGlJvhZfeA+CgUylwTVIVcwCRtY4IjKL6xcYh7WxQOHk2zErPvTxC0uiocuoV4TpaEJOFNQg6MXrst+rJ/JkUr1tnzU324M+KFUngqqaobql/hcAL8Q1CQqQzUI79hkObGe6ygSNIgahTxbDh8rk3W1aJox5X6JYt7w/OegQ3rvwSYC/Ey4T+uOBIqQVGI4ULIQLytTKESuaicZJ9MFF2Mcd79KkVB3iMV7qOJcUbu6z4BQU5HyxWpALhgkegnndqGxQm2eKa37r3CqatZJx1IFEtWjf+UimC8Yy+dvZbv+4a2xOCq63HXwdDVnrAnZCsR+8icLgPqny6qWBkhNIP3qS+VdaKnP4fUBsgUuplKizUHRzLrGj3WU+fBDkLGJ+2z87aTmdpawRmdWaicta3GGqwLZ/20N6no9HqvkjXkO6FJ+nEnK98Uy97lUR7q9Nxe1dxu9+IJamTSvVjGNmC9rE1XZonBXu/6BOo7tHXlo9rTy/FxQqmpi0+w7n5XT/nKwb8udBqmDnw2+iybUiLSwIpXGcyiKfSMBjqMgEbKh4dodwZwFe5x6dIgjTDwM15TLhf7hrKtvOMeNKk2XFdEvu341LwMInDhbKZt04ETvNxgeFsVAx8hM5+V3I8h8D8U4n8RiAPIceOG4/jR8EK5kbr+BSqybWf948QMMEGkXZutmSeZNscOrnenfPrHkXz130KuduWVRkZ2FRj3Lpy4mwg8N4",scanditsdk.cameraFacingPreference=0;var picker=scanditsdk.createView({width:"100%",height:"100%"});picker.init(),picker.showToolBar(!0),picker.setEan13AndUpc12Enabled(!0),picker.setEan8Enabled(!0),picker.setUpceEnabled(!0),picker.setCode39Enabled(!0),picker.setCode128Enabled(!0),picker.setQrEnabled(!0),picker.setDataMatrixEnabled(!0),picker.setTorchEnabled(!1);var overlay=Ti.UI.createView({backgroundColor:"transparent",top:0,right:0,bottom:0,left:0}),cancelButton=Ti.UI.createButton({title:"CHIUDI",textAlign:"center",color:"#000",backgroundColor:"#fff",style:0,font:{fontWeight:"bold",fontSize:16},borderColor:"#000",borderRadius:10,borderWidth:1,opacity:.5,width:160,height:30,top:20,left:10});picker.setCancelCallback(onCancel),cancelButton.addEventListener("click",onCancel),overlay.add(cancelButton);var ledButton=Ti.UI.createButton({title:"LED ON",textAlign:"center",color:"#000",backgroundColor:"#fff",style:0,font:{fontWeight:"bold",fontSize:16},borderColor:"#000",borderRadius:10,borderWidth:1,opacity:.5,width:160,height:30,top:20,right:10}),useLED=!1;ledButton.addEventListener("click",function(){useLED=!useLED,picker.switchTorchOn(useLED),ledButton.title=useLED?"LED OFF":"LED ON"}),overlay.add(ledButton);var labelBarcodeMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:22},color:"white",top:70,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,text:""});overlay.add(labelBarcodeMessage);var labelWorkingMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:22},color:"white",top:130,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,visible:!1,text:"ELABORAZIONE IN CORSO"});overlay.add(labelWorkingMessage);var labelCounterMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:16},color:"white",bottom:10,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,text:"Colli letti: "+colliLettiStartupCount});overlay.add(labelCounterMessage);var labelStatusMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:18},color:"white",bottom:40,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,text:"INQUADRARE IL CODICE A BARRE PER LA LETTURA"});overlay.add(labelStatusMessage),reset();var window;window=Ti.UI.createWindow({navBarHidden:!0,orientationModes:[Ti.UI.PORTRAIT]});var mainView=Titanium.UI.createView({width:"100%",height:"100%"});mainView.add(picker),mainView.add(overlay),window.add(mainView);;window.addEventListener("open",onWindowOpen),window.addEventListener("androidvolup",onCancel),window.addEventListener("androidvoldown",onCancel);var scannedBarcodes={},scannedBarcodesCount=0,b_read=!1,last_scan="";


picker.setSuccessCallback(onSuccess),

window.open();

},function(){



alert("Non \xE8 possibile usare la app senza i necessari permessi.");
});

}catch(exception){

Ti.API.info("######### SCANDIT BYOD exception: "+JSON.stringify(exception)),


"function"==typeof onBarcodeFailure&&
onBarcodeFailure();


}
},






exports.showActivationBarcodeReader=function(onBarcodeSuccess,onBarcodeCancel,onBarcodeFailure){







function missing(obj){
return obj===void 0||null===obj;
}var scanditsdk=null,App=require("/lib/setup").App,GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();;

try{

var permissionMgr=require("/libraries/permissionManager/permissionManager");

permissionMgr.cameraPermission(function(){

































































function onCancel(e){
missing(picker)||(

picker.stopScanning(),
window.remove(picker)),


reset(),
missing(window)||(
window.removeEventListener("open",onWindowOpen),
window.removeEventListener("androidvolup",onCancel),
window.removeEventListener("androidvoldown",onCancel),
window.close()),


window=null,
scanditsdk=null,
picker=null,

"function"==typeof onBarcodeCancel&&(
onBarcodeCancel(),
GlsGeneral.WriteLog("######### showBarcodeReader - onBarcodeCancel"));

}












































































































function onWindowOpen(){

reset(),


picker.startScanning();
}












function reset(){
scannedBarcodes={},
scannedBarcodesCount=0;
}






function onSuccess(e){
if(!b_read){



b_read=!0,



picker.pauseScanning(),

labelWorkingMessage.visible=!0;

var barco=GlsGeneral.IsGls2D(e.barcode);

""==barco&&(
barco=e.barcode),



Ti.API.info("######### SCANDIT BYOD barcode: "+e.barcode),
GlsGeneral.WriteLog("######### SCANDIT BYOD barcode: "+e.barcode);

var barcode=e.barcode.toUpperCase();

"function"==typeof onBarcodeSuccess&&(

labelStatusMessage.text="ATTENDERE PREGO...",

onBarcodeSuccess(barcode,function(info){


Ti.API.info("######### SCANDIT BYOD  response callback with: "+JSON.stringify(info)),
GlsGeneral.WriteLog("######### SCANDIT BYOD  response callback with: "+JSON.stringify(info)),

picker.stopScanning(),
reset(),
setTimeout(function(){
window.remove(picker),

window.removeEventListener("open",onWindowOpen),

window.removeEventListener("androidvolup",onCancel),
window.removeEventListener("androidvoldown",onCancel),

window.close(),

window=null,
scanditsdk=null,
picker=null;
},1e3);


},function(){

labelStatusMessage.text="",
labelWorkingMessage.visible=!1,

reset(),

b_read=!1,
picker.resumeScanning();

}))}

}scanditsdk=require("com.mirasense.scanditsdk"),scanditsdk.appKey="AYjvV7yBKJpZGtmGnSpv6wklGVUpLf4lbS51yPh8A8LsZqfiQGmTX79/gc1WaMWckBvkQupjqbWBReYzEGsA0FNGJ+OYUI8ZAxA4aGlJvhZfeA+CgUylwTVIVcwCRtY4IjKL6xcYh7WxQOHk2zErPvTxC0uiocuoV4TpaEJOFNQg6MXrst+rJ/JkUr1tnzU324M+KFUngqqaobql/hcAL8Q1CQqQzUI79hkObGe6ygSNIgahTxbDh8rk3W1aJox5X6JYt7w/OegQ3rvwSYC/Ey4T+uOBIqQVGI4ULIQLytTKESuaicZJ9MFF2Mcd79KkVB3iMV7qOJcUbu6z4BQU5HyxWpALhgkegnndqGxQm2eKa37r3CqatZJx1IFEtWjf+UimC8Yy+dvZbv+4a2xOCq63HXwdDVnrAnZCsR+8icLgPqny6qWBkhNIP3qS+VdaKnP4fUBsgUuplKizUHRzLrGj3WU+fBDkLGJ+2z87aTmdpawRmdWaicta3GGqwLZ/20N6no9HqvkjXkO6FJ+nEnK98Uy97lUR7q9Nxe1dxu9+IJamTSvVjGNmC9rE1XZonBXu/6BOo7tHXlo9rTy/FxQqmpi0+w7n5XT/nKwb8udBqmDnw2+iybUiLSwIpXGcyiKfSMBjqMgEbKh4dodwZwFe5x6dIgjTDwM15TLhf7hrKtvOMeNKk2XFdEvu341LwMInDhbKZt04ETvNxgeFsVAx8hM5+V3I8h8D8U4n8RiAPIceOG4/jR8EK5kbr+BSqybWf948QMMEGkXZutmSeZNscOrnenfPrHkXz130KuduWVRkZ2FRj3Lpy4mwg8N4",scanditsdk.cameraFacingPreference=0;var picker=scanditsdk.createView({width:"100%",height:"100%"});picker.init(),picker.showToolBar(!0),picker.setEan13AndUpc12Enabled(!0),picker.setEan8Enabled(!0),picker.setUpceEnabled(!0),picker.setCode39Enabled(!0),picker.setCode128Enabled(!0),picker.setQrEnabled(!0),picker.setDataMatrixEnabled(!0),picker.setTorchEnabled(!1);var overlay=Ti.UI.createView({backgroundColor:"transparent",top:0,right:0,bottom:0,left:0}),cancelButton=Ti.UI.createButton({title:"CHIUDI",textAlign:"center",color:"#000",backgroundColor:"#fff",style:0,font:{fontWeight:"bold",fontSize:16},borderColor:"#000",borderRadius:10,borderWidth:1,opacity:.5,width:160,height:30,top:20,left:10});picker.setCancelCallback(onCancel),cancelButton.addEventListener("click",onCancel),overlay.add(cancelButton);var ledButton=Ti.UI.createButton({title:"LED ON",textAlign:"center",color:"#000",backgroundColor:"#fff",style:0,font:{fontWeight:"bold",fontSize:16},borderColor:"#000",borderRadius:10,borderWidth:1,opacity:.5,width:160,height:30,top:20,right:10}),useLED=!1;ledButton.addEventListener("click",function(){useLED=!useLED,picker.switchTorchOn(useLED),ledButton.title=useLED?"LED OFF":"LED ON"}),overlay.add(ledButton);var labelBarcodeMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:22},color:"white",top:70,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,text:""});overlay.add(labelBarcodeMessage);var labelWorkingMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:22},color:"white",top:130,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,visible:!1,text:"ELABORAZIONE IN CORSO"});overlay.add(labelWorkingMessage);var labelStatusMessage=Ti.UI.createLabel({font:{fontWeight:"bold",fontSize:18},color:"white",bottom:40,textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,text:"INQUADRARE IL CODICE A BARRE PER LA LETTURA"});overlay.add(labelStatusMessage),reset();var window;window=Ti.UI.createWindow({navBarHidden:!0,orientationModes:[Ti.UI.PORTRAIT]});var mainView=Titanium.UI.createView({width:"100%",height:"100%"});mainView.add(picker),mainView.add(overlay),window.add(mainView);;window.addEventListener("open",onWindowOpen),window.addEventListener("androidvolup",onCancel),window.addEventListener("androidvoldown",onCancel);var scannedBarcodes={},scannedBarcodesCount=0,b_read=!1,last_scan="";


picker.setSuccessCallback(onSuccess),

window.open();

},function(){



alert("Non \xE8 possibile usare la app senza i necessari permessi.");
});

}catch(exception){

Ti.API.info("######### SCANDIT BYOD exception: "+JSON.stringify(exception)),
GlsGeneral.WriteLog("######### SCANDIT BYOD exception: "+JSON.stringify(exception)),


"function"==typeof onBarcodeFailure&&
onBarcodeFailure();


}
};