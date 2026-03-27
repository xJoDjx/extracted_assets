var


MemoryConsegne=[],
debugInfoEnabled=!0,
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),
GlsGps=require("/gls_moduli/Gps").createGpsManager(),


settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager();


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

function missing(obj){
return obj===void 0||null===obj;
};


var GestioneConsegne=function(){

};

GestioneConsegne.prototype.removeConsegna=function(indexToRemove){
0<=indexToRemove&&indexToRemove<MemoryConsegne.length&&
MemoryConsegne.splice(indexToRemove,1);

},


GestioneConsegne.prototype.updateConsegna=function(indexToUpdate,consegna){

0<=indexToUpdate&&indexToUpdate<MemoryConsegne.length&&(
MemoryConsegne[indexToUpdate]=consegna);


},


GestioneConsegne.prototype.addConsegna=function(consegna){

MemoryConsegne.push(consegna);

},

GestioneConsegne.prototype.LoadConsegneInRam=function(){

var fileconsegne=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




return fileconsegne.DbTextOpenOnly(glsGlobal.FILE_CONSEGNE),MemoryConsegne=fileconsegne.GetMemoryFile().slice(),fileconsegne.DbTextClose(),MemoryConsegne.length;

},

GestioneConsegne.prototype.UnLoadConsegneInRam=function(){
MemoryConsegne=[];
},

GestioneConsegne.prototype.GetMemoryConsegne=function(){
return MemoryConsegne;
},


GestioneConsegne.prototype.CheckAllERodTipo1=function(){






for(var strResult="",consegna="",columns=[],tipoErod1=!1,i=0;i<MemoryConsegne.length;i++)

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9),
tipoErod1=!("1"!=columns[41].trim()),

!0==tipoErod1&&

0==+columns[59].trim()&&(
strResult+=consegna+",");


}
catch(e){
}




strResult&&(
strResult=strResult.substring(0,strResult.length-1));
;


return strResult;
},


GestioneConsegne.prototype.GetIdxConsegna=function(nsped){






for(var consegna="",columns=[],idx=0,strResult=-1,i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

consegna.trim().toUpperCase()===nsped.trim().toUpperCase()&&(


strResult=idx),


idx++;
}

return strResult;
},


GestioneConsegne.prototype.GetSiglaSedeFromFileConsegne=function(){



for(var columns=[],strResult="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
strResult=GlsUtil.Mid(columns[28],15,2).toUpperCase();

}
catch(e){
strResult="";
}


break;
}

return strResult;
},


GestioneConsegne.prototype.GetAssignedSped=function(){

var strResult=0;

try{
strResult=MemoryConsegne.length;
}
catch(e){
}

return strResult;

},


GestioneConsegne.prototype.GetAssignedColli=function(){





for(var colli=0,AssignedColli=0,columns=[],i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
colli=""===columns[17].trim()?0:parseInt(columns[17],10);
}
catch(e){
colli=0;
}

AssignedColli+=colli;
}

return AssignedColli;
},


GestioneConsegne.prototype.GetAssignedCollixSped=function(nsped){





for(var AssignedCollixSped=0,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

consegna.trim().toUpperCase()===nsped.trim().toUpperCase()&&(
AssignedCollixSped=""===columns[17].trim()?0:parseInt(columns[17],10));



}

return AssignedCollixSped;
},


GestioneConsegne.prototype.GetColliNonConformixSped=function(nsped){





for(var ColliNonConformixSped=0,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

consegna.trim().toUpperCase()===nsped.trim().toUpperCase()&&(
ColliNonConformixSped=""===columns[57].trim()?0:parseInt(columns[57],10));



}

return ColliNonConformixSped;
},


GestioneConsegne.prototype.GetMittentexSped=function(nsped){





for(var MittentexSped="",columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
MittentexSped=GlsUtil.Left(columns[7],20);
break;
}

}

return MittentexSped;
},


GestioneConsegne.prototype.IsServizioTimbroxSped=function(nsped){





for(var ServizioTimbroxSped=!1,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
ServizioTimbroxSped=!("S"!==columns[43].trim().toUpperCase());
break;
}
}

return ServizioTimbroxSped;
},


