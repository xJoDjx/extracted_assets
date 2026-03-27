var


GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
objGlsText=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
objGlsTextCausali=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
objGlsTextIdCollo=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),

settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal;

function missing(obj){
return obj===void 0||null===obj;
};

function isNumeric(n){
return!isNaN(parseFloat(n))&&isFinite(n);
};

function padLeft(padding,value){var

pad=padding,
str=value;

return pad.substring(0,pad.length-str.length)+str;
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
};

var modRitiri=function(){

this.MemoryRitiri=[];

};



function int_IsServizioSprinter(strRitiri){

var result=!1;













return result=!(398>strRitiri.length)&&""!==strRitiri.substr(359,20).trim(),result;

};

function GetCompareValueByCriteria(rit1,rit2,criterio){
var result=-1;



switch(criterio=parseInt(criterio.toString()),criterio){
case glsGlobal.TagTipoCriterioOrdinamento.RAGIONESOCIALE:
result=rit1.substr(9,30).localeCompare(rit2.substr(9,30));
break;
case glsGlobal.TagTipoCriterioOrdinamento.INDIRIZZO:
result=rit1.substr(39,54).localeCompare(rit2.substr(39,54));
break;
case glsGlobal.TagTipoCriterioOrdinamento.LOCALITA:
result=rit1.substr(93,30).localeCompare(rit2.substr(93,30));
break;
case glsGlobal.TagTipoCriterioOrdinamento.PERCONTO:var

strPerConto1="",
strPerConto2="",
strPerContoNote1="",
strPerContoNote2="",
tmp="",
index=0;

strPerContoNote1=rit1.substr(131,45),
tmp=strPerContoNote1,
index=tmp.substr(0).indexOf(glsGlobal.SEPARATORE_PERCONTO_NOTE),


strPerConto1=0<=index?tmp.substr(0,index):

tmp,



strPerContoNote2=rit2.substr(131,45),
tmp=strPerContoNote2,
index=tmp.substr(0).indexOf(glsGlobal.SEPARATORE_PERCONTO_NOTE),


strPerConto2=0<=index?tmp.substr(0,index):

tmp,


result=strPerConto1.localeCompare(strPerConto2);

break;
case glsGlobal.TagTipoCriterioOrdinamento.INTRASEDE:



result=398>rit1.length?0:
398>rit2.length?
0:

rit1.substr(396,1).localeCompare(rit2.substr(396,1));


break;
case glsGlobal.TagTipoCriterioOrdinamento.SPRINTER:




result=398>rit1.length?0:
398>rit2.length?
0:

!0===int_IsServizioSprinter(rit1)?
!0===int_IsServizioSprinter(rit2)?
0:

1:


!0===int_IsServizioSprinter(rit2)?
-1:

0;




break;
default:

result=rit1.substr(400,16).localeCompare(rit2.substr(400,16));}



return result;
}

modRitiri.prototype.CheckCodiceCollo=function(sCodice){

var result="ERROR";return(

18===sCodice.trim().length&&"GLS"==GlsUtil.Right(sCodice.trim(),3)?(

result=sCodice,
result):


15===sCodice.trim().length&&"GLS"==GlsUtil.Right(sCodice.trim(),3)?(

result="000"+sCodice,
result):


result);

},

modRitiri.prototype.is_idColloLetto=function(sCodice){

var result=!1;return(

""!=sCodice.trim()&&(



objGlsTextIdCollo.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLAIDCOLLO),

result=!!(0<objGlsTextIdCollo.DbTextFind(sCodice,17)),




objGlsTextIdCollo.DbTextCloseOnly(),

result));

},

modRitiri.prototype.AppendIdCollo=function(strNumritiro,sCodice){

objGlsTextIdCollo.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLAIDCOLLO),

objGlsTextIdCollo.DbTextAppend(strNumritiro+sCodice),

objGlsTextIdCollo.DbTextClose();
},

modRitiri.prototype.GetIdcolloxRitiro=function(strNumritiro){var
i=0,
strdata="",
m_ArrayIdCollo=[];

settingsManager.setValue("ArrIdCollo",m_ArrayIdCollo),

objGlsTextIdCollo.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLAIDCOLLO);


