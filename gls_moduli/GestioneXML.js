var

moment=require("libraries/moment/moment"),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
objGlsUtil=require("gls_moduli/GlsUtil").createGlsUtil(),
GlsWS=require("/gls_moduli/GlsWebService").createGlsWebService(),

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
network=require("/gls_moduli/network").createNetworkManager(),

GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),

glsLineaDiretta=require("/gls_moduli/GlsLineaDiretta").createLineaDiretta(),
glsInfoConsegna=require("/gls_moduli/GlsInfoConsegna").createInfoConsegna(),
glsInfoBarcode=require("/gls_moduli/GlsInfoBarcode").createInfoBarcode(),
glsMancanzaDocumentoRod=require("/gls_moduli/GlsMancanzaDocumentoRod").createMancanzaDocumentoRod(),
glsDestinazioniFromSocket=require("/gls_moduli/GlsDestinazioniFromSocket").createDestinazioniFromSocket();

function missing(obj){
return obj===void 0||null===obj;
};

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};


var GestioneXML=function(){

};

GestioneXML.prototype.PurgeGlsXMLMessage=function(message){var _StringfromCharCode=
String.fromCharCode;return message.replace(_StringfromCharCode(2),"").replace(_StringfromCharCode(3),"").replace("GLS:","");
},