GestioneConsegne.prototype.IsIdentPINxSped=function(nsped){





for(var IdentPINxSped=!1,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
IdentPINxSped=""!==columns[56].trim();
break;
}
}

return IdentPINxSped;
},


GestioneConsegne.prototype.GetIdentPINxSped=function(nsped){





for(var IdentPINxSped="",columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
IdentPINxSped=columns[56].trim();
break;
}
}

return IdentPINxSped;
},


GestioneConsegne.prototype.IsServizioContentCheckxSped=function(nsped){





for(var ServizioContentCheckxSped=!1,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
ServizioContentCheckxSped=!("S"!==columns[58].trim().toUpperCase());
break;
}
}

return ServizioContentCheckxSped;
},


GestioneConsegne.prototype.IsERodTipo1xSped=function(nsped){





for(var ERodTipo1xSped=!1,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
ERodTipo1xSped=!("1"!==columns[41].trim());
break;
}
}

return ERodTipo1xSped;
},

GestioneConsegne.prototype.GetAssignedIncassoxSped=function(nsped){





for(var AssignedIncassoxSped=0,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

consegna.trim().toUpperCase()===nsped.trim().toUpperCase()&&(
AssignedIncassoxSped=""===columns[21].trim()?0:parseFloat(columns[21].replace(",","."),10));



}

return AssignedIncassoxSped;
},


GestioneConsegne.prototype.GetAssignedModalitaIncassoxSped=function(nsped){





for(var AssignedModalitaIncassoxSped="",columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

consegna.trim().toUpperCase()===nsped.trim().toUpperCase()&&(
AssignedModalitaIncassoxSped=columns[62].trim().toUpperCase());


}

return AssignedModalitaIncassoxSped;
},


GestioneConsegne.prototype.GetBarcodeDocumentxSped=function(nsped){






for(var BarcodeDocumentxSped="",numPagesDocument=0,columns=[],consegna="",i=0;i<MemoryConsegne.length;i++){

try{
columns=MemoryConsegne[i].split(String.fromCharCode(172)),
consegna=columns[2]+GlsUtil.padding_left(columns[3],"0",9);
}
catch(e){
consegna="";
}

if(consegna.trim().toUpperCase()===nsped.trim().toUpperCase()){
numPagesDocument=""===columns[59].trim()?0:parseInt(columns[59].trim(),10);
break;
}

}

if(0===numPagesDocument)
return BarcodeDocumentxSped;


for(var Page=1;Page<=numPagesDocument;Page++)
BarcodeDocumentxSped+=nsped.trim().toUpperCase()+GlsUtil.padding_left(Page,"0",2)+GlsUtil.padding_left(numPagesDocument,"0",2)+";";




BarcodeDocumentxSped&&(
BarcodeDocumentxSped=BarcodeDocumentxSped.substring(0,BarcodeDocumentxSped.length-1));
;

return BarcodeDocumentxSped;
},

GestioneConsegne.prototype.CreateListaConsegnexEyeKnowProcess=function(){

Ti.App.Properties.setString("skipEyeKnow","SKIP");var

latitude=settingsManager.getValue("gpsLatitude"),
longitude=settingsManager.getValue("gpsLongitude"),
altitude=settingsManager.getValue("gpsAltitude"),
timestamp=settingsManager.getValue("gpsTimestamp"),

ListaConsegne="CO",

fListaConsegne=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),

moment=require("/libraries/moment/moment"),
strDati="",
strConsegne="",
lPosConsegne=0,
time_t=moment().unix(),
sSede=settingsManager.getValue("sSede"),
iAutista=settingsManager.getValue("iAutista");for(


fListaConsegne.DbTextOpenOrCreate(glsGlobal.DIR_FTPUPLOAD_TMP+ListaConsegne),


fDati.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),

strDati=fDati.DbTextFirst(),

lPosConsegne=1;


""!=strDati.trim();)


