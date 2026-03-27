




(function(){
var initializing=!1,fnTest=/xyz/.test(function(){
xyz;
})?/\b_super\b/:/.*/;

this.Class=function(){
},


Class.extend=function(prop){

































function Class(){

!initializing&&this.init&&

this.init.apply(this,arguments);

}var _super=this.prototype;initializing=!0;var prototype=new this;for(var name in initializing=!1,prop)prototype[name]="function"==typeof prop[name]&&"function"==typeof _super[name]&&fnTest.test(prop[name])?function(name,fn){return function(){var tmp=this._super;this._super=_super[name];var ret=fn.apply(this,arguments);return this._super=tmp,ret}}(name,prop[name]):prop[name];










return Class.prototype=prototype,Class.constructor=Class,Class.extend=arguments.callee,Class;
};
})(),

module.exports.Class=Class;