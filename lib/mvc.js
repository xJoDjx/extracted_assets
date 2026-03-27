var Class=require("/lib/components/inheritance").Class,
_=require("/lib/components/underscore")._,
App=require("/lib/setup").App,

MVC={
Controller:Class.extend({
init:function(win){

this.win=win,
win.controllerClass=this,

win.addEventListener("close",function(){

win.controllerClass&&(
win.controllerClass.win=null,
delete win.controllerClass,
win.controllerClass=null);


});


},
isDisposable:function(){
return!1;
},
getModuleFilename:function(){
return"";
},
getStartupParameters:function(){
return null;
},
setRestoreParameters:function(restoreParams){

this.restoreParameters=restoreParams;
},
getRestoreParameters:function(){return(

void 0!==this.restoreParameters&&null!==this.restoreParameters?
this.restoreParameters:

null);
}})};









MVC.Model=Class.extend({
_fields:{},
attributes:{},
new_record:!0,
db:null,








init:function(aDb,attributes){
this.db=aDb,
attributes===void 0&&(
attributes={}),

_(this._fields).chain().each(function(value,key){

try{


this[key]=void 0===attributes[key]?value===String?"":
value===Date?
new Date:

0:



attributes[key];


}catch(exception){
Ti.API.error(exception);
}
},this),
attributes.id===void 0?
this.new_record=!0:(

this.id=attributes.id,
this.new_record=!1),



this.attributes=attributes;
},
field_names:function(){
_(this._fields).keys();
},













find_all:function(options){
options||(
options={});


var order=options.order;
delete options.order;
var condition=options.conditions;
delete options.conditions;

var limit=options.limit;
delete options.limit;
var order_sql="";
order&&(
order_sql=" ORDER BY "+order+" ");

var conditions_sql="";
condition&&(
conditions_sql=" WHERE "+condition+" ");

var limit_sql="";
limit&&(
limit_sql=" LIMIT "+limit+" ");


var sql="SELECT * from "+this.table_name+conditions_sql+order_sql+limit_sql+";";

if(Titanium.API.debug(sql),void 0!==options.conditionparams){
var myArr=[sql];
_(options.conditionparams).each(function(value){
myArr.push(value);
}),
rows=Function.apply.call(this.db.execute,this.db,myArr);
}else
rows=this.db.execute(sql);for(

var data=[];
rows.isValidRow();)
data.push(this.item_from(rows)),
rows.next();


return rows.close(),data;
},

_find:function(id){
try{var
sql="SELECT * from "+this.table_name+" WHERE id = ?;",
rows=this.db.execute(sql,id);
if(0<rows.getRowCount()&&rows.isValidRow())
var item=this.item_from(rows);


rows.close();
}catch(exception){

return Ti.API.error(exception),null;
}
return item;

},

create:function(){var
fields_sql=" ("+_(this._fields).keys().filter(function(key){
return"id"!=key;
},this).join(", ")+") ",

myArr=[""],
placeholders="("+_(this._fields).chain().keys().filter(function(key){
return"id"!=key;
},this).map(function(field){

return myArr.push(this.to_sql(field)),"?";
},this).value().join(", ")+") ";

myArr[0]="INSERT INTO "+this.table_name+fields_sql+" VALUES "+placeholders;
var rows=Function.apply.call(this.db.execute,this.db,myArr);
this.id=db.lastInsertRowId;
},

update:function(){var
myArr=[""],
placeholders=_(this._fields).chain().keys().map(function(field){

return myArr.push(this.to_sql(field)),field+" = ?";
},this).value().join(", ");

myArr[0]="UPDATE "+this.table_name+" SET "+placeholders+" WHERE id = "+this.id;
var rows=Function.apply.call(this.db.execute,this.db,myArr);
},


save:function(){






return this.new_record?this.create():this.update(),this.new_record=!1,!0;
},










destroy:function(id){
var destroy_id;

destroy_id=void 0===id?this.id:

id,

this.db.execute("DELETE FROM "+this.table_name+" WHERE id = ?",destroy_id);
},


_item_from:function(row){
var item={};

















return _(this._fields).chain().keys().each(function(field){switch(this._fields[field]){case String:item[field]=row.fieldByName(field);break;case Number:item[field]=row.fieldByName(field);break;case Date:item[field]=new Date(row.fieldByName(field));}},this).value(),item.id=row.field(0),item;
},

to_sql:function(field){
switch(this._fields[field]){
case String:
case Date:
case Boolean:
return this[field].toString();

case Number:
return parseInt(this[field],10);}

},
find:function(id){
var obj=_.clone(this);

return obj.init(obj.db,obj._find(id)),obj;
},
item_from:function(row){
var obj=_.clone(this);

return obj.init(this.db,this._item_from(row)),obj;
}}),


module.exports.MVC=MVC;