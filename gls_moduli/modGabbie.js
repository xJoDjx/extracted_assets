var

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
GlsNetwork=require("/gls_moduli/network").createNetworkManager(),
GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};

function isHourOlder(date,offset){var
result=!1,

datePart=date.substring(6),
timePart=date.substring(0,5),

last=datePart,

parts=last.split("/"),

last_day=parts[0],
last_month=parts[1],
last_year=parts[2];

1==last_day.length&&(
last_day="0"+last_day),


1==last_month.length&&(
last_month="0"+last_month),


2==last_year.length&&(
last_year="20"+last_year);var


moment=require("libraries/moment/moment"),

now=moment().clone(),

_year=now.year(),
_month=now.month()+1,
_day=now.date(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":"+_minute,

lastString=last_year+"-"+last_month+"-"+last_day+" "+timePart,

lastStepDateMinutes=60*(1*offset),

lastStr=moment(lastString).add("m",lastStepDateMinutes).format("YYYY-MM-DD HH:mm"),

condition=moment(lastStr).isBefore(nowString);







return result=!!condition,result;
};

function getDateTimeObject(){

var currentTime=new Date;

if(Ti.App.Properties.hasProperty("byod")){var

currentTimeInMS=new Date().getTime(),
difference=Ti.App.Properties.getInt("byod_time_offset_ms",0);

currentTime=new Date(currentTimeInMS+difference);

}else
currentTime=new Date;var


hours=currentTime.getHours(),
minutes=currentTime.getMinutes(),
seconds=currentTime.getSeconds(),
month=currentTime.getMonth()+1,
day=currentTime.getDate(),
year=currentTime.getFullYear(),
milliseconds=currentTime.getMilliseconds();

10>seconds&&(
seconds="0"+seconds),

10>minutes&&(
minutes="0"+minutes),

10>hours&&(
hours="0"+hours),


10>month&&(
month="0"+month),


10>day&&(
day="0"+day);


var dateTime={
year:year,
month:month,
day:day,
hours:hours,
minutes:minutes,
seconds:seconds,
milliseconds:milliseconds};


return dateTime;
};var

modGabbie=function(){

},

m_ArrayColorPanelLinee=["#8DF08C",
"#4381B6",
"#79FFD3",
"#F0FFFF",
"#00BEFF",
"#C0C0C0",
"#D9BED9",
"#F5F5DB",
"#00FF79",
"#FAEBD6",
"#FF8C00",
"#CF8637"];


modGabbie.prototype.ArrayColorPanelLinee=function(index){

return m_ArrayColorPanelLinee[index];

},

modGabbie.prototype.GetColoreLineaxSede=function(siglDest){var

tmp,result=0;

try{
if(""===siglDest.trim())
return 0;




if(tmp=GlsUtil.Mid(siglDest,2),!1===isNumeric(tmp))
return 0;




if(result=parseInt(tmp,10)-1,0>result)

return 0;


if(11<result)

return 11;



}catch(excp){

}

return result;

},

modGabbie.prototype.getEmptyLinea=function(){

var InfoLinea={
SiglaProvenienza:"",
SiglaDestinazione:"",
DescrizioneDestinazione:"",
DescrizioneProvenienza:"",
TipoInfraStruttura:glsGlobal.TagTipoInfraStruttura.NONE,
ProcessoLetturaGabbie:glsGlobal.TagProcessoLetturaGabbie.NONE,

PrevSiglaProvenienza:"",
PrevSiglaDestinazione:"",
PrevDescrizioneDestinazione:"",
PrevDescrizioneProvenienza:"",
PrevTipoInfraStruttura:glsGlobal.TagTipoInfraStruttura.NONE,
PrevProcessoLetturaGabbie:glsGlobal.TagProcessoLetturaGabbie.NONE};


return InfoLinea;
},

modGabbie.prototype.setEmptyLinea=function(){

var InfoLinea={
SiglaProvenienza:"",
SiglaDestinazione:"",
DescrizioneDestinazione:"",
DescrizioneProvenienza:"",
TipoInfraStruttura:glsGlobal.TagTipoInfraStruttura.NONE,
ProcessoLetturaGabbie:glsGlobal.TagProcessoLetturaGabbie.NONE,

PrevSiglaProvenienza:"",
PrevSiglaDestinazione:"",
PrevDescrizioneDestinazione:"",
PrevDescrizioneProvenienza:"",
PrevTipoInfraStruttura:glsGlobal.TagTipoInfraStruttura.NONE,
PrevProcessoLetturaGabbie:glsGlobal.TagProcessoLetturaGabbie.NONE};


this.setInfoLinea(InfoLinea);

},

modGabbie.prototype.setInfoLinea=function(InfoLinea){

settingsManager.setValue("InfoLinea",InfoLinea);

},

modGabbie.prototype.getInfoLinea=function(){

return settingsManager.getValue("InfoLinea");

},

modGabbie.prototype.ClearInfoLinea=function(){

this.setInfoLinea(this.getEmptyLinea()),

settingsManager.setValue("LineaLavoro",""),
settingsManager.setValue("DescLineaLavoro",""),
settingsManager.setValue("TipoLineaLavoro",glsGlobal.TagProcessoLetturaGabbie.NONE),

settingsManager.setValue("PrecedenteLineaLavoro",""),
settingsManager.setValue("PrecedenteDescLineaLavoro",""),
settingsManager.setValue("PrecedenteTipoLineaLavoro",glsGlobal.TagProcessoLetturaGabbie.NONE);
},

modGabbie.prototype.IsGabbia=function(barcode){return(
barcode=barcode.trim(),


16==barcode.length&&



"GG"===GlsUtil.Left(barcode,2).toUpperCase()&&



"GG"===GlsUtil.Right(barcode,2).toUpperCase());





},

modGabbie.prototype.checkSegnacolloGls=function(sCodice){
var error_message="";

switch(sCodice.length){

case 16:
sCodice+="  ";
break;

case 18:
break;

default:
error_message="Segnacollo Gls non valido.";}










return this.IsGabbia(sCodice)?error_message="Segnacollo Gls non valido.":""!=sCodice&&!isNumeric(GlsUtil.Mid(sCodice,3,12))&&(error_message="Segnacollo Gls non valido."),error_message;

},

modGabbie.prototype.IdentificaLineaFromSegnacollo=function(sCodice,onCompletedCallback){

var InfoResult={
result:!1,
message:""};


""===sCodice.trim()&&


"function"==typeof onCompletedCallback&&
onCompletedCallback(InfoResult);var



sedeMitt=GlsUtil.Left(sCodice,2),
sedeDest=GlsUtil.Right(sCodice,4),
TipoCollo=GlsUtil.Mid(sCodice,14,1),

Sigla_Provenienza="",
Sigla_Destinazione="",
Descr_Provenienza="",
Descr_Destinazione="",

dett=this;

GlsGeneral.WriteLog("OK - SEDE Identifica la linea da socket "+sCodice);


var SiglaRiferimento=GlsNetwork.GetSiglaSedebyDns();
GlsGeneral.WriteLog("OK - SEDE SiglaRiferimento = "+SiglaRiferimento),

GestioneXML.GetDestinazioniFromSocket(SiglaRiferimento,sCodice,function(e){


if("ERRORE"===e||"NOTCONNECTED"===e)

GlsGeneral.WriteLog("NOT OK - Comunicazione socket con server GLS non attiva. GetDestinazioniFromSocket:"+SiglaRiferimento+" "+sCodice),


InfoResult.result=!1,
InfoResult.message="Impossibile identificare la Linea. Comunicazione socket con server GLS non attiva.",
"function"==typeof onCompletedCallback&&
onCompletedCallback(InfoResult);else


{
GlsGeneral.WriteLog("OK - Comunicazione socket con server GLS attiva. GetDestinazioniFromSocket:"+SiglaRiferimento+" "+sCodice);
var InfoDest=e;







GlsGeneral.WriteLog("OK - SEDE Identificata linea: Sigla_Provenienza="+InfoDest.Sigla_Provenienza+", Sigla_Destinazione="+InfoDest.Sigla_Destinazione);


var InfoLinea=dett.GetLastLinea();
InfoLinea.SiglaProvenienza=InfoDest.Sigla_Provenienza,
InfoLinea.DescrizioneProvenienza=InfoDest.Descr_Provenienza,
InfoLinea.SiglaDestinazione=InfoDest.Sigla_Destinazione,
InfoLinea.DescrizioneDestinazione=InfoDest.Descr_Destinazione,
InfoLinea.ProcessoLetturaGabbie=settingsManager.getValue("ProcessoLetturaGabbie"),
InfoLinea.TipoInfraStruttura=dett.GetTipoInfrastrutturaBySigla(InfoLinea.ProcessoLetturaGabbie==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.SiglaProvenienza:InfoLinea.SiglaDestinazione),
dett.setInfoLinea(InfoLinea),

dett.SaveInfoLinea(InfoLinea),
dett.SetVariabiliLineaLavoro(InfoLinea),


InfoResult.result=!0,
InfoResult.message="",
"function"==typeof onCompletedCallback&&
onCompletedCallback(InfoResult);


}

});

},

modGabbie.prototype.GetTipoInfrastrutturaBySigla=function(Sigla){

for(var i=0;20>i;i++)

if(Sigla.trim().toUpperCase()==="C"+i.toString())
return glsGlobal.TagTipoInfraStruttura.CSM;



return glsGlobal.TagTipoInfraStruttura.SEDE;

},

modGabbie.prototype.GetDescTipoInfraStruttura=function(TipoInfrastruttura){

var desc="";

















return desc=TipoInfrastruttura===glsGlobal.TagTipoInfraStruttura.SEDE?"SEDE":TipoInfrastruttura===glsGlobal.TagTipoInfraStruttura.PUNTO?"PUNTO":TipoInfrastruttura===glsGlobal.TagTipoInfraStruttura.CSM?"CSM":TipoInfrastruttura===glsGlobal.TagTipoInfraStruttura.NONE?"":"",desc;
},

modGabbie.prototype.AppendiRecordGabbie=function(sCodice,SiglaProvenienza,SiglaDestino,Tipologia,MancaBarcode){var

Now=getDateTimeObject(),
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sDataOraExt=sDataOra+Now.seconds,
sdataFile="N"+GlsUtil.FillBlankRight(sCodice,18)+"0000***"+sDataOra;


sdataFile+=GlsUtil.StrDup(5," "),
sdataFile+=GlsUtil.StrDup(5," "),
sdataFile+=GlsUtil.StrDup(5," "),
sdataFile+=GlsUtil.StrDup(2," "),
sdataFile+=GlsUtil.StrDup(2," "),


sdataFile+=!0==settingsManager.getValue("LetturaBarcodeDaTastiera")?"S":" ",


sdataFile+=GlsUtil.StrDup(4," "),
sdataFile+=GlsUtil.StrDup(5," "),
sdataFile+=GlsUtil.StrDup(1," "),
sdataFile+=GlsUtil.StrDup(1," "),
sdataFile+=GlsUtil.StrDup(40," "),


sdataFile+=Tipologia,


sdataFile+=!0===MancaBarcode?"S":" ",


sdataFile+=GlsUtil.Left(GlsUtil.FillBlankRight(SiglaDestino,4),4),


sdataFile+=GlsUtil.Left(GlsUtil.FillBlankRight(SiglaProvenienza,4),4),


sdataFile+=sDataOraExt;var

lNumRecords=settingsManager.getValue("lNumRecords"),
lMaxRecords=settingsManager.getValue("lMaxRecords");
lNumRecords+=1,
settingsManager.setValue("lNumRecords",lNumRecords);

var fGabbie=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fGabbie.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIE),
fGabbie.DbTextAppend(sdataFile),
fGabbie.DbTextClose(),


lNumRecords>=lMaxRecords&&(

!0==objlibFileSystem.CopyFile(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIE,glsGlobal.DATAPATH+GlsGeneral.DownloadFileName())&&(
settingsManager.setValue("ReadyTrxFile",!0),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIE)),


lNumRecords=0,
settingsManager.setValue("lNumRecords",lNumRecords));