GestioneXML.prototype.CreateDataPreGdoXml=function(spedizione){var _StringfromCharCode2=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode2(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><DataPreGdoReq><Data>"+moment().format("DD/MM/YY")+"</Data><Barcode>"+spedizione.toUpperCase()+"</Barcode></DataPreGdoReq>"+_StringfromCharCode2(3);
},

GestioneXML.prototype.CreateMancDocRodXml=function(spedizione){var _StringfromCharCode3=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode3(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><MancDocRodReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+spedizione.toUpperCase()+"</Spedizione></MancDocRodReq>"+_StringfromCharCode3(3);
},

GestioneXML.prototype.CreateInfoSpedReqXml=function(barcode){var _StringfromCharCode4=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode4(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><InfoSpedReq><Data>"+moment().format("DD/MM/YY")+"</Data><Barcode>"+barcode.toUpperCase()+"</Barcode></InfoSpedReq>"+_StringfromCharCode4(3);
},

GestioneXML.prototype.CreateInfoPesoPMXml=function(barcode,modo){var _StringfromCharCode5=




String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return modo=""+modo,_StringfromCharCode5(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><InfoPesoPMReq><Data>"+moment().format("DD/MM/YY")+"</Data><Barcode>"+barcode.toUpperCase()+"</Barcode><Modo>"+modo.trim()+"</Modo></InfoPesoPMReq>"+_StringfromCharCode5(3);
},

GestioneXML.prototype.CreateInfoConsegnaReq=function(spedizione){var _StringfromCharCode6=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode6(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><InfoConsegnaReq><Data>"+moment().format("DD/MM/YY")+"</Data><Spedizione>"+spedizione.toUpperCase()+"</Spedizione></InfoConsegnaReq>"+_StringfromCharCode6(3);
},

GestioneXML.prototype.CreateIsLineaDirettaReq=function(SiglaSede){var _StringfromCharCode7=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode7(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><IsLineaDirettaReq><Data>"+moment().format("DD/MM/YY")+"</Data><Sede>"+SiglaSede.toUpperCase()+"</Sede></IsLineaDirettaReq>"+_StringfromCharCode7(3);
},

GestioneXML.prototype.CreateInfoLineaReq=function(SiglaSede,barcode){var _StringfromCharCode8=



String.fromCharCode,sSede=settingsManager.getValue("sSede"),iTerminale=settingsManager.getValue("iTerminale");return _StringfromCharCode8(2)+"PALMARE"+sSede.toUpperCase()+objGlsUtil.RiempiZeroSx(iTerminale,3)+":<?xml version=\"1.0\" encoding=\"utf-8\"?><InfoLineaReq><Data>"+moment().format("DD/MM/YY")+"</Data><SiglaRiferimento>"+SiglaSede.toUpperCase()+"</SiglaRiferimento><Barcode>"+barcode.toUpperCase()+"</Barcode></InfoLineaReq>"+_StringfromCharCode8(3);
},

GestioneXML.prototype.IsLineaDiretta=function(SiglaSede,onCompletedCallback){

glsLineaDiretta.checkProgressStatus(SiglaSede,function(result){


GlsGeneral.WriteLog("************** IsLineaDiretta  ResultSocket ----->>>> "+result);var

IsLineaDiretta=glsLineaDiretta.ReadIsLineaDiretta(result),
res=!("SI"!==IsLineaDiretta.trim());
Ti.API.info("######################## RES LINEA DIRETTA: "+res),


"function"==typeof onCompletedCallback&&
onCompletedCallback(res);


},function(result){



"function"==typeof onCompletedCallback&&
onCompletedCallback(!1);

});

};var



last_xmlDocument,last_xmlstring="";

GestioneXML.prototype.ReadXMLTagValue=function(xmlString,Tag){

var result="";

try{


if(xmlString!=last_xmlstring){

last_xmlstring=xmlString;

var temp=this.PurgeGlsXMLMessage(xmlString);

last_xmlDocument=Ti.XML.parseString(temp);

}


var nodeList=last_xmlDocument.getElementsByTagName(Tag);


0<nodeList.length&&(

result=nodeList.item(0).textContent);



}catch(excp){

}

return!0===missing(result)?"":result.trim();
},

GestioneXML.prototype.ReadXMLNodeList=function(xmlString,NodeName){

var result="";

try{


if(xmlString!=last_xmlstring){

last_xmlstring=xmlString;

var temp=this.PurgeGlsXMLMessage(xmlString);

last_xmlDocument=Ti.XML.parseString(temp);

}


var nodeList=last_xmlDocument.getElementsByTagName(NodeName);


0<nodeList.length&&(
result=nodeList);


}catch(excp){
}

return!0===missing(result)?"":result;
},

GestioneXML.prototype.XFormatData=function(dataora,tipo){
var result="";return(

""==dataora?
result:(



0===tipo?

result=objGlsUtil.Mid(dataora,9,2)+"/"+objGlsUtil.Mid(dataora,6,2)+"/"+objGlsUtil.Mid(dataora,3,2)+" "+objGlsUtil.Mid(dataora,12,5):

1===tipo?

result=objGlsUtil.Mid(dataora,9,2)+"/"+objGlsUtil.Mid(dataora,6,2)+"/"+objGlsUtil.Mid(dataora,3,2):

2===tipo?

result=objGlsUtil.Mid(dataora,9,2)+"/"+objGlsUtil.Mid(dataora,6,2)+"/"+objGlsUtil.Mid(dataora,1,4):void 0,




result));
},

GestioneXML.prototype.FormatBarcode=function(barcode){
var result="";return(

16>barcode.length?(
result=barcode,
result):(



result=objGlsUtil.Mid(barcode,1,2).toUpperCase()+" "+objGlsUtil.Mid(barcode,3,9)+" "+objGlsUtil.Mid(barcode,15,4).trim()+" - Collo "+objGlsUtil.Mid(barcode,12,2),
result));
},

GestioneXML.prototype.AddConsegnaInRamFromSocket=function(spedizione,onCompletedCallback){var

strConsegna="",
dett=this;

glsInfoConsegna.checkProgressStatus(spedizione,function(ResultSocket){


var ResultSocket=glsInfoConsegna.ReadConsegna(result);



if(GlsGeneral.WriteLog("************** AddConsegnaInRamFromSocket ResultSocket ----->>>> "+ResultSocket),""!=ResultSocket){

strConsegna=dett.XFormatData(dett.ReadXMLTagValue(ResultSocket,"DataPartenza"),2)+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Bda")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"SedeMitt").toUpperCase()+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NumSped").toUpperCase()+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"TipoPorto")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Autista")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Zona")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Mittente")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"IndirizzoMittente")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"LocalitaMittente")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ProvinciaMittente")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Peso")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Destinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"IndirizzoDestinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ZipCodeDestinatario")+"\xAC",
strConsegna+="0\xAC",

strConsegna+="0\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Colli")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"PortoAssegnato")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"CAssegno")+"\xAC",

strConsegna+="0\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"TotIncasso")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"LocalitaDestinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ProvinciaDestinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Volume")+"\xAC",

strConsegna=strConsegna+dett.XFormatData(dett.ReadXMLTagValue(ResultSocket,"DataConsegna"),2)+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Note")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Svincolo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Segnacollo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltraRagioneSociale")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Preavviso")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"SpeseRiconsegna")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteAutista")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSvincolo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Sprinter")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltroIndirizzo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltraLocalita")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltroZipCode")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltraProvincia")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"OraConsegna")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NomeInChiaro")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"TipoRod")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NomeDocumentoRod")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ServizioTimbro")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter1")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter1")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter2")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter2")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter3")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter3")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter4")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter4")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter5")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter5")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter6")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter6")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"IdentPIN")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NumColliNonConformi")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"contentcheck")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NumPageDoc")+"\xAC",