for(var


strdata,IdColloList=objGlsTextIdCollo.GetMemoryFile(),counter=0,ln=IdColloList.length;counter<ln;counter++)strdata=IdColloList[counter].toString(),

strdata.substr(0,16).trim()==strNumritiro.trim()&&

m_ArrayIdCollo.push(GlsUtil.Mid(strdata,17,18));



settingsManager.setValue("ArrIdCollo",m_ArrayIdCollo),

objGlsTextIdCollo.DbTextCloseOnly();

},

modRitiri.prototype.GetCountIDColli=function(){
var nb=0;





return objGlsTextIdCollo.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLAIDCOLLO),nb=objGlsTextIdCollo.DbTextRecordCount(),objGlsTextIdCollo.DbTextCloseOnly(),nb;
},

modRitiri.prototype.EliminaIdCollo=function(strNumritiro){

var strdata="";

objGlsTextIdCollo.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLAIDCOLLO);





for(var


strdata,IdColloList=objGlsTextIdCollo.GetMemoryFile(),indexToRemove=-1,counter=0,ln=IdColloList.length;counter<ln;counter++)

if(strdata=IdColloList[counter].toString(),strdata.substr(0,16).trim()==strNumritiro.trim()){

indexToRemove=counter;
break;
}



-1<indexToRemove&&
objGlsTextIdCollo.RemoveItem(indexToRemove),


IdColloList=objGlsTextIdCollo.GetMemoryFile(),

objGlsTextIdCollo.DbTextClose();

},

modRitiri.prototype.WriteRitiro=function(strRecordRitiro,strNumRitiro){



objGlsText.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI);var



pos=1,
strRitiri="";for(
strRitiri=objGlsText.DbTextFirst();
""!==strRitiri.trim();){

var nRitiro=strRitiri.substr(400,16);
if(nRitiro.toUpperCase()===strNumRitiro.toUpperCase())
break;else++

pos,
strRitiri=objGlsText.DbTextNext();


}

objGlsText.DbTextWrite(strRecordRitiro,pos),

objGlsText.DbTextClose();

},

modRitiri.prototype.GetDescCausaleRitiri=function(CodCaus){

return this.GetDescCausale(CodCaus);

},

modRitiri.prototype.CountRitiri=function(){

objGlsText.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI);
var nCount=objGlsText.DbTextRecordCount();



return objGlsText.DbTextCloseOnly(),nCount;
},

modRitiri.prototype.IsRitiroInternoAnnullato=function(strRecordRitiro){return!(


398>strRecordRitiro.length)&&


"S"===strRecordRitiro.substr(397,1).toUpperCase();






},

modRitiri.prototype.IsRitiroEsternoAnnullato=function(strRecordRitiro){return!(


401>strRecordRitiro.length)&&


"S"==strRecordRitiro.substr(400,1).toUpperCase();






},

modRitiri.prototype.CountValidRitiri=function(){var
strData="",
nCount=0;







if(objGlsText.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI),lPosRitiro=0,strData=objGlsText.DbTextFirst(),""!=GlsUtil.Mid(strData,1,9).trim())





return objGlsText.DbTextCloseOnly(),objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI),nCount;for(;



GlsGeneral.ChkNullStr(strData);)

!1===this.IsRitiroInternoAnnullato(strData)&&++
nCount,


strData=objGlsText.DbTextNext();




return objGlsText.DbTextCloseOnly(),nCount;


},

modRitiri.prototype.GetListaRitiriInRam=function(){
return this.MemoryRitiri;
},

modRitiri.prototype.IsIntraSede=function(strRitiri){
var result=!1;













return result=!(398>strRitiri.length)&&"S"==strRitiri.substr(396,1).toUpperCase(),result;

},

modRitiri.prototype.IsPlus=function(strRitiri){
var result=!1;













return result=!(398>strRitiri.length)&&"4"==strRitiri.substr(379,1),result;

},

modRitiri.prototype.IsServizioSprinter=function(strRitiri){

var result=!1;













return result=!(398>strRitiri.length)&&""!==strRitiri.substr(359,20).trim(),result;

},