"N"==strDati[58]&&(


strConsegne=sSede.trim().toUpperCase()+"|"+GlsUtil.RiempiZeroSx(iAutista,4)+"|",


strConsegne=strConsegne+strDati+"|",


strConsegne=strConsegne+GlsGeneral.DownloadFileName()+"|",


strConsegne=strConsegne+time_t+"|",


strConsegne=strConsegne+latitude+"|",


strConsegne=strConsegne+longitude+"|",


strConsegne=strConsegne+altitude+"|",


strConsegne+="|",


strConsegne+=strDati[59],

fListaConsegne.DbTextAppend(strConsegne),


strDati=GlsUtil.replaceAt(strDati,58,"Y"),

fDati.DbTextWrite(strDati,lPosConsegne)),



strDati=fDati.DbTextNext(),
lPosConsegne+=1;



fDati.DbTextClose(),
fListaConsegne.DbTextClose(),

Ti.App.Properties.removeProperty("skipEyeKnow");

},

GestioneConsegne.prototype.ScriviConsegna=function(txtCollo){var

sRecord="",
sCodice="",
lRecord=0,
iAutista=settingsManager.getValue("iAutista"),
UltimaFirma=settingsManager.getValue("UltimaFirma"),
RiservaDiControllo=settingsManager.getValue("RiservaDiControllo"),


Now=getDateTimeObject();


sCodice=GlsUtil.Left(txtCollo,11),

sRecord="C",
sRecord+=sCodice,
sRecord+=GlsUtil.AdaptStr(UltimaFirma.trim(),32),
sRecord=sRecord+GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sRecord+=GlsUtil.RiempiZeroSx(iAutista,4).trim(),
sRecord+="N",



sRecord+=!0==RiservaDiControllo?"S":


"N",



sRecord+=!0==this.IsIdentPINxSped(txtCollo)?"S":

" ";var


latitude=settingsManager.getValue("gpsLatitude"),
longitude=settingsManager.getValue("gpsLongitude"),
altitude=settingsManager.getValue("gpsAltitude"),
timestamp=settingsManager.getValue("gpsTimestamp");

sRecord+=GlsUtil.AdaptStr(latitude,10),
sRecord+=GlsUtil.AdaptStr(longitude,10),
sRecord+=GlsUtil.AdaptStr(altitude,4);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
lRecord=fDati.DbTextFind(sCodice,2),
fDati.DbTextClose(),


0<lRecord?
GlsGeneral.ScriviRecordAutisti(sRecord,lRecord):

GlsGeneral.AppendiRecordAutisti(sRecord),



Ti.API.info("#########################################\tin ScriviConsegna - scrittura in file GPS per CONSEGNA "+sCodice+"   \t#######################################################################"),
GlsGps.AddInfoGpsFile(glsGlobal.TagTipoAquisizione.CONSEGNA,sCodice),
Ti.API.info("#########################################\tin ScriviConsegna - dopo scrittura in file GPS per CONSEGNA "+sCodice+"   \t#######################################################################");


},

GestioneConsegne.prototype.ScriviConsegnaTemporanea=function(txtCollo,InfoConsParziale){var

sRecord="",
sCodice="",
note="",
lRecord=0,
iAutista=settingsManager.getValue("iAutista"),
UltimaFirma=settingsManager.getValue("UltimaFirma"),
RiservaDiControllo=settingsManager.getValue("RiservaDiControllo"),
Now=getDateTimeObject();


note=""==UltimaFirma.trim()?InfoConsParziale.trim():

""==InfoConsParziale.trim()?
UltimaFirma.trim():

GlsUtil.Left(UltimaFirma.trim(),23)+" "+InfoConsParziale.trim(),




sCodice=GlsUtil.Left(txtCollo,11),
sRecord="C",
sRecord+=sCodice,
sRecord+=GlsUtil.AdaptStr(note.trim(),32),
sRecord=sRecord+GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sRecord+=GlsUtil.RiempiZeroSx(iAutista,4).trim(),
sRecord+="N",



sRecord+=!0==RiservaDiControllo?"S":


"N",



sRecord+=!0==this.IsIdentPINxSped(txtCollo)?"S":

" ";var


latitude=settingsManager.getValue("gpsLatitude"),
longitude=settingsManager.getValue("gpsLongitude"),
altitude=settingsManager.getValue("gpsAltitude"),
timestamp=settingsManager.getValue("gpsTimestamp");

sRecord+=GlsUtil.AdaptStr(latitude,10),
sRecord+=GlsUtil.AdaptStr(longitude,10),
sRecord+=GlsUtil.AdaptStr(altitude,4);

var fDatiTemp=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDatiTemp.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLADATITEMP),
lRecord=fDatiTemp.DbTextFind(sCodice,2),
fDatiTemp.DbTextClose(),