strConsegna+="\xAC",

strConsegna+="\xAC",

strConsegna+=dett.ReadXMLTagValue(ResultSocket,"ModIncasso");


var socketSped=strConsegna.split("\xAC")[2]+strConsegna.split("\xAC")[3];


if(socketSped.trim().toUpperCase()===spedizione.trim().toUpperCase()){










for(var memConsegna,tmsped,numsped,objGestioneConsegne=require("/gls_moduli/GestioneConsegne").createGestioneConsegne(),memConsegne=objGestioneConsegne.GetMemoryConsegne(),indexToRemove=-1,counter=0,
ln=memConsegne.length;counter<ln;counter++)





if((memConsegna=memConsegne[counter],tmsped=memConsegna.split("\xAC")[2]+memConsegna.split("\xAC")[3],numsped=parseInt(memConsegna.split("\xAC")[3],10),!isNaN(numsped))&&



tmsped.trim().toUpperCase()===spedizione.trim().toUpperCase()){
indexToRemove=counter;
break;
}
;

objGestioneConsegne.removeConsegna(indexToRemove),


objGestioneConsegne.addConsegna(strConsegna.trim());
}


"function"==typeof onCompletedCallback&&
onCompletedCallback(strConsegna);


}else


"function"==typeof onCompletedCallback&&
onCompletedCallback("ERRORE");




},function(result){



"function"==typeof onCompletedCallback&&
onCompletedCallback("NOTCONNECTED");

});

},



GestioneXML.prototype.AddConsegnaInRamFromSocketSIM=function(spedizione,onCompletedCallback){var

strConsegna="",
tmpsped="",
XmlMessage=this.CreateInfoConsegnaReq(spedizione),
ResultSocket=GlsWS.ws_ReadSocket(settingsManager.getValue("sMyServerIPAddress"),XmlMessage),
dett=this;



if(GlsGeneral.WriteLog("************** AddConsegnaInRamFromSocketSIM  ResultSocket ----->>>> "+ResultSocket),""!=ResultSocket){

strConsegna=dett.XFormatData(dett.ReadXMLTagValue(ResultSocket,"DataPartenza"),2)+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Bda")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"SedeMitt").toUpperCase()+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NumSped").toUpperCase()+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"TipoPorto")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Autista")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Zona")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Mittente")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"IndirizzoMittente")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"LocalitaMittente")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ProvinciaMittente")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Peso")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Destinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"IndirizzoDestinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ZipCodeDestinatario")+"\xAC",
strConsegna+="0\xAC",

strConsegna+="0\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Colli")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"PortoAssegnato")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"CAssegno")+"\xAC",

strConsegna+="0\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"TotIncasso")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"LocalitaDestinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ProvinciaDestinatario")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Volume")+"\xAC",

