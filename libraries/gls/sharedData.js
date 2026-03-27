






var SharedController=function(){
this.sSede="null";
};


SharedController.prototype.get_sSede=function(){
return this.sSede;
},

SharedController.prototype.set_sSede=function(value){
this.sSede=value;
},




exports.createSharedController=function(){

return new SharedController;
};