0<lRecord?
GlsGeneral.ScriviRecordAutistiTemp(sRecord,lRecord):

GlsGeneral.AppendiRecordAutistiTemp(sRecord),


Ti.API.info("#########################################\tin ScriviConsegnaTemporanea - scrittura in file GPS per CONSEGNA TEMPORANEA"+sCodice+"   \t#######################################################################"),
GlsGps.AddInfoGpsFile(glsGlobal.TagTipoAquisizione.CONSEGNA,sCodice),
Ti.API.info("#########################################\tin ScriviConsegnaTemporanea - dopo scrittura in file GPS per CONSEGNA TEMPORANEA "+sCodice+"   \t#######################################################################");


},

GestioneConsegne.prototype.ScriviNonConsegna=function(PassCodice,CodCaus){var

sRecord="",
sCodice="",
lRecord=0,
iAutista=settingsManager.getValue("iAutista"),
Now=getDateTimeObject();


sCodice=GlsUtil.Left(PassCodice,11),

sRecord="N",
sRecord+=sCodice,
sRecord+=GlsUtil.AdaptStr(CodCaus,32),
sRecord=sRecord+GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sRecord+=GlsUtil.RiempiZeroSx(iAutista,4).trim(),
sRecord+="N",


sRecord+="N",


sRecord+=!0==this.IsIdentPINxSped(PassCodice)?"S":

" ";var


latitude=settingsManager.getValue("gpsLatitude"),
longitude=settingsManager.getValue("gpsLongitude"),
altitude=settingsManager.getValue("gpsAltitude"),
timestamp=settingsManager.getValue("gpsTimestamp");

sRecord+=GlsUtil.AdaptStr(latitude,10),
sRecord+=GlsUtil.AdaptStr(longitude,10),
sRecord+=GlsUtil.AdaptStr(altitude,4);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
lRecord=fDati.DbTextFind(sCodice,2),
fDati.DbTextClose(),



0<lRecord?
GlsGeneral.ScriviRecordAutisti(sRecord,lRecord):

GlsGeneral.AppendiRecordAutisti(sRecord),


Ti.API.info("#########################################\tin ScriviNonConsegna - scrittura in file GPS per NON CONSEGNA "+sCodice+"   \t#######################################################################"),
GlsGps.AddInfoGpsFile(glsGlobal.TagTipoAquisizione.NONCONSEGNA,sCodice),
Ti.API.info("#########################################\tin ScriviNonConsegna - dopo scrittura in file GPS per NON CONSEGNA  "+sCodice+"   \t#######################################################################");
},


GestioneConsegne.prototype.AnnullaConsegneTemparanee=function(){


objlibFileSystem.DeleteFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATITEMP);

},

GestioneConsegne.prototype.AccettaConsegneTemporanee=function(){var
sResRecord="",
lRecord=0,
sconsegna="";

if(!1!=objlibFileSystem.ExistFile(glsGlobal.DATAPATH+glsGlobal.TABELLADATITEMP)){var

fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
fDatiTemp=require("/gls_moduli/libTextDataBase").createlibTextDataBase();for(

fDatiTemp.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLADATITEMP),


sRecord=fDatiTemp.DbTextFirst();
""!=sRecord.trim();)

sconsegna=GlsUtil.Mid(sRecord,2,11),

fDati.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
lRecord=fDati.DbTextFind(sconsegna,2),
fDati.DbTextClose(),


0<lRecord?
GlsGeneral.ScriviRecordAutisti(sRecord,lRecord):

GlsGeneral.AppendiRecordAutisti(sRecord),


sRecord=fDatiTemp.DbTextNext();

fDatiTemp.DbTextClose(),

this.AnnullaConsegneTemparanee()}
},
exports.createGestioneConsegne=function(){
return new GestioneConsegne;
};