strConsegna=strConsegna+dett.XFormatData(dett.ReadXMLTagValue(ResultSocket,"DataConsegna"),2)+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Note")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Svincolo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Segnacollo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltraRagioneSociale")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Preavviso")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"SpeseRiconsegna")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteAutista")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSvincolo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"Sprinter")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltroIndirizzo")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltraLocalita")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltroZipCode")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"AltraProvincia")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"OraConsegna")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NomeInChiaro")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"TipoRod")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NomeDocumentoRod")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"ServizioTimbro")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter1")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter1")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter2")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter2")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter3")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter3")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter4")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter4")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter5")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter5")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"DescSprinter6")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NoteSprinter6")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"IdentPIN")+"\xAC",
strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NumColliNonConformi")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"contentcheck")+"\xAC",

strConsegna=strConsegna+dett.ReadXMLTagValue(ResultSocket,"NumPageDoc")+"\xAC",

strConsegna+="\xAC",

strConsegna+="\xAC",

strConsegna+=dett.ReadXMLTagValue(ResultSocket,"ModIncasso");


var socketSped=strConsegna.split("\xAC")[2]+strConsegna.split("\xAC")[3];


if(socketSped.trim().toUpperCase()===spedizione.trim().toUpperCase()){










for(var memConsegna,tmsped,numsped,objGestioneConsegne=require("/gls_moduli/GestioneConsegne").createGestioneConsegne(),memConsegne=objGestioneConsegne.GetMemoryConsegne(),indexToRemove=-1,counter=0,
ln=memConsegne.length;counter<ln;counter++)





if((memConsegna=memConsegne[counter],tmsped=memConsegna.split("\xAC")[2]+memConsegna.split("\xAC")[3],numsped=parseInt(memConsegna.split("\xAC")[3],10),!isNaN(numsped))&&



tmsped.trim().toUpperCase()===spedizione.trim().toUpperCase()){
indexToRemove=counter;
break;
}
;

objGestioneConsegne.removeConsegna(indexToRemove),


objGestioneConsegne.addConsegna(strConsegna.trim());
}


"function"==typeof onCompletedCallback&&
onCompletedCallback(strConsegna);


}else


"function"==typeof onCompletedCallback&&
onCompletedCallback("NOTCONNECTED");



},

GestioneXML.prototype.IsMancanzaDocumentoRod=function(spedizione,onCompletedCallback){

glsMancanzaDocumentoRod.checkProgressStatus(spedizione,function(result){


GlsGeneral.WriteLog("************** IsMancanzaDocumentoRod  ResultSocket ----->>>> "+result);var

MancDocRod=glsMancanzaDocumentoRod.ReadMancanzaDocumentoRod(result),
res=!("S"!==MancDocRod.trim());
Ti.API.info("######################## RES MANCA DOC ROD: "+res),


"function"==typeof onCompletedCallback&&
onCompletedCallback(res);


},function(result){



"function"==typeof onCompletedCallback&&
onCompletedCallback("NOTCONNECTED");

});

},


GestioneXML.prototype.ReadInfoPesoXml=function(ResultSocket){

var InfoPeso={};

InfoPeso.Istruzione=this.ReadXMLTagValue(ResultSocket,"Istruzioni"),
InfoPeso.Peso=this.ReadXMLTagValue(ResultSocket,"PesoCollo"),

settingsManager.setValue("InfoPeso",InfoPeso);

},

GestioneXML.prototype.ClearInfoPeso=function(){

var InfoPeso={
Istruzione:"",
Peso:""};


settingsManager.setValue("InfoPeso",InfoPeso);
},

GestioneXML.prototype.ClearInfoSped=function(){

var InfoSped={
DataPrevistaConsegna:"",
Colli:"",
ColliLetti:"",
CodiceAutista:"",
NomeAutista:"",
ImpAss:"",
ModInc:"",
PesoCollo:"",
VolumeCollo:"",
X:"",
Y:"",
Z:"",
NGiac:"",
DescGiac:"",
DataScadenza:"",
InfoSvincolo:"",
DataSvincolo:"",
ListaServizi:[],
Storico:[],
NonConformi:[]};


settingsManager.setValue("InfoSped",InfoSped);
},


