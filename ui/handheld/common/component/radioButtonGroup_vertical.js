exports.createGroup=function(arg){


var self=Ti.UI.createView({
height:arg.height,
top:arg.top,
left:arg.left,
right:arg.right});


self.reset=function(){
self.children[self.selectedValue]&&(
self.children[self.selectedValue].children[0].setImage(arg.radioItemsBackgroundImage),
self.selectedValue=null);

},

self.setSelected=function(index){

self.children[self.selectedValue]&&(
self.children[self.selectedValue].children[0].setImage(arg.radioItemsBackgroundImage),
self.selectedValue=null),



index<self.children.length&&(
self.children[index].children[0].setImage(arg.radioItemsBackgroundSelectedImage),
self.selectedValue=index);

},


self.groupId=arg.groupId,
self.layout=arg.layout;





for(var isVertical="vertical"===arg.layout,i=0,count=arg.radioItemsValue.length;i<count;i++){var
radioLabelView=Ti.UI.createView({
layout:isVertical?"horizontal":"vertical",
width:Ti.UI.SIZE,
height:Ti.UI.SIZE,
left:isVertical?0:arg.radioItemsPadding,
top:isVertical?arg.radioItemsPadding:null}),


radioItem=Ti.UI.createImageView({
width:arg.radioItemsWidth,
height:arg.radioItemsHeight,
image:arg.radioItemsBackgroundImage,
top:0,
left:isVertical?null:0,
id:i}),


radioItemLabel=Ti.UI.createLabel({
width:Ti.UI.SIZE,
height:Ti.UI.SIZE,
text:arg.radioItemsValue[i],
font:arg.font,
color:arg.color,
top:isVertical?null:5,
left:isVertical?5:null,
id:i});



0==i||isVertical||
radioLabelView.setLeft(arg.radioItemsPadding),

0!=i&&isVertical&&
radioLabelView.setTop(arg.radioItemsPadding),



radioItem.addEventListener("click",function(e){



for(var __parent=this.getParent(),_parent=__parent.getParent(),i=0,count=_parent.children.length;i<count;i++)
i===e.source.id?(
_parent.children[i].children[0].setImage(arg.radioItemsBackgroundSelectedImage),
_parent.selectedValue=i):


_parent.children[i].children[0].setImage(arg.radioItemsBackgroundImage);


}),


radioItemLabel.addEventListener("click",function(e){



for(var __parent=this.getParent(),_parent=__parent.getParent(),i=0,count=_parent.children.length;i<count;i++)
i===e.source.id?(
_parent.children[i].children[0].setImage(arg.radioItemsBackgroundSelectedImage),
_parent.selectedValue=i):


_parent.children[i].children[0].setImage(arg.radioItemsBackgroundImage);


}),

radioLabelView.add(radioItem),
radioLabelView.add(radioItemLabel),


self.add(radioLabelView);
}


return self;
};