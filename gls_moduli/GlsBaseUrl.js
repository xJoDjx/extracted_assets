exports.getBaseUrl=function(){return(

Ti.App.Properties.getBool("is_production")?

Ti.App.Properties.getBool("byod_release")?
Ti.App.Properties.hasProperty("byod_webservice")&&""!=Ti.App.Properties.getString("byod_webservice")?
"https://webeyeknow.gls-italy.com:485/CT50":


"https://webeyeknow.gls-italy.com:485/CT50":



"https://webeyeknow.gls-italy.com:485/CT50":




"http://10.58.4.213");



},

exports.getByodBaseUrl=function(){return(

Ti.App.Properties.getBool("is_production")?

Ti.App.Properties.getBool("byod_release")?
Ti.App.Properties.hasProperty("byod_webservice")&&""!=Ti.App.Properties.getString("byod_webservice")?
"https://webeyeknow.gls-italy.com:485/CT50":


"https://webeyeknow.gls-italy.com:485/CT50":



"https://webeyeknow.gls-italy.com:485/CT50":




"http://10.58.4.213");


},

exports.getDistributionOptimizationBaseUrl=function(){

return"https://webeyeknow.gls-italy.com:485/EGO";

};