modRitiri.prototype.ParseRitiroEsitato=function(strRitiri){
var ritiro={
numero_ritiro:"",
intrasede:"",
ragione_sociale:"",
localita:"",
indirizzo:"",
referente:"",
servizio_sprinter:!1,
esitato:!0,
status_empty:!0};
































return""!==strRitiri.substr(196,2).trim()&&(ritiro.numero_ritiro=strRitiri.substr(400,16),ritiro.intrasede=!0===this.IsIntraSede(strRitiri)?"*":" ",ritiro.ragione_sociale=strRitiri.substr(9,30).trim(),ritiro.localita=strRitiri.substr(93,30).trim(),ritiro.indirizzo=strRitiri.substr(39,54).trim(),ritiro.referente=strRitiri.substr(199,40).trim(),ritiro.status_empty=!1),ritiro;
},

modRitiri.prototype.ParseRitiroNonEsitato=function(strRitiri){
var ritiro={
numero_ritiro:"",
intrasede:"",
ragione_sociale:"",
localita:"",
indirizzo:"",
referente:"",
servizio_sprinter:!1,
esitato:!1,
status_empty:!0};



































return""==strRitiri.substr(196,2).trim()&&(ritiro.numero_ritiro=strRitiri.substr(400,16),ritiro.intrasede=!0===this.IsIntraSede(strRitiri)?"*":" ",ritiro.ragione_sociale=strRitiri.substr(9,30).trim(),ritiro.localita=strRitiri.substr(93,30).trim(),ritiro.indirizzo=strRitiri.substr(39,54).trim(),ritiro.referente=strRitiri.substr(199,40).trim(),ritiro.servizio_sprinter=this.IsServizioSprinter(strRitiri),ritiro.status_empty=!1),ritiro;
},

modRitiri.prototype.GetPositionCausale=function(CodCaus){

var position=0;



if(CodCaus=CodCaus.trim(),""==CodCaus.trim())
return position;


if(!isNumeric(CodCaus))
return position;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);


for(var


causale,causaliList=objGlsTextCausali.GetMemoryFile(),counter=0,ln=causaliList.length;counter<ln;counter++)

if(causale=causaliList[counter].toString().trim(),-1!==causale.indexOf(CodCaus)){

position=counter;

break;
}




return objGlsTextCausali.DbTextCloseOnly(),position;

},

modRitiri.prototype.GetRecordCausaleByPosition=function(iRecordPosition){

var description="";

if(!isNumeric(iRecordPosition))
return description;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);
var causaliList=objGlsTextCausali.GetMemoryFile();







return causaliList.length>iRecordPosition&&(description=causaliList[iRecordPosition].toString().trim()),objGlsTextCausali.DbTextCloseOnly(),description;

},

modRitiri.prototype.GetRecordCausaleByCode=function(CodCaus){

var description="";



if(CodCaus=CodCaus.trim(),""==CodCaus.trim())
return description;


if(!isNumeric(CodCaus))
return description;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);


for(var


causale,causaliList=objGlsTextCausali.GetMemoryFile(),counter=0,ln=causaliList.length;counter<ln;counter++)

if(causale=causaliList[counter].toString().trim(),-1!==causale.indexOf(CodCaus)){

description=causale;

break;
}




return objGlsTextCausali.DbTextCloseOnly(),description;

},

modRitiri.prototype.GetDescCausale=function(CodCaus){

var description="";



if(CodCaus=CodCaus.trim(),""==CodCaus.trim())
return description;


if(!isNumeric(CodCaus))
return description;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);


for(var


causale,causaliList=objGlsTextCausali.GetMemoryFile(),counter=0,ln=causaliList.length;counter<ln;counter++)

if(causale=causaliList[counter].toString().trim(),-1!==causale.indexOf(CodCaus)){

description=causale.substr(2,40);


break;
}




return objGlsTextCausali.DbTextCloseOnly(),description;

},

modRitiri.prototype.GetCausaliCount=function(){

objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);

var number=objGlsTextCausali.DbTextRecordCount();



return objGlsTextCausali.DbTextCloseOnly(),number;

},

modRitiri.prototype.IsValidCodCausRitiri=function(CodCaus){

var result=!1;



if(CodCaus=CodCaus.trim(),""==CodCaus.trim())
return result;


if(!isNumeric(CodCaus))
return result;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);


