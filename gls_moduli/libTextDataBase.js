var





passwordEnc=require("libraries/encryption/aesPassword").aesPassword(),
decrypter=require("libraries/encryption/encrypt"),

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,

terminatore=function(strRiga){return(
-1<strRiga.indexOf("\r\n")?

"\r\n":


"\n");

},

ActivePath=function(){

return require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator;

},


libTextDataBase=function(){

this.FileHandle=null,
this.MemoryFile=[],
this.iRec=0,
this.splitchar="\r\n",
this.toFlush=!1,
this.objGlsUtil=require("gls_moduli/GlsUtil").createGlsUtil(),

this.crypted=!0;

};


libTextDataBase.prototype.isFileToCrypt=function(sFileName){return!(

-1<sFileName.indexOf(glsGlobal.FILE_LOGFILE_NAME))&&!(



-1<sFileName.indexOf(glsGlobal.FILE_TMPLOGFILE_NAME));





},


libTextDataBase.prototype.RemoveItem=function(indexToRemove){

0<indexToRemove&&indexToRemove<this.MemoryFile.length&&(
this.MemoryFile.splice(indexToRemove,1),
this.toFlush=!0);


},


libTextDataBase.prototype.RemoveItemZeroBased=function(indexToRemove){

0<=indexToRemove&&indexToRemove<this.MemoryFile.length&&(
this.MemoryFile.splice(indexToRemove,1),
this.toFlush=!0);


},


libTextDataBase.prototype.DbTextCreate=function(sFileName){

if(null!=this.FileHandle)
return!1;

this.crypted=this.isFileToCrypt(sFileName);





try{





return this.MemoryFile=[],this.splitchar="\r\n",this.FileHandle=Ti.Filesystem.getFile(ActivePath(),sFileName),this.FileHandle.write("",!1);
}catch(e){
return!1;
}

return!1;
},


libTextDataBase.prototype.DbTextOpenOrCreate=function(sFileName){

if(null!=this.FileHandle)
return!1;

this.crypted=this.isFileToCrypt(sFileName);






try{



if(this.FileHandle=Ti.Filesystem.getFile(ActivePath(),sFileName),this.FileHandle.exists()){var
file_stream=this.FileHandle.open(Ti.Filesystem.MODE_READ),
myblob=this.FileHandle.read(),
blobStream=Ti.Stream.createStream({
source:myblob,
mode:Ti.Stream.MODE_READ}),

buffer=Ti.createBuffer({
length:myblob.length}),

bytes=blobStream.read(buffer),
contents=Ti.Codec.decodeString({
source:buffer,
charset:Ti.Codec.CHARSET_ISO_LATIN_1});



if(!0===Ti.App.Properties.getBool("byod_encryption")&&!0===this.crypted){var


blb_enc=this.FileHandle.read().text,


blb_dec=decrypter.Aes.Ctr.decrypt(blb_enc,passwordEnc,256),


newBlobContent=Ti.Utils.base64decode(blb_dec);

blobStream=Ti.Stream.createStream({
source:newBlobContent,
mode:Ti.Stream.MODE_READ});

var buffer_dec=Ti.createBuffer({
length:newBlobContent.length});


bytes=blobStream.read(buffer_dec),

contents=Ti.Codec.decodeString({
source:buffer_dec,
charset:Ti.Codec.CHARSET_UTF8});

}







return this.splitchar=terminatore(contents),this.MemoryFile=contents.split(this.splitchar),this.MemoryFile=this.MemoryFile.filter(Boolean),blobStream.close(),!0;
}


if(this.FileHandle.write("",!1))



return this.MemoryFile=[],this.splitchar="\r\n",!0;

}catch(e){
return!1;
}

return!1;
},

libTextDataBase.prototype.DbTextOpenOnly=function(sFileName){


if(null!=this.FileHandle)
return!1;

this.crypted=this.isFileToCrypt(sFileName);






try{



if(this.FileHandle=Ti.Filesystem.getFile(ActivePath(),sFileName),this.FileHandle.exists()){var
file_stream=this.FileHandle.open(Ti.Filesystem.MODE_READ),
myblob=this.FileHandle.read(),
blobStream=Ti.Stream.createStream({
source:myblob,
mode:Ti.Stream.MODE_READ}),

buffer=Ti.createBuffer({
length:myblob.length}),

bytes=blobStream.read(buffer),
contents=Ti.Codec.decodeString({
source:buffer,
charset:Ti.Codec.CHARSET_ISO_LATIN_1});



if(!0===Ti.App.Properties.getBool("byod_encryption")&&!0===this.crypted){var


blb_enc=this.FileHandle.read().text,


blb_dec=decrypter.Aes.Ctr.decrypt(blb_enc,passwordEnc,256),


newBlobContent=Ti.Utils.base64decode(blb_dec);

blobStream=Ti.Stream.createStream({
source:newBlobContent,
mode:Ti.Stream.MODE_READ});

var buffer_dec=Ti.createBuffer({
length:newBlobContent.length});


bytes=blobStream.read(buffer_dec),

contents=Ti.Codec.decodeString({
source:buffer_dec,
charset:Ti.Codec.CHARSET_UTF8});


}






return this.splitchar=terminatore(contents),this.MemoryFile=contents.split(this.splitchar),this.MemoryFile=this.MemoryFile.filter(Boolean),!0;
}

}catch(e){
return!1;
}

return!1;
},


