var


ActivePath=function(){

return require("/gls_moduli/GlsAndroidAppData").getAndroidAppData();

},


libFileSystem=function(){
};

libFileSystem.prototype.ExistFile=function(sfile){

try{

return Ti.Filesystem.getFile(ActivePath(),sfile).exists();
}catch(e){
return!1;
}

},

libFileSystem.prototype.IsFile=function(sfile){

try{

return Ti.Filesystem.getFile(ActivePath(),sfile).isFile();
}catch(e){
return!1;
}

},


libFileSystem.prototype.DeleteFile=function(sfile){

try{

var file=Ti.Filesystem.getFile(ActivePath(),sfile);

if(file.exists())
return file.deleteFile();


}catch(exception){
return!1;
}


return!1;
},

libFileSystem.prototype.CopyFile=function(sFileExisting,sFileNew){


try{var
oldfile=Ti.Filesystem.getFile(ActivePath(),sFileExisting),
newfile=Ti.Filesystem.getFile(ActivePath(),sFileNew);

return newfile.write(oldfile.read());
}catch(exception){
return!1;
}
},



libFileSystem.prototype.FileSize=function(sFileName){var
file=Ti.Filesystem.getFile(ActivePath(),sFileName),
size=0;

try{

size=file.size;
}catch(exception){
return 0;
}

return size;
},

libFileSystem.prototype.CreateFile=function(sNewFile){

var f=Ti.Filesystem.getFile(ActivePath(),sNewFile);
return f.write("",!1);
return res;

},

libFileSystem.prototype.MergeFile=function(sFileExisting,sFileNew){var
oldfile=Ti.Filesystem.getFile(ActivePath(),sFileExisting),
newfile=Ti.Filesystem.getFile(ActivePath(),sFileNew);

try{

return newfile.write(oldfile.read(),!0);
}catch(exception){
return!1;
}
},

libFileSystem.prototype.DeleteDir=function(sDirName){

var dir=Titanium.Filesystem.getFile(ActivePath(),sDirName);

try{
return dir.deleteDirectory(!0);
}catch(exception){
return!1;
}

},

libFileSystem.prototype.GetFilesList=function(sDirName){
var dirs=[];

try{
var dir=Titanium.Filesystem.getFile(ActivePath(),sDirName);

dirs=dir.getDirectoryListing();
}catch(exception){
Ti.API.info("################# Exception in GetFilesList for "+sDirName+" and error message "+exception.message);
}

return dirs;

},


libFileSystem.prototype.RemoveFilesFromDir=function(sDirName,sFileNamePart){

var removed=0;

try{

if(!0===this.ExistDir(sDirName))





for(var


fileName,dir=Titanium.Filesystem.getFile(ActivePath(),sDirName),fileList=dir.getDirectoryListing(),counter=0,ln=fileList.length;counter<ln;counter++)fileName=fileList[counter],

-1<fileName.indexOf(sFileNamePart)&&
Titanium.Filesystem.getFile(ActivePath(),sDirName+fileName).exists()&&Titanium.Filesystem.getFile(ActivePath(),sDirName+fileName).isFile()&&(

Titanium.Filesystem.getFile(ActivePath(),sDirName+fileName).deleteFile(),++
removed);







}catch(ex){

}


return removed;
},

libFileSystem.prototype.CountFilesFromDir=function(sDirName){

var nFiles=0;

try{

if(!0===this.ExistDir(sDirName))





for(var

fileName,dir=Titanium.Filesystem.getFile(ActivePath(),sDirName),fileList=dir.getDirectoryListing(),counter=0,ln=fileList.length;counter<ln;counter++)fileName=fileList[counter],

Titanium.Filesystem.getFile(ActivePath(),sDirName+fileName).exists()&&Titanium.Filesystem.getFile(ActivePath(),sDirName+fileName).isFile()&&(
nFiles+=1);




}catch(ex){
}

return nFiles;
},

libFileSystem.prototype.EmptyDir=function(sDirName){

var dir=Titanium.Filesystem.getFile(ActivePath(),sDirName);

try{






return!0===this.ExistDir(sDirName)&&dir.deleteDirectory(!0),dir=Titanium.Filesystem.getFile(ActivePath(),sDirName),dir.createDirectory();
}catch(exception){
return!1;
}

},

libFileSystem.prototype.ExistDir=function(sDirName){

return this.ExistFile(sDirName);

},

libFileSystem.prototype.MakeDir=function(sDirName){

var dir=Ti.Filesystem.getFile(ActivePath(),sDirName);

try{return(
!1!==this.ExistDir(sDirName)||
dir.createDirectory());



}catch(exception){
return!1;
}

},


libFileSystem.prototype.CopyDirectory=function(Source,Target){





























},

exports.createlibFileSystem=function(){
return new libFileSystem;
};