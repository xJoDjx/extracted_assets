var

GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),


MemoryIdentPin=[],
debugInfoEnabled=!0;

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


var GestioneIdentPIN=function(){
};

GestioneIdentPIN.prototype.GetMemoryIdentPin=function(){
return MemoryIdentPin;
},

GestioneIdentPIN.prototype.GetNumSpedIdentPIN=function(){
return MemoryIdentPin.length;
},

GestioneIdentPIN.prototype.AddInitialStateIdentPINInRam=function(sCodice){
MemoryIdentPin.push(sCodice.substring(0,11)+"|3");
},

GestioneIdentPIN.prototype.RemoveStateIdentPINInRam=function(){
MemoryIdentPin=[];
},

GestioneIdentPIN.prototype.ExistIdentPINInRam=function(sCodice){var _StringfromCharCode=






String.fromCharCode;ExistIdentPINInRam=!1;for(var columns=[],i=0;i<MemoryIdentPin.length;i++)

if(columns=MemoryIdentPin[i].split(_StringfromCharCode(124)),columns[0].trim().toUpperCase()===sCodice.trim().toUpperCase()){
ExistIdentPINInRam=!0;
break;
}


return ExistIdentPINInRam;
},

GestioneIdentPIN.prototype.GetTentativiIdentPINxSped=function(nsped){




for(var _StringfromCharCode2=

String.fromCharCode,TentativiIdentPINxSped=0,columns=[],i=0;i<MemoryIdentPin.length;i++)

if(columns=MemoryIdentPin[i].split(_StringfromCharCode2(124)),columns[0].trim().toUpperCase()===nsped.trim().toUpperCase()){
TentativiIdentPINxSped=""===columns[1].trim()?0:parseInt(columns[1],10);
break;
}


return TentativiIdentPINxSped;
},

GestioneIdentPIN.prototype.SetTentativiIdentPINxSped=function(nsped,ntentativi){



for(var _StringfromCharCode3=

String.fromCharCode,columns=[],i=0;i<MemoryIdentPin.length;i++)

if(columns=MemoryIdentPin[i].split(_StringfromCharCode3(124)),columns[0].trim().toUpperCase()===nsped.trim().toUpperCase()){
MemoryIdentPin[i]=columns[0].trim().toUpperCase()+_StringfromCharCode3(124)+ntentativi.toString().trim();
break;
}

},

GestioneIdentPIN.prototype.CryptIdentPIN=function(identpin){var

cryptPIN="",
tmpstr="";




if(identpin=identpin.trim(),""==identpin)return cryptPIN;
if(4>identpin.length)return cryptPIN;
if(12<identpin.length)return cryptPIN;


for(var i=1;i<=identpin.length;i+=2)

tmpstr=GlsUtil.Mid(identpin,i,2),

cryptPIN+=GlsUtil.StrReverse(tmpstr);




var result=GlsUtil.StrReverse(cryptPIN);
return result;

},

GestioneIdentPIN.prototype.ScriviNonConsegnabilixPinErrato=function(){






for(var item,SpedPIN="",statoPIN="",i=0;i<MemoryIdentPin.length;i++)

item=MemoryIdentPin[i].split("|"),
SpedPIN=item[0].trim(),
statoPIN=item[1].trim(),

0==statoPIN&&
this.WriteOnDiskBadIdentPIN(SpedPIN);




},

GestioneIdentPIN.prototype.WriteOnDiskBadIdentPIN=function(PassCodice){var

iAutista=settingsManager.getValue("iAutista"),
Now=getDateTimeObject(),
sRecord="",
lRecord=0,
sCodice="",
causale="76";


sCodice=GlsUtil.Left(PassCodice,11),
sRecord="N",
sRecord+=sCodice,
sRecord+=GlsUtil.AdaptStr(causale,32),
sRecord=sRecord+GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes,
sRecord+=GlsUtil.RiempiZeroSx(iAutista,4).trim(),
sRecord+="N",


sRecord+="N",


sRecord+="S";

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(glsGlobal.DATAPATH+glsGlobal.TABELLADATI),
lRecord=fDati.DbTextFind(sCodice,2),
fDati.DbTextClose();

var GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral();


0<lRecord?
GlsGeneral.ScriviRecordAutisti(sRecord,lRecord):

GlsGeneral.AppendiRecordAutisti(sRecord);


},

exports.createGestioneIdentPIN=function(){
return new GestioneIdentPIN;
};