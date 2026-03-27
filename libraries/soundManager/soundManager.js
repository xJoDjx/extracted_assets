var soundManager=function(){

},


soundfile_1500_200=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+"1500_200.wav",
soundfile_600_1000=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+"600_1000.wav",
soundfile_decode=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+"decode.wav",
soundfile_infbeg=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+"infbeg.wav",
soundfile_freefall=Titanium.Filesystem.resourcesDirectory+"sound"+Ti.Filesystem.separator+"freefall.wav",

sound_1500_200=null,
sound_600_1000=null,
sound_decode=null,
sound_infbeg=null,
sound_freefall=null;


soundManager.prototype.play_1500_200=function(){

null===sound_1500_200&&(

sound_1500_200=Ti.Media.createSound({url:soundfile_1500_200,volume:1,preload:!0})),



sound_1500_200.play();
},


soundManager.prototype.play_600_1000=function(){

null===sound_600_1000&&(

sound_600_1000=Ti.Media.createSound({url:soundfile_600_1000,volume:1,preload:!0})),



sound_600_1000.play();
},

soundManager.prototype.play_decode=function(){

null===sound_decode&&(

sound_decode=Ti.Media.createSound({url:soundfile_decode,volume:1,preload:!0})),



sound_decode.play();
},

soundManager.prototype.play_infbeg=function(){

null===sound_infbeg&&(

sound_infbeg=Ti.Media.createSound({url:soundfile_infbeg,volume:1,preload:!0})),



sound_infbeg.play();
},

soundManager.prototype.play_freefall=function(){

null===sound_freefall&&(

sound_freefall=Ti.Media.createSound({url:soundfile_freefall,volume:1,preload:!0})),



sound_freefall.play();
},

exports.createSoundManager=function(){
return new soundManager;
};