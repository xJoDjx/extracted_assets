var




iniFile,
splitchar,libIniFileManager=function(){},
mFileName="",
settings=[],
sections=[],
_debug=!1,


startSection="[dati_gls/GLSApps/Setup.ini]";



function strStartsWith(str,prefix){
return 0===str.indexOf(prefix);
};


function WriteLog(lstrMessage){var

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem();

try{var
lstrMyDate="",
lstrMyTime="",
lstrLogMessage="",
Now=getDateTimeObject();


lstrMyDate=Now.day+"/"+Now.month+"/"+Now.year,
lstrMyTime=Now.hours+":"+Now.minutes+":"+Now.seconds,
lstrLogMessage=lstrMyDate+" "+lstrMyTime+" "+lstrMessage;

var log=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_LOGFILE);
log.exists()&&(
log.write(lstrLogMessage+"\r\n",!0),
Ti.API.info("###################### WRITELOG "+lstrLogMessage+" ######################"));


}catch(exception){
Ti.API.info("###################### WRITELOG exception ####################"),
objlibFileSystem.CopyFile(glsGlobal.FILE_LOGFILE,glsGlobal.FILE_BADLOGFILE),
objlibFileSystem.DeleteFile(glsGlobal.FILE_LOGFILE);
}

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



function lineTerminator(strRiga){return(
-1<strRiga.indexOf("\r\n")?
"\r\n":

"\n");

};








libIniFileManager.prototype.init=function(iniFileName){

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(
mFileName=iniFileName.trim(),

this.LoadIniToDataset());



},






libIniFileManager.prototype.forceInit=function(iniFileName){



if(WriteLog("######### libIniFile - FORCE INIT: "+iniFileName),""==iniFileName.trim())

return void WriteLog("######### libIniFile - FORCE INIT VUOTO");




var mDs=Ti.Filesystem.getFile(iniFileName);

if(mDs.exists()){


var ct=mDs.read().text;

""!=ct.trim()&&strStartsWith(ct,startSection)?(



settings=[],
sections=[],
mFileName=iniFileName.trim(),

this.LoadIniToDataset()):


WriteLog("#########  libIniFile - FORCE INIT: "+iniFileName+" esiste ma contenuto non valido "+ct);

}else
WriteLog("#########  libIniFile - FORCE INIT: "+iniFileName+" non esiste");


},





libIniFileManager.prototype.getContent=function(){

var mDs=Ti.Filesystem.getFile(mFileName);

if(mDs.exists()){


var contents=mDs.read().text;

return contents;
}
return"ERROR";


},






libIniFileManager.prototype.sections=function(){

return sections;

},






libIniFileManager.prototype.getAllSettings=function(){

return settings;

},









libIniFileManager.prototype.readString=function(section,key,defaultValue,iniFileName){
var _defValue="";
















return defaultValue&&(_defValue=defaultValue),iniFileName&&""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(mFileName=iniFileName.trim(),this.LoadIniToDataset()),this.Read(section,key,_defValue);
},









libIniFileManager.prototype.readInteger=function(section,key,defaultValue,iniFileName){

var _defValue=0;

defaultValue&&
"NaN"!=defaultValue.parseInt()&&(
_defValue=defaultValue),



iniFileName&&

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(
mFileName=iniFileName.trim(),

this.LoadIniToDataset());var





result=this.Read(section,key,_defValue),

numb=result.parseInt();return(

"NaN"==numb?


0:numb);


},









libIniFileManager.prototype.writeString=function(section,key,value,iniFileName){

WriteLog("######### libIniFile - writeString: "+JSON.stringify({section:section,key:key,value:value,iniFileName:iniFileName})),

iniFileName&&

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(
mFileName=iniFileName.trim(),

this.LoadIniToDataset()),





!isNaN(parseFloat(value))&&isFinite(value)&&(
value=value.toString()),



this.Write(section,key,value);





},









libIniFileManager.prototype.writeInteger=function(section,key,defaultValue,iniFileName){

iniFileName&&

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(
mFileName=iniFileName.trim(),

this.LoadIniToDataset()),






this.Write(section,key,value.toString());





},







