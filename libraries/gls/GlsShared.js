


var glsSharedManager=function(){
this.sSede="empty";
};



glsSharedManager.prototype.set_sSede=function(value){
this.sSede=value;
},

glsSharedManager.prototype.get_sSede=function(){
return this.sSede;
},

exports.createGlsSharedManager=function(){

return new glsSharedManager;

};