for(var


causale,causaliList=objGlsTextCausali.GetMemoryFile(),counter=0,ln=causaliList.length;counter<ln;counter++)
if(causale=causaliList[counter].toString().trim(),-1!==causale.indexOf(CodCaus)){

result=!0;
break;
}




return objGlsTextCausali.DbTextCloseOnly(),result;

},

modRitiri.prototype.IsCausaleRitiriConObbligoFirmaxNap=function(CodCaus){var
lrecord,
srecord,
causale="",
result=!1;



if(CodCaus=CodCaus.trim(),""==CodCaus.trim())
return result;


if(!isNumeric(CodCaus))
return result;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);



for(var


causale,causaliList=objGlsTextCausali.GetMemoryFile(),counter=0,ln=causaliList.length;counter<ln;counter++)causale=causaliList[counter].toString().trim(),
-1!==causale.indexOf(CodCaus)&&(


"S"==GlsUtil.Mid(causale.toUpperCase(),44,1)?
result=!0:

result=!1);






return objGlsTextCausali.DbTextCloseOnly(),result;

},

modRitiri.prototype.IsCausaleRitiriAttivaxNap=function(CodCaus){var
lrecord,
srecord,
causale="",
result=!1;



if(CodCaus=CodCaus.trim(),""==CodCaus.trim())
return result;


if(!isNumeric(CodCaus))
return result;


objGlsTextCausali.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLACAUSRIT);



for(var


causale,causaliList=objGlsTextCausali.GetMemoryFile(),counter=0,ln=causaliList.length;counter<ln;counter++)causale=causaliList[counter].toString().trim(),

-1!==causale.indexOf(CodCaus)&&(


"S"==GlsUtil.Mid(causale.toUpperCase(),43,1)?
result=!0:

result=!1);






return objGlsTextCausali.DbTextCloseOnly(),result;

},

modRitiri.prototype.LoadListaRitiriInRam=function(){

var strRitiri="";for(

this.MemoryRitiri=[],

objGlsText.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI),

strRitiri=objGlsText.DbTextFirst();

""!==strRitiri.trim();)
this.MemoryRitiri.push(strRitiri.toUpperCase()),
strRitiri=objGlsText.DbTextNext();



































this.MemoryRitiri=this.MemoryRitiri.sort(function(Rit1,Rit2){var

retPrimoCriterio=0,
retSecondoCriterio=0,
retTerzoCriterio=0,
retDefaultCriterio=0;

if(missing(Rit1))return(
missing(Rit2)?

0:



-1);return(






missing(Rit2)?

1:(





















retPrimoCriterio=1===parseInt(settingsManager.getValue("CriterioCrescente1"))?GetCompareValueByCriteria(Rit1,Rit2,settingsManager.getValue("Criterio1")):

GetCompareValueByCriteria(Rit2,Rit1,settingsManager.getValue("Criterio1")),


0!=retPrimoCriterio)?
retPrimoCriterio:(




retSecondoCriterio=1===parseInt(settingsManager.getValue("CriterioCrescente2"))?GetCompareValueByCriteria(Rit1,Rit2,settingsManager.getValue("Criterio2")):

GetCompareValueByCriteria(Rit2,Rit1,settingsManager.getValue("Criterio2")),


0!=retSecondoCriterio)?
retSecondoCriterio:(




retTerzoCriterio=1===parseInt(settingsManager.getValue("CriterioCrescente3"))?GetCompareValueByCriteria(Rit1,Rit2,settingsManager.getValue("Criterio3")):

GetCompareValueByCriteria(Rit2,Rit1,settingsManager.getValue("Criterio3")),


0!=retTerzoCriterio)?
retTerzoCriterio:
















0);

}),

objGlsText.DbTextCloseOnly();
},

modRitiri.prototype.AnnullaRitiro=function(numRitiro,m_objGlsText){





for(var strData="",iPos=0,listOfRitiri=m_objGlsText.GetMemoryFile(),counter=0,
ln=listOfRitiri.length;counter<ln;counter++)

strData=listOfRitiri[counter],

""!==GlsGeneral.ChkNullStr(strData)&&

numRitiro==strData.substr(400,16)&&(


strData=GlsUtil.replaceAt(strData,397,"S"),

m_objGlsText.DbTextWrite(strData,counter+1));







},