libTextDataBase.prototype.GetMemoryFile=function(){
return this.MemoryFile;
},


libTextDataBase.prototype.DbTextCloseOnly=function(){

if(null==this.FileHandle)
return!1;

try{

this.FileHandle=null,
this.toFlush=!1,


this.crypted=!0,

this.iRec=0,
this.MemoryFile=[];
}catch(e){
}
},

libTextDataBase.prototype.DbTextClose=function(){

if(null==this.FileHandle)
return!1;

try{

if(!0==this.toFlush){

this.toFlush=!1;var
contents=this.MemoryFile.join(this.splitchar),




toBeWritten=contents+this.splitchar;


if(!0===Ti.App.Properties.getBool("byod_encryption")&&!0===this.crypted){

var dataB=Ti.Utils.base64encode(toBeWritten).toString();

toBeWritten=dataB;

var contentEncrypted=decrypter.Aes.Ctr.encrypt(toBeWritten,passwordEnc,256);

this.FileHandle.write(contentEncrypted);

}else{var

fileStream=Ti.Filesystem.openStream(Titanium.Filesystem.MODE_WRITE,this.FileHandle.nativePath),

buffer=Ti.createBuffer({
length:2*toBeWritten.length}),


length=Ti.Codec.encodeString({
source:toBeWritten,
dest:buffer,
charset:Ti.Codec.CHARSET_ISO_LATIN_1});


buffer.length=length;
var nWritten=fileStream.write(buffer);

fileStream.close(),

fileStream=null;
}

}

this.FileHandle=null,


this.crypted=!0,

this.iRec=0,
this.MemoryFile=[];
}catch(e){
}
},


libTextDataBase.prototype.DbTextFirst=function(){

try{return(
this.iRec=0,
0==this.MemoryFile.length?
"":


this.MemoryFile[this.iRec]);
}catch(e){
return"";
}
},


libTextDataBase.prototype.DbTextNext=function(){

try{return(
this.iRec=this.iRec+1<this.MemoryFile.length?this.iRec+1:this.MemoryFile.length,

this.iRec===this.MemoryFile.length?(
this.iRec=this.MemoryFile.length-1,
""):

this.MemoryFile[this.iRec]);
}catch(e){
return"";
}
},


libTextDataBase.prototype.DbTextPrev=function(){

try{return(
this.iRec=0>this.iRec-1?-1:this.iRec-1,
-1===this.iRec?(
this.iRec=0,
""):


this.MemoryFile[this.iRec]);
}catch(e){
return"";
}
},

libTextDataBase.prototype.DbTextRecordCount=function(){

try{
return this.MemoryFile.length;
}catch(e){
return 0;
}
},

libTextDataBase.prototype.DbTextMoveFirst=function(){
this.iRec=0;
},

libTextDataBase.prototype.DbTextMoveLast=function(){
this.iRec=this.MemoryFile.length-1;
},






libTextDataBase.prototype.DbTextFind=function(sString,lPos){

try{
for(var i=0;i<this.MemoryFile.length;i++)
if(sString===this.objGlsUtil.Mid(this.MemoryFile[i],lPos,sString.length))
return i+1;

;
}catch(e){
return 0;
}

return 0;
},







libTextDataBase.prototype.DbTextFind2=function(sString,lPos,lPosRec){

try{

for(var i=lPosRec-1;i<this.MemoryFile.length;i++)
if(sString==this.objGlsUtil.Mid(this.MemoryFile[i],lPos,sString.length))
return i+1;

;
}catch(e){
return 0;
}

return 0;
},






libTextDataBase.prototype.DbTextAppend=function(sString){
try{
this.MemoryFile.push(sString),
this.toFlush=!0;
}catch(e){
}
},








libTextDataBase.prototype.DbTextWrite=function(sString,lRecord){

try{
this.MemoryFile[lRecord-1]=sString,
this.toFlush=!0;
}catch(e){
}
},







libTextDataBase.prototype.DbTextRecord=function(lPosition){

try{
return this.MemoryFile[lPosition-1];
}catch(e){
return"";
}
},

exports.createlibTextDataBase=function(){
return new libTextDataBase;
};