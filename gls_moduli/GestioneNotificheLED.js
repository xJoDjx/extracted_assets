var dolphinBarcodeReader=null,


GestioneNotificheLED=function(barcodeReader){
dolphinBarcodeReader=barcodeReader;
};


GestioneNotificheLED.prototype.notifyERROR=function(){

try{

if(null==dolphinBarcodeReader)
return;

dolphinBarcodeReader.notifyERROR();

}catch(exception){

}

},

GestioneNotificheLED.prototype.notifySUCCESS=function(){

try{

if(null==dolphinBarcodeReader)
return;

dolphinBarcodeReader.notifySUCCESS();

}catch(exception){

}

},



GestioneNotificheLED.prototype.setScanningAllowed=function(mod){

try{

if(null==dolphinBarcodeReader)
return;

dolphinBarcodeReader.setScanningAllowed(mod);

}catch(exception){

}

},



exports.createGestioneNotificheLED=function(barcodeReader){
return new GestioneNotificheLED(barcodeReader);
};