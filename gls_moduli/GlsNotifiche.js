var dolphinBarcodeReader=null;


function GlsNotifiche(barcodeReader){
dolphinBarcodeReader=barcodeReader;
}


GlsNotifiche.prototype.notifyERROR=function(){

try{

dolphinBarcodeReader.notifyERROR();

}catch(exception){

}

},


GlsNotifiche.prototype.notifySUCCESS=function(){

try{

dolphinBarcodeReader.notifySUCCESS();

}catch(exception){

}

},



GlsNotifiche.prototype.setScanningAllowed=function(mod){

try{

dolphinBarcodeReader.setScanningAllowed(mod);

}catch(exception){

}

},



exports.getGlsNotifiche=function(barcodeReader){
return GlsNotifiche(barcodeReader);
};