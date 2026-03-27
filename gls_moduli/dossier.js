var _isAndroid="android"===Ti.Platform.osname,
_resourceDir=Ti.Filesystem.resourcesDirectory,

polyfill={
startsWith:function(str,prefix){
return str.slice(0,prefix.length)==prefix;
},
endWith:function(str,suffix){
str+="";
var lastIndex=str.lastIndexOf(suffix);
return-1!=lastIndex&&lastIndex+suffix.length==str.length;
},
androidFileCopy:function(path,initalRoot,moveRoot){
var loopElement,
iLength,
dirFiles,
rootFile;








if(rootFile=Ti.Filesystem.getFile(path),dirFiles=rootFile.getDirectoryListing(),null!=dirFiles){
































for(var helpers={moveFile:function(nativePath){var newPath=nativePath.replace(initalRoot,moveRoot),sourceFile=Ti.Filesystem.getFile(nativePath),newFile=Ti.Filesystem.getFile(newPath);newFile.exists()&&newFile.deleteFile(),sourceFile.copy(newFile.nativePath),sourceFile=null,newFile=null},moveDir:function(nativePath){var newDir=nativePath.replace(initalRoot,moveRoot),dirCheck=Ti.Filesystem.getFile(newDir);dirCheck.exists()&&dirCheck.deleteDirectory(),dirCheck.createDirectory(),dirCheck=null,polyfill.androidFileCopy(nativePath,initalRoot,moveRoot)}},iLength=dirFiles.length,iLoop=0;iLoop<iLength;iLoop++)

loopElement=Ti.Filesystem.getFile(rootFile.nativePath,dirFiles[iLoop].toString()),

loopElement.isFile()?(
Ti.API.info("######### Copy File "+loopElement.nativePath),
helpers.moveFile(loopElement.nativePath)):(


Ti.API.info("######### Copy Directory "+loopElement.nativePath),
helpers.moveDir(loopElement.nativePath)),


loopElement=null;



dirFiles.length=0,
rootFile=null}
}},


define={
directory:function(path){var
loopElement,
iLength,
dirFiles,
rootFile,
descr={
name:null,
nativePath:null,
files:[],
directories:[]};














if(rootFile=Ti.Filesystem.getFile(path),descr.name=rootFile.name,descr.nativePath=rootFile.nativePath,dirFiles=rootFile.getDirectoryListing(),rootFile=null,null==dirFiles)
return descr;




















for(var helpers={addFile:function(nativePath){var tempFile=define.file(nativePath);null!=tempFile&&descr.files.push(tempFile)},addDir:function(nativePath){var tempDir=define.directory(nativePath);null!=tempDir&&descr.directories.push(tempDir)}},iLength=dirFiles.length,iLoop=0;iLoop<iLength;iLoop++)

loopElement=Ti.Filesystem.getFile(descr.nativePath,dirFiles[iLoop].toString()),

_isAndroid?


"function"==typeof loopElement.getDirectoryListing?
null==loopElement.getDirectoryListing()||null==loopElement.getDirectoryListing()||0===loopElement.getDirectoryListing().length?

helpers.addFile(loopElement.nativePath):


helpers.addDir(loopElement.nativePath):


helpers.addFile(loopElement.nativePath):




"function"==typeof loopElement.getDirectoryListing?
null==loopElement.getDirectoryListing()||null==loopElement.getDirectoryListing()?
helpers.addFile(loopElement.nativePath):

helpers.addDir(loopElement.nativePath):


helpers.addFile(loopElement.nativePath),



loopElement=null;





return dirFiles.length=0,descr;
},
file:function(path){var
descr={
name:null,
nativePath:null,
extension:null},



rootFile=Ti.Filesystem.getFile(path);






return descr.name=rootFile.name,descr.nativePath=rootFile.nativePath,descr.extension=rootFile.extension(),rootFile=null,descr;
}};


exports.listContents=function(dirPath){
return define.directory(dirPath);
},

exports.isInResourceDirectory=function(path){
return polyfill.startsWith(path+"",_resourceDir);
},

exports.copy=function(oldDir,newDir){var
source_directory=Ti.Filesystem.getFile(oldDir).nativePath,
dest=Ti.Filesystem.getFile(newDir);

if(exports.isInResourceDirectory(dest.nativePath))

return void Ti.API.info("Target directory cannot be in your app resource folder");






if(dest.exists()&&!1==dest.readonly&&dest.deleteDirectory(),_isAndroid)
polyfill.androidFileCopy(source_directory,source_directory,dest.nativePath);else
{
var destPath=polyfill.endWith(dest.nativePath,Ti.Filesystem.separator)?dest.nativePath:dest.nativePath+Ti.Filesystem.separator;
polyfill.iOSCopy(source_directory,source_directory,destPath);
}

source_directory=null,
dest=null;
},

exports.move=function(oldDir,newDir){var
source_directory=Ti.Filesystem.getFile(oldDir),
dest=Ti.Filesystem.getFile(newDir);return(

exports.isInResourceDirectory(dest.nativePath)?void
Ti.API.info("Target directory cannot be in your app resource folder"):void(



sourceIsInResources=exports.isInResourceDirectory(dest.source_directory),

dest.exists()&&!1==dest.readonly&&
dest.deleteDirectory(),



_isAndroid?

polyfill.androidFileCopy(source_directory.nativePath,source_directory.nativePath,dest.nativePath):



sourceIsInResources?
exports.copy(oldDir,newDir):

source_directory.move(dest.nativePath),



source_directory.exists()&&!1==source_directory.readonly&&!1==sourceIsInResources&&
source_directory.deleteDirectory(),



source_directory=null,
dest=null));
};