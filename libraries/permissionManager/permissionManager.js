
exports.batteryPermission=function(successCallback,failureCallback){

var hasPhonePermissions=Ti.Android.hasPermission("android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS");

!0===hasPhonePermissions?(

Ti.API.info("@@@@@@@@@ --->>>> HAS REQUEST_IGNORE_BATTERY_OPTIMIZATIONS "),


successCallback&&
successCallback()):(





Ti.API.info("@@@@@@@@@ --->>>> ASKING FOR REQUEST_IGNORE_BATTERY_OPTIMIZATIONS "),

Ti.Android.requestPermissions(["android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS"],function(e){

e.success?


successCallback&&
successCallback():(




alert("Per utilizzare la App \xE8 necessario concedere il permesso di utilizzo della batteria."),

failureCallback&&
failureCallback());


}));



},

exports.phonePermission=function(successCallback,failureCallback){

var hasPhonePermissions=Ti.Android.hasPermission("android.permission.READ_PHONE_STATE");

!0===hasPhonePermissions?


successCallback&&
successCallback():





Ti.Android.requestPermissions(["android.permission.READ_PHONE_STATE"],function(e){

e.success?


successCallback&&
successCallback():(




alert("Per utilizzare la App \xE8 necessario concedere il permesso di utilizzo del telefono."),

failureCallback&&
failureCallback());


});



},


exports.cameraPermission=function(successCallback,failureCallback){

var hasCameraPermissions=Ti.Media.hasCameraPermissions();

!0===hasCameraPermissions?


successCallback&&
successCallback():





Ti.Media.requestCameraPermissions(function(e){

e.success?


successCallback&&
successCallback():(




alert("Per utilizzare la App \xE8 necessario concedere il permesso di utilizzo della fotocamera."),

failureCallback&&
failureCallback());


});



},

exports.storagePermission=function(successCallback,failureCallback){



if(Ti.API.info("@@@@@ ANDROID API LEVEL IS "+Ti.Platform.Android.API_LEVEL),!(26>Ti.Platform.Android.API_LEVEL))













































{

Ti.API.info("@@@@@ storage permission request for android 8.x ");var

permissions=["android.permission.WRITE_EXTERNAL_STORAGE","android.permission.READ_EXTERNAL_STORAGE"],

hasWritePermissions=Ti.Android.hasPermission("android.permission.WRITE_EXTERNAL_STORAGE"),
hasReadPermissions=Ti.Android.hasPermission("android.permission.READ_EXTERNAL_STORAGE");

!0===hasWritePermissions&&!0===hasReadPermissions?


successCallback&&
successCallback():





Ti.Android.requestPermissions(permissions,function(e){

e.success?


successCallback&&
successCallback():(




alert("Per utilizzare la App \xE8 necessario concedere il permesso di utilizzo della memoria."),

failureCallback&&
failureCallback());


});




}else if(Ti.API.info("@@@@@ storage permission request for android 6 and 7"),Ti.Filesystem.isExternalStoragePresent()){var hasStoragePermissions=Ti.Filesystem.hasStoragePermissions();!0===hasStoragePermissions?successCallback&&successCallback():Ti.Filesystem.requestStoragePermissions(function(e){e.success?successCallback&&successCallback():(alert("Per utilizzare la App \xE8 necessario concedere il permesso di utilizzo della scheda SD."),failureCallback&&failureCallback())})}else successCallback&&successCallback();




},

exports.gpsPermission=function(successCallback,failureCallback){

var hasLocationPermissions=Ti.Geolocation.hasLocationPermissions(Ti.Geolocation.AUTHORIZATION_ALWAYS);

!0===hasLocationPermissions?


successCallback&&
successCallback():





Ti.Geolocation.requestLocationPermissions(Ti.Geolocation.AUTHORIZATION_ALWAYS,function(e){

e.success?


successCallback&&
successCallback():(




alert("Per utilizzare la App \xE8 necessario concedere il permesso di utilizzo del GPS."),

failureCallback&&
failureCallback());


});



};