GestioneXML.prototype.GetInfoBarcode=function(barcode,onCompletedCallback){

var dett=this;

dett.ClearInfoSped(),

glsInfoBarcode.checkProgressStatus(barcode,function(result){var



InfoSped=settingsManager.getValue("InfoSped"),

ResultSocket=glsInfoBarcode.ReadInfoBarcode(result);



if(GlsGeneral.WriteLog("************** GetInfoBarcode  ResultSocket ----->>>> "+ResultSocket),""!=ResultSocket){

Titanium.API.info(" ///////// GetInfoBarcode ResultSocket:"+ResultSocket),

InfoSped.DataPrevistaConsegna=dett.ReadXMLTagValue(ResultSocket,"DataPrevistaConsegna"),
InfoSped.Colli=dett.ReadXMLTagValue(ResultSocket,"Colli"),
InfoSped.ColliLetti=dett.ReadXMLTagValue(ResultSocket,"ColliLetti"),
InfoSped.CodiceAutista=dett.ReadXMLTagValue(ResultSocket,"CodiceAutista"),
InfoSped.NomeAutista=dett.ReadXMLTagValue(ResultSocket,"NomeAutista"),
InfoSped.ImpAss=dett.ReadXMLTagValue(ResultSocket,"ImpAss"),
InfoSped.ModInc=dett.ReadXMLTagValue(ResultSocket,"ModInc"),
InfoSped.PesoCollo=dett.ReadXMLTagValue(ResultSocket,"PesoCollo"),
InfoSped.VolumeCollo=dett.ReadXMLTagValue(ResultSocket,"VolumeCollo"),
InfoSped.X=dett.ReadXMLTagValue(ResultSocket,"X"),
InfoSped.Y=dett.ReadXMLTagValue(ResultSocket,"Y"),
InfoSped.Z=dett.ReadXMLTagValue(ResultSocket,"Z"),
InfoSped.NGiac=dett.ReadXMLTagValue(ResultSocket,"NGiac"),
InfoSped.DescGiac=dett.ReadXMLTagValue(ResultSocket,"DescGiac"),
InfoSped.DataScadenza=dett.ReadXMLTagValue(ResultSocket,"DataScadenza"),
InfoSped.InfoSvincolo=dett.ReadXMLTagValue(ResultSocket,"InfoSvincolo"),
InfoSped.DataSvincolo=dett.ReadXMLTagValue(ResultSocket,"DataSvincolo");



for(var nodeListaServizi=dett.ReadXMLNodeList(ResultSocket,"ListaServizi"),i=0,
node_len=nodeListaServizi.length;i<node_len;i++){
node=nodeListaServizi.item(i);







for(var ListaServizi={Servizio:"",DataPre:"",Note:""},j=0,child_len=node.childNodes.length;j<child_len;j++)

switch(node.childNodes.item(j).nodeName.toLowerCase()){

case"servizio":
ListaServizi.Servizio=node.childNodes.item(j).textContent;
break;

case"datapre":
ListaServizi.DataPre=node.childNodes.item(j).textContent;
break;

case"note":
ListaServizi.Note=node.childNodes.item(j).textContent;}


;

InfoSped.ListaServizi.push(ListaServizi);
};



for(var nodeStorico=dett.ReadXMLNodeList(ResultSocket,"Storico"),i=0,
node_len=nodeStorico.length;i<node_len;i++){
node=nodeStorico.item(i);








for(var Storico={Data:"",Esito:"",Codice:"",Descrizione:""},j=0,
child_len=node.childNodes.length;j<child_len;j++)

switch(node.childNodes.item(j).nodeName.toLowerCase()){

case"data":
Storico.Data=node.childNodes.item(j).textContent;

break;

case"esito":
Storico.Esito=node.childNodes.item(j).textContent;
break;

case"codice":
Storico.Codice=node.childNodes.item(j).textContent;
break;

case"descrizione":
Storico.Descrizione=node.childNodes.item(j).textContent;}


;

InfoSped.Storico.push(Storico);
};



for(var nodeNonConformi=dett.ReadXMLNodeList(ResultSocket,"NonConformi"),i=0,
node_len=nodeNonConformi.length;i<node_len;i++){
node=nodeNonConformi.item(i);








for(var NonConformi={Desc:"",Tipologia:"",Istruzione:"",Svincolo:""},j=0,
child_len=node.childNodes.length;j<child_len;j++)

switch(node.childNodes.item(j).nodeName.toLowerCase()){

case"desc":
NonConformi.Desc=node.childNodes.item(j).textContent;
break;

case"tipologia":
NonConformi.Tipologia=node.childNodes.item(j).textContent;
break;

case"istruzione":
NonConformi.Istruzione=node.childNodes.item(j).textContent;
break;

case"svincolo":
NonConformi.Svincolo=node.childNodes.item(j).textContent;}


;

InfoSped.NonConformi.push(NonConformi);
};

settingsManager.setValue("InfoSped",InfoSped),


"function"==typeof onCompletedCallback&&
onCompletedCallback(InfoSped);


}else


"function"==typeof onCompletedCallback&&
onCompletedCallback("ERRORE");




},function(result){



"function"==typeof onCompletedCallback&&
onCompletedCallback("NOTCONNECTED");


});

},

























































































































































































