modRitiri.prototype.ImportaRitiriInAutomatico=function(onCompletedCallback){

var path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData();

if(!1===Ti.Filesystem.getFile(path+glsGlobal.DIR_FTPDOWNLOAD_TMP+"ritiri.txt"))





return void("function"==typeof onCompletedCallback&&onCompletedCallback());


Ti.App.Properties.setString("skipEyeKnow","SKIP");var


that=this,

strRead="",
NumRitiro="",




objGlsText_filetemporaneoRitiri=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(
objGlsText_filetemporaneoRitiri.DbTextOpenOrCreate(glsGlobal.DIR_FTPDOWNLOAD_TMP+"ritiri.txt"),

objGlsText.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI),



strRead=objGlsText_filetemporaneoRitiri.DbTextFirst();

""!=GlsGeneral.ChkNullStr(strRead).trim();)


!0===that.IsRitiroInternoAnnullato(strRead)?(
NumRitiro=strRead.substr(400,16),
that.AnnullaRitiro(NumRitiro,objGlsText)):



objGlsText.DbTextAppend(strRead),

strRead=objGlsText_filetemporaneoRitiri.DbTextNext();



objGlsText.DbTextClose(),
objGlsText_filetemporaneoRitiri.DbTextClose(),


objlibFileSystem.DeleteFile(glsGlobal.DIR_FTPDOWNLOAD_TMP+"ritiri.txt"),

settingsManager.setValue("bShowRicezioneRitiri",!1),

Ti.App.Properties.removeProperty("skipEyeKnow"),

"function"==typeof onCompletedCallback&&
onCompletedCallback();
































































},

modRitiri.prototype.ImportListaRitirixEyeKnowProcess=function(fileListaRitiri){var

ListaRitiriRicevuti,
strRead,
strWrite,
strRitiriRicevuti,
offset,
Now=getDateTimeObject();

ListaRitiriRicevuti="RR_"+settingsManager.getValue("sSede").toUpperCase()+padLeft("0000",settingsManager.getValue("iAutista"))+"_",
ListaRitiriRicevuti=ListaRitiriRicevuti+Now.day+Now.month+GlsUtil.Right(Now.year,2)+"_",
ListaRitiriRicevuti=ListaRitiriRicevuti+Now.hours+Now.minutes+Now.seconds;


var objGlsText_ListaRitiri=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
objGlsText_ListaRitiri.DbTextOpenOrCreate(fileListaRitiri);


var objGlsText_filetemporaneoRitiri=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
objGlsText_filetemporaneoRitiri.DbTextOpenOrCreate(glsGlobal.DIR_FTPDOWNLOAD_TMP+"ritiri.txt");


var objGlsText_ListaRitiriRicevuti=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(
objGlsText_ListaRitiriRicevuti.DbTextOpenOrCreate(glsGlobal.DIR_FTPUPLOADPATH+ListaRitiriRicevuti),


strRead=objGlsText_ListaRitiri.DbTextFirst();



""!=GlsGeneral.ChkNullStr(strRead).trim();)


""==GlsUtil.Mid(strRead,7,9).trim()&&""==GlsUtil.Mid(strRead,404,16).trim()?
strRead=objGlsText_ListaRitiri.DbTextNext(fListaRitiri):(


offset=16,
strWrite=Array(10).join(" "),



strWrite+=GlsUtil.Mid(strRead,offset,30),
offset+=30,


strWrite+=GlsUtil.Mid(strRead,offset,54),
offset+=54,


strWrite+=GlsUtil.Mid(strRead,offset,30),
offset+=30,


strWrite+=GlsUtil.Mid(strRead,offset,8),
offset+=8,


strWrite+=GlsUtil.Mid(strRead,offset,45),
offset+=45,


strWrite+=GlsUtil.Mid(strRead,offset,4),
offset+=4,


strWrite+=GlsUtil.Mid(strRead,offset,6),
offset+=6,


strWrite+=GlsUtil.Mid(strRead,offset,5),
offset+=5,


strWrite+=GlsUtil.Mid(strRead,offset,5),
offset+=5,


strWrite+="  N",


strWrite+=GlsUtil.FillBlankRight(GlsUtil.Mid(strRead,offset,40),40),
offset+=40,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,30),30),
offset+=30,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,30),30),
offset+=30,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,30),30),
offset+=30,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,30),30),
offset+=30,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,20),20),
offset+=20,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,1),1),++
offset,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,8),8),
offset+=8,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,8),8),
offset+=8,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,1),1),++
offset,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,1),1),++
offset,