var fGabbieLetteDelGiorno=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fGabbieLetteDelGiorno.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIELETTEDELGIORNO),
fGabbieLetteDelGiorno.DbTextAppend(sdataFile),
fGabbieLetteDelGiorno.DbTextClose();
},

modGabbie.prototype.SaveInfoLinea=function(InfoLinea){var _StringfromCharCode=









String.fromCharCode;!0===objlibFileSystem.ExistFile(glsGlobal.DATAPATH+glsGlobal.TABELLAINFOULTIMALINEA)&&objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLAINFOULTIMALINEA);var riga="",fLastLinea=require("/gls_moduli/libTextDataBase").createlibTextDataBase();fLastLinea.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLAINFOULTIMALINEA),riga=riga+InfoLinea.SiglaProvenienza+_StringfromCharCode(124),
riga=riga+InfoLinea.DescrizioneProvenienza+_StringfromCharCode(124),
riga=riga+InfoLinea.SiglaDestinazione+_StringfromCharCode(124),
riga=riga+InfoLinea.DescrizioneDestinazione+_StringfromCharCode(124),
riga=riga+InfoLinea.TipoInfraStruttura+_StringfromCharCode(124),
riga+=InfoLinea.ProcessoLetturaGabbie,
fLastLinea.DbTextAppend(riga),
fLastLinea.DbTextClose();
},

