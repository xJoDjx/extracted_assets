var GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),

code="",




GlsInfo2DBarcode=function(){
};


GlsInfo2DBarcode.prototype.IsGls2D=function(sCodice){




if(Ti.API.info("****** Barcode 2D: "+sCodice),"!*"!=GlsUtil.Mid(sCodice,1,2))

return Ti.API.info("****** Barcode 2D SENZA IDENTIFICATORE GLS !!"),"";


var barcode=GlsUtil.Mid(sCodice,5,18);

return Ti.API.info("****** Barcode estratto da barcode 2D: "+barcode),barcode;
};


function FlagB2B_B2C(){
var FlagB2B_B2C=GlsUtil.Mid(code,52,1);

"A"==FlagB2B_B2C?
FlagB2B_B2C="azienda":
""==FlagB2B_B2C&&(
FlagB2B_B2C="privato");

var values=["Destinatario B2B_B2C",FlagB2B_B2C];
return values;
};

function RiferimentoCliente(){var
RiferimentoCliente=GlsUtil.Mid(code,63,30),
values=["Riferimento Cliente",RiferimentoCliente];
return values;
};

function TipoAgevolazionePesoVolume(){
var TipoAgevolazionePesoVolume=GlsUtil.Mid(code,51,1);

"F"==TipoAgevolazionePesoVolume?
TipoAgevolazionePesoVolume="1:100":
"E"==TipoAgevolazionePesoVolume?
TipoAgevolazionePesoVolume="1:150":
"D"==TipoAgevolazionePesoVolume?
TipoAgevolazionePesoVolume="1:167":
"C"==TipoAgevolazionePesoVolume?
TipoAgevolazionePesoVolume="1:200":
"B"==TipoAgevolazionePesoVolume?
TipoAgevolazionePesoVolume="1:250":
"A"==TipoAgevolazionePesoVolume&&(
TipoAgevolazionePesoVolume="1:300");

var values=["Agevolazione PW",TipoAgevolazionePesoVolume];
return values;
};










GlsInfo2DBarcode.prototype.getInfo2DBarcode=function(sCodice){
code=sCodice;

var InfoBarcode2D=[
TipoAgevolazionePesoVolume(),
FlagB2B_B2C(),
RiferimentoCliente()];


return InfoBarcode2D;
},


exports.createGlsInfo2DBarcode=function(){
return new GlsInfo2DBarcode;
};