strWrite+=GlsUtil.FillBlankLeft(GlsUtil.Mid(strRead,offset,2),2),
offset+=2,


""==GlsUtil.Mid(strRead,offset,16)?(







strWrite+=GlsUtil.FillBlankRight(GlsUtil.Mid(strRead,7,9),16),
strRitiriRicevuti=settingsManager.getValue("sSede").toUpperCase()+"|"+padLeft("0000",settingsManager.getValue("iAutista"))+"|"+GlsUtil.Mid(strRead,7,9)):(strWrite+=GlsUtil.FillBlankRight(GlsUtil.Mid(strRead,offset,16),16),strRitiriRicevuti=settingsManager.getValue("sSede").toUpperCase()+"|"+padLeft("0000",settingsManager.getValue("iAutista"))+"|"+GlsUtil.Mid(strRead,offset,16)),



offset+=16,




objGlsText_filetemporaneoRitiri.DbTextAppend(strWrite),

!1==this.IsRitiroEsternoAnnullato(strRead)&&

objGlsText_ListaRitiriRicevuti.DbTextAppend(strRitiriRicevuti),


strRead=objGlsText_ListaRitiri.DbTextNext());




objGlsText_ListaRitiri.DbTextClose(),
objGlsText_ListaRitiriRicevuti.DbTextClose(),
objGlsText_filetemporaneoRitiri.DbTextClose();

},

modRitiri.prototype.CreateListaRitiriEffettuatixEyeKnowProcess=function(onSemaphoreCallback){

Ti.App.Properties.setString("skipEyeKnow","SKIP");var

ListaRitiriEffettuati="",
strRitiri="",
strRitiroEffettuato="",
lPosRitiri=0,
strDataMod="",

d=new Date,
seconds=Math.round(d.getTime()/1e3),
time_t=seconds.toString(),

that=this;


ListaRitiriEffettuati="RE";

var objGlsTextRE=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(

objGlsTextRE.DbTextOpenOrCreate(glsGlobal.DIR_FTPUPLOAD_TMP+ListaRitiriEffettuati),


objGlsText.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLARITIRI),

strRitiri=objGlsText.DbTextFirst(),
lPosRitiri=1;



""!==GlsGeneral.ChkNullStr(strRitiri);)

Ti.API.info("##########  strRitiri  *"+strRitiri+"*"),


"  "==strRitiri.substr(196,2)?(
strRitiri=objGlsText.DbTextNext(),++
lPosRitiri):



!0===that.IsRitiroInternoAnnullato(strRitiri)?(
strRitiri=objGlsText.DbTextNext(),++
lPosRitiri):



"N"===strRitiri[198]?(




strRitiroEffettuato=settingsManager.getValue("sSede").toUpperCase()+"|"+padLeft("0000",settingsManager.getValue("iAutista"))+"|",


strRitiroEffettuato=strRitiroEffettuato+strRitiri.substr(400,16).replace(/\s+$/,"")+"|",


strRitiroEffettuato=strRitiroEffettuato+strRitiri.substr(196,2)+"|",


strRitiroEffettuato=strRitiroEffettuato+strRitiri.substr(176,4)+"|",


strRitiroEffettuato=strRitiroEffettuato+strRitiri.substr(180,4)+strRitiri.substr(185,1)+"|",


strRitiroEffettuato=strRitiroEffettuato+strRitiri.substr(191,2)+strRitiri.substr(194,2)+"|",


strRitiroEffettuato=strRitiroEffettuato+time_t.toString()+"|",


strRitiroEffettuato=strRitiroEffettuato+settingsManager.getValue("gpsLatitude")+"|",


strRitiroEffettuato=strRitiroEffettuato+settingsManager.getValue("gpsLongitude")+"|",


strRitiroEffettuato=strRitiroEffettuato+settingsManager.getValue("gpsAltitude")+"|",


strRitiroEffettuato+="",

objGlsTextRE.DbTextAppend(strRitiroEffettuato),


strRitiri=GlsUtil.replaceAt(strRitiri,198,"Y"),


objGlsText.DbTextWrite(strRitiri,lPosRitiri),

strRitiri=objGlsText.DbTextNext(),++
lPosRitiri):(strRitiri=objGlsText.DbTextNext(),++lPosRitiri);