modGabbie.prototype.SetVariabiliLineaLavoro=function(InfoLinea){

var TipoLineaLavoro=InfoLinea.ProcessoLetturaGabbie;
settingsManager.setValue("TipoLineaLavoro",TipoLineaLavoro);

var LineaLavoro=TipoLineaLavoro==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.SiglaProvenienza:InfoLinea.SiglaDestinazione;
settingsManager.setValue("LineaLavoro",LineaLavoro);

var DescLineaLavoro=TipoLineaLavoro==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.DescrizioneProvenienza:InfoLinea.DescrizioneDestinazione;
settingsManager.setValue("DescLineaLavoro",DescLineaLavoro);

var PrecedenteTipoLineaLavoro=InfoLinea.PrevProcessoLetturaGabbie;
settingsManager.setValue("PrecedenteTipoLineaLavoro",PrecedenteTipoLineaLavoro);

var PrecedenteLineaLavoro=PrecedenteTipoLineaLavoro==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.PrevSiglaProvenienza:InfoLinea.PrevSiglaDestinazione;
settingsManager.setValue("PrecedenteLineaLavoro",PrecedenteLineaLavoro);

var PrecedenteDescLineaLavoro=PrecedenteTipoLineaLavoro==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?InfoLinea.PrevDescrizioneProvenienza:InfoLinea.PrevDescrizioneDestinazione;
settingsManager.setValue("PrecedenteDescLineaLavoro",PrecedenteDescLineaLavoro);

},