GestioneXML.prototype.GetDataPreGdo=function(barcode,onCompletedCallback){
var dett=this;

this.GetInfoBarcode(barcode,function(e){

var DataPreGdo="?";




if(GlsGeneral.WriteLog("************** GetDataPreGdo  ResultSocket ----->>>> "+e),"ERRORE"===e||"NOTCONNECTED"===e)

Titanium.API.info("NOT OK - Comunicazione socket con server GLS non attiva. GetInfoBarcode:"+barcode);else

{
Titanium.API.info("OK - Comunicazione socket con server GLS attiva. GetInfoBarcode:"+barcode);




for(var tmpdata,InfoSped=e,i=0,ln=InfoSped.ListaServizi.length;i<ln;i++)
-1===InfoSped.ListaServizi[i].Servizio.indexOf("30")?



-1!==InfoSped.ListaServizi[i].Servizio.indexOf("34")&&(
DataPreGdo=dett.XFormatData(InfoSped.ListaServizi[i].DataPre,1)):(tmpdata=dett.XFormatData(InfoSped.ListaServizi[i].DataPre,1),""!=tmpdata.trim()&&(DataPreGdo=tmpdata.trim()));

;
}


"function"==typeof onCompletedCallback&&
onCompletedCallback(DataPreGdo);

});

},



GestioneXML.prototype.GetDestinazioniFromSocket=function(SiglaRiferimento,sCodice,onCompletedCallback){

glsDestinazioniFromSocket.checkProgressStatus(SiglaRiferimento,sCodice,function(result){


GlsGeneral.WriteLog("************** GetDestinazioniFromSocket  ResultSocket ----->>>> "+result);var

SiglaPrevDest=glsDestinazioniFromSocket.ReadSiglaPrevDest(result),
SiglaNextDest=glsDestinazioniFromSocket.ReadSiglaNextDest(result),
DescNextDest=glsDestinazioniFromSocket.ReadDescNextDest(result),

InfoDest={
Sigla_Provenienza:SiglaPrevDest,
Descr_Provenienza:"",
Sigla_Destinazione:SiglaNextDest,
Descr_Destinazione:DescNextDest};



"function"==typeof onCompletedCallback&&
onCompletedCallback(InfoDest);


},function(result){



"function"==typeof onCompletedCallback&&
onCompletedCallback("NOTCONNECTED");

});

},

exports.createGestioneXML=function(){
return new GestioneXML;
};