objGlsTextRE.DbTextClose(),
objGlsText.DbTextClose(),

Ti.App.Properties.removeProperty("skipEyeKnow"),

"function"==typeof onSemaphoreCallback&&
onSemaphoreCallback();


},

modRitiri.prototype.TransmitEsitiAndListaConsegne=function(ftpObj){var


sFileName,
sRemoteName,
i,result=!0,
dirs=[],

path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData();

dirs=objlibFileSystem.GetFilesList(glsGlobal.DIR_FTPUPLOADPATH);


for(var counter=0,
ln=dirs.length;counter<ln;counter++)


if(sFileName=dirs[counter],!0===objlibFileSystem.IsFile(glsGlobal.DIR_FTPUPLOADPATH+sFileName)&&0<objlibFileSystem.FileSize(glsGlobal.DIR_FTPUPLOADPATH+sFileName)){


if(sRemoteName=sFileName,!1==ftpObj.SendFileFtp(glsGlobal.DIR_FTPUPLOADPATH+sFileName,sRemoteName))


return result=!1,result;


"RE_"==sRemoteName.substr(0,3)?

0<ftpObj.GetSizeFileFtp(sRemoteName)&&

objlibFileSystem.DeleteFile(glsGlobal.DIR_FTPUPLOADPATH+sFileName):


objlibFileSystem.DeleteFile(glsGlobal.DIR_FTPUPLOADPATH+sFileName);




}





return result=!0,result;
},

modRitiri.prototype.TransmitFirmeDigitali=function(ftpObj){


var fileInfos=[];
fileInfos=objlibFileSystem.GetFilesList(glsGlobal.DIR_TRXFIRMEDIGITALIPATH);

for(var


sFileName,counter=0,ln=fileInfos.length;counter<ln;counter++)

if(sFileName=fileInfos[counter],-1===sFileName.indexOf(".zip"));else



{

var sPathFileName=sFileName;

!0===objlibFileSystem.IsFile(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sPathFileName)&&0<objlibFileSystem.FileSize(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sPathFileName)&&
!0==ftpObj.SendFileFtp(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sPathFileName,"_tmp"+sFileName)&&

!0==ftpObj.RenameFileFtp("_tmp"+sFileName,sFileName)&&
objlibFileSystem.DeleteFile(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sPathFileName);



}



},