modGabbie.prototype.GetLastLinea=function(){var _StringfromCharCode2=
























String.fromCharCode,InfoLinea=this.getInfoLinea();if(!1===objlibFileSystem.ExistFile(glsGlobal.DATAPATH+glsGlobal.TABELLAINFOULTIMALINEA))return InfoLinea.PrevSiglaProvenienza="",InfoLinea.PrevDescrizioneProvenienza="",InfoLinea.PrevSiglaDestinazione="",InfoLinea.PrevDescrizioneDestinazione="",InfoLinea.PrevTipoInfraStruttura="",InfoLinea.PrevProcessoLetturaGabbie="",InfoLinea;var riga="",fLastLinea=require("/gls_moduli/libTextDataBase").createlibTextDataBase();if(fLastLinea.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLAINFOULTIMALINEA),riga=fLastLinea.DbTextFirst(),fLastLinea.DbTextCloseOnly(),""===riga.trim())return InfoLinea;var rigaArray=riga.split(_StringfromCharCode2(124));








return InfoLinea.PrevSiglaProvenienza=rigaArray[0],InfoLinea.PrevDescrizioneProvenienza=rigaArray[1],InfoLinea.PrevSiglaDestinazione=rigaArray[2],InfoLinea.PrevDescrizioneDestinazione=rigaArray[3],InfoLinea.PrevTipoInfraStruttura=rigaArray[4],InfoLinea.PrevProcessoLetturaGabbie=rigaArray[5],InfoLinea;
},

modGabbie.prototype.CountGabbieLette=function(Linea,ProcessoLetturaGabbie){var

strData="",
nCount=0,
Tipologia=ProcessoLetturaGabbie==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?"A":"P",
LineaDiLavoro="";

if(!1===objlibFileSystem.ExistFile(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIELETTEDELGIORNO))
return nCount;


var fGabbieLetteDelGiorno=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(
fGabbieLetteDelGiorno.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIELETTEDELGIORNO),

strData=fGabbieLetteDelGiorno.DbTextFirst();


""!=strData.trim();)


LineaDiLavoro=ProcessoLetturaGabbie==glsGlobal.TagProcessoLetturaGabbie.ARRIVO?GlsUtil.Mid(strData,114,4).trim().toUpperCase():GlsUtil.Mid(strData,110,4).trim().toUpperCase(),

LineaDiLavoro==Linea.trim().toUpperCase()&&GlsUtil.Mid(strData,108,1).toUpperCase()==Tipologia&&(
nCount+=1),


strData=fGabbieLetteDelGiorno.DbTextNext();




return fGabbieLetteDelGiorno.DbTextClose(),nCount;
},

modGabbie.prototype.RemoveOldGabbie=function(Hour){var

fLogRead=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
fLogWrite=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
lstrLogEntry="",
lstrEntryDate="";

try{for(
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TMPTABELLAGABBIELETTEDELGIORNO),

fLogWrite.DbTextCreate(glsGlobal.DATAPATH+glsGlobal.TMPTABELLAGABBIELETTEDELGIORNO),
fLogRead.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIELETTEDELGIORNO),

lstrLogEntry=fLogRead.DbTextFirst();

""!=lstrLogEntry.trim();)


lstrEntryDate=GlsGeneral.FormatDataOra(GlsUtil.Mid(lstrLogEntry,27,10)),

!1==isHourOlder(lstrEntryDate,Hour)&&
fLogWrite.DbTextAppend(lstrLogEntry),


lstrLogEntry=fLogRead.DbTextNext();

fLogWrite.DbTextClose(),
fLogRead.DbTextClose(),

objlibFileSystem.CopyFile(glsGlobal.DATAPATH+glsGlobal.TMPTABELLAGABBIELETTEDELGIORNO,glsGlobal.DATAPATH+glsGlobal.TABELLAGABBIELETTEDELGIORNO),
objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TMPTABELLAGABBIELETTEDELGIORNO);
}catch(exception){
}

},

exports.createModGabbieManager=function(){
return new modGabbie;
};