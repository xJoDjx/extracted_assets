

var objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil();

function missing(obj){
return obj===void 0||null===obj;
};

var barcodeLetti=[];


function getBaseCodeFromMulticolloBarcode(barcode){
var base=objGlsUtil.Left(barcode,11).toLowerCase();
return base;
}



var GlsDisguidiMulticollo=function(){
barcodeLetti=[];
};


GlsDisguidiMulticollo.prototype.isBarcodeMulticolloAlreadyRead=function(barcode){




for(var bs=getBaseCodeFromMulticolloBarcode(barcode),found=!1,counter=0,ln=barcodeLetti.length;counter<ln;counter++)
if(barcodeLetti[counter]==bs){
found=!0;
break;
}


return found;
},

GlsDisguidiMulticollo.prototype.addBarcodeToAlreadyRead=function(barcode){

var found=this.isBarcodeMulticolloAlreadyRead(barcode);

if(!1==found){
var bs=getBaseCodeFromMulticolloBarcode(barcode);
barcodeLetti.push(bs);
}

return!found;

},

GlsDisguidiMulticollo.prototype.getBarcodeMulticolloAlreadyRead=function(barcode){
return barcodeLetti;
},


GlsDisguidiMulticollo.prototype.clearBarcodeMulticolloAlreadyRead=function(barcode){
barcodeLetti=[];
},




exports.createGlsDisguidiMulticollo=function(){
return new GlsDisguidiMulticollo;
};