modRitiri.prototype.TransmitFirmeDigitaliWIFI=function(ftpObj){var

FirmeDigitaliPresence=!1,
fileInfos=[],
sFileName="";

GlsGeneral.WriteLog("OK - Controllo presenza firma digitali non trasmesse con EyeKnow."),

fileInfos=objlibFileSystem.GetFilesList(glsGlobal.DIR_TRXFIRMEDIGITALIPATH);
for(var counter=0,
ln=fileInfos.length;counter<ln;counter++)


if(sFileName=fileInfos[counter],-1!=sFileName.indexOf(".zip")){
FirmeDigitaliPresence=!0;
break;
}


if(!1==FirmeDigitaliPresence)

return void GlsGeneral.WriteLog("OK - Tutte le firme digitali sono state trasmesse con EyeKnow.");var


GlsFtpAddress=settingsManager.getValue("GlsFtpAddress"),
ftpObj=require("/gls_moduli/ftp").createFtpManager();

if(!1==ftpObj.ConnectFtp(GlsFtpAddress,glsGlobal.FTP_UTENTE,glsGlobal.FTP_PASSWORD))


return GlsGeneral.WriteLog("NOT OK - Connessione al server Gls "+GlsFtpAddress+" tramite Wifi non avvenuta."),void ftpObj.DeAllocateFtpObj();


GlsGeneral.WriteLog("OK - Connessione al server Gls "+GlsFtpAddress+" tramite Wifi  avvenuta.");var


sSede=settingsManager.getValue("sSede"),
iAutista=settingsManager.getValue("iAutista"),
casellaFtp=sSede.trim().toUpperCase()+"/"+padLeft("0000",iAutista);


if(!1==ftpObj.ChangeDirFtp(casellaFtp))



return ftpObj.CloseFtp(),ftpObj.DeAllocateFtpObj(),void GlsGeneral.WriteLog("NOT OK - Accesso alla cartella "+casellaFtp+" del server ftp "+GlsFtpAddress+" tramite Wifi non avvenuta.");


for(var counter=0,
ln=fileInfos.length;counter<ln;counter++)
sFileName=fileInfos[counter],

-1!=sFileName.indexOf(".zip")&&

!0===objlibFileSystem.IsFile(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sFileName)&&0<objlibFileSystem.FileSize(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sFileName)&&(
!0==ftpObj.SendFileFtp(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sFileName,"_tmp"+sFileName)?

!0===ftpObj.RenameFileFtp("_tmp"+sFileName,sFileName)?(
GlsGeneral.WriteLog("OK - Trasmissione firma "+sFileName+" al server FTP Gls "+GlsFtpAddress+" tramite Wifi avvenuta."),

objlibFileSystem.DeleteFile(glsGlobal.DIR_TRXFIRMEDIGITALIPATH+sFileName)):

GlsGeneral.WriteLog("NOT OK - Trasmissione firma "+sFileName+" al server FTP Gls "+GlsFtpAddress+" tramite Wifi non avvenuta."):


GlsGeneral.WriteLog("NOT OK - Trasmissione firma "+sFileName+" al server FTP Gls "+GlsFtpAddress+" tramite Wifi non avvenuta."));





ftpObj.CloseFtp(),
ftpObj.DeAllocateFtpObj();
},

modRitiri.prototype.TransmitListaRitiriRicevuti=function(ftpObj){

var result=!0;
try{var
sFileName,
sRemoteName,
i,
dirs=[],

path=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData();

dirs=objlibFileSystem.GetFilesList(glsGlobal.DIR_FTPUPLOADPATH);

for(var counter=0,
ln=dirs.length;counter<ln;counter++)

if("RR_"==dirs[counter].toUpperCase().substr(0,3)&&(

sFileName=dirs[counter],

!0===objlibFileSystem.IsFile(glsGlobal.DIR_FTPUPLOADPATH+sFileName)&&0<objlibFileSystem.FileSize(glsGlobal.DIR_FTPUPLOADPATH+sFileName))){


if(sRemoteName=sFileName,!1==ftpObj.SendFileFtp(glsGlobal.DIR_FTPUPLOADPATH+sFileName,sRemoteName))


return result=!1,result;


if(0<ftpObj.GetSizeFileFtp(sRemoteName))

objlibFileSystem.DeleteFile(glsGlobal.DIR_FTPUPLOADPATH+sFileName);else


return result=!1,result;




}





result=!0;

}catch(exception){

}

return result;

},

modRitiri.prototype.TimeStampFileName=function(filename){var

TimeStampFileName="",
Now=getDateTimeObject();



















return"CO"==filename?(TimeStampFileName=TimeStampFileName.concat("CO_",settingsManager.getValue("sSede").toUpperCase(),padLeft("0000",settingsManager.getValue("iAutista")),"_"),TimeStampFileName=TimeStampFileName.concat(Now.day.toString(),"",Now.month.toString(),GlsUtil.Right(Now.year,2),"_"),TimeStampFileName=TimeStampFileName.concat(Now.hours.toString(),"",Now.minutes.toString(),"",Now.seconds.toString())):"RE"==filename&&(TimeStampFileName=TimeStampFileName.concat("RE_",settingsManager.getValue("sSede").toUpperCase(),padLeft("0000",settingsManager.getValue("iAutista")),"_"),TimeStampFileName=TimeStampFileName.concat(Now.day.toString(),"",Now.month.toString(),GlsUtil.Right(Now.year,2),"_"),TimeStampFileName=TimeStampFileName.concat(Now.hours.toString(),"",Now.minutes.toString(),"",Now.seconds.toString())),TimeStampFileName;
},

exports.createModRitiriManager=function(){
return new modRitiri;
};