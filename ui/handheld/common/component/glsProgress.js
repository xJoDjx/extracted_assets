(function(){var
App=require("/lib/setup").App,

constructor=function(progressValue){var
$this=this,

int_height=App.isAndroid?24:30;

this.view=Ti.UI.createView({
top:"0dp",
backgroundColor:"white",
left:"0dp",
height:App.UI.settingsManager.heightConverter(int_height),
width:"100%",
bubbleParent:!0}),


this.container=Ti.UI.createView({
layout:"horizontal",
backgroundColor:"white",

left:"0dp",
height:App.UI.settingsManager.heightConverter(20),
width:"100%",
bubbleParent:!0}),


this.step1=Ti.UI.createView({
backgroundColor:"#172154",
left:"0dp",
height:App.UI.settingsManager.heightConverter(20),
width:App.UI.settingsManager.widthConverter(20),
bubbleParent:!0}),


this.step2=Ti.UI.createView({
backgroundColor:"#172154",
left:"2dp",
height:App.UI.settingsManager.heightConverter(20),
width:App.UI.settingsManager.widthConverter(20),
bubbleParent:!0}),


this.step3=Ti.UI.createView({
backgroundColor:"#172154",
left:"2dp",
height:App.UI.settingsManager.heightConverter(20),
width:App.UI.settingsManager.widthConverter(20),
bubbleParent:!0}),


this.step4=Ti.UI.createView({
backgroundColor:"#172154",
left:"2dp",
height:App.UI.settingsManager.heightConverter(20),
width:App.UI.settingsManager.widthConverter(20),
bubbleParent:!0}),


0<progressValue&&(

1==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#172154",
this.step3.backgroundColor="#172154",
this.step4.backgroundColor="#172154"):
2==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#FBC000",
this.step3.backgroundColor="#172154",
this.step4.backgroundColor="#172154"):
3==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#FBC000",
this.step3.backgroundColor="#FBC000",
this.step4.backgroundColor="#172154"):
4==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#FBC000",
this.step3.backgroundColor="#FBC000",
this.step4.backgroundColor="#FBC000"):
5==progressValue&&(
this.step1.backgroundColor="#42A62A",
this.step2.backgroundColor="#42A62A",
this.step3.backgroundColor="#42A62A",
this.step4.backgroundColor="#42A62A")),




this.container.add(this.step1),
this.container.add(this.step2),
this.container.add(this.step3),
this.container.add(this.step4),

this.view.add(this.container);
};

constructor.prototype={
setItem:function(itemData){
this.view.item=itemData,
this.container.item=itemData,

this.step1.item=itemData,
this.step2.item=itemData,
this.step3.item=itemData,
this.step4.item=itemData;
},
setValue:function(newValue){

0==progressValue?(
this.step1.backgroundColor="#172154",
this.step2.backgroundColor="#172154",
this.step3.backgroundColor="#172154",
this.step4.backgroundColor="#172154"):
1==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#172154",
this.step3.backgroundColor="#172154",
this.step4.backgroundColor="#172154"):
2==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#FBC000",
this.step3.backgroundColor="#172154",
this.step4.backgroundColor="#172154"):
3==progressValue?(
this.step1.backgroundColor="#FBC000",
this.step2.backgroundColor="#FBC000",
this.step3.backgroundColor="#FBC000",
this.step4.backgroundColor="#172154"):
4==progressValue&&(
this.step1.backgroundColor="#42A62A",
this.step2.backgroundColor="#42A62A",
this.step3.backgroundColor="#42A62A",
this.step4.backgroundColor="#42A62A");


}},


module.exports=constructor;
})();