libIniFileManager.prototype.deleteSection=function(section,iniFileName){

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(

mFileName=iniFileName.trim(),

settings=[],
sections=[],

this.LoadIniToDataset());


for(var counter=0,
ln=settings.length;counter<ln;counter++)

if(settings[counter].sectionName==section.trim()){

settings.splice(counter,1);

break;
}



this.DumpDatasetToIni();

},








libIniFileManager.prototype.changeSection=function(section,newSection,iniFileName){

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(

mFileName=iniFileName.trim(),

settings=[],
sections=[],

this.LoadIniToDataset());



for(var counter=0,
ln=settings.length;counter<ln;counter++)

if(settings[counter].sectionName==section.trim()){

settings[counter].sectionName=newSection.trim();

break;
}



this.DumpDatasetToIni();

},






libIniFileManager.prototype.fileName=function(iniFileName){

""!=iniFileName.trim()&&iniFileName.trim()!=mFileName&&(
mFileName=iniFileName.trim(),

this.LoadIniToDataset());



},




libIniFileManager.prototype.Read=function(section,key,defaultValue){
if(0<settings.length)

for(var counter=0,
ln=settings.length;counter<ln;counter++)

if(settings[counter].sectionName==section.trim()){

for(var index=0,
lind=settings[counter].items.length;index<lind;index++)
if(settings[counter].items[index].key==key.trim())
return settings[counter].items[index].value;



break;
}





return defaultValue;

},


libIniFileManager.prototype.Write=function(section,key,value){


value==null&&(
value="");

for(var counter=0,
ln=settings.length;counter<ln;counter++)

if(settings[counter].sectionName==section.trim()){


for(var found=!1,index=0,
lind=settings[counter].items.length;index<lind;index++)

settings[counter].items[index].key==key.trim()&&(


settings[counter].items[index].value=null!==value&&""!=value?value.trim():value,

found=!0);



found||

settings[counter].items.push({
key:key.trim(),
value:null!==value&&""!==value?value.trim():value});




break;
}






this.DumpDatasetToIni();


},


libIniFileManager.prototype.LoadIniToDataset=function(){

var mDs=Ti.Filesystem.getFile(mFileName);

if(mDs.exists()){


var contents=mDs.read().text;


splitchar=lineTerminator(contents);


var rows=contents.split(splitchar);



rows=rows.filter(Boolean);





for(var


rw,current_section="default",default_section="default",current_index=-1,counter=0,ln=rows.length;counter<ln;counter++)

if(rw=rows[counter],""!=rw&&";"!=rw[0])

if("["==rw[0]&&"]"==rw[rw.length-1]){



var section=rw.replace("[","").trim();
section=section.replace("]","").trim(),

settings[section]||(




current_index++,
sections.push(section),
settings.push({
sectionName:section,
items:[]}),


current_section=section);




}else{



var parts=rw.split("=");

2==parts.length&&



settings[current_index].items.push({
key:parts[0].trim(),
value:parts[1].trim()});





}





}else;





},


libIniFileManager.prototype.DumpDatasetToIni=function(){



for(var contents="",counter=0,ln=settings.length;counter<ln;counter++){

contents=contents+"["+settings[counter].sectionName+"]"+splitchar;

for(var index=0,
lind=settings[counter].items.length;index<lind;index++)

contents=contents+settings[counter].items[index].key+"="+settings[counter].items[index].value+splitchar;


}

if(""==contents.trim()){
WriteLog("#########  libIniFile - DumpDatasetToIni: nessun contenuto da salvare --> "+JSON.stringify(settings));



var ct=this.getContent();









return void("ERROR"!=ct&&""!=ct?this.LoadIniToDataset():(WriteLog("#########  libIniFile - DumpDatasetToIni: nessun contenuto da usare nemmeno con getcontent --> "+ct),WriteLog("#########  libIniFile - DumpDatasetToIni: nome file ini interno --> "+mFileName)));
}


var org=Ti.Filesystem.getFile(mFileName);

org.exists()&&
org.deleteFile(),


org=null,

org=Ti.Filesystem.getFile(mFileName),

org.write(contents),

org=null;

},



exports.createLibIniFileManager=function(){

return new libIniFileManager;
};