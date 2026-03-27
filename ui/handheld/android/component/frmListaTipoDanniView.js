









var App=require("/lib/setup").App;

exports.getCenterView=function(){












































































































































































function escCallback(){
_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

App.settingsManager.setValue("FrmListTipoDanniOK",!1),

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
}));
}

function entCallback(){
if(!_isWaiting&&!


m_buttonClicked){


m_buttonClicked=!0,

soundManager.play_600_1000(),
App.settingsManager.setValue("FrmListTipoDanniOK",!0),

App.settingsManager.setValue("SelectTipoDanno",rows[prevIndex].codice),



App.settingsManager.setValue("FrmFotoScondizionatiOK",!1);var

pageWindow=App.createBaseControllerWindow(),

pageController=App.createController("ui/handheld/android/controller/frmFotoScondizionatiScreenWindow",pageWindow,{
params:{
modeType:"utilita"}});




App.UI.navController.open(pageWindow,pageController,App.UI.navController.ANIMATION_MODE_FADE),

m_buttonClicked=!1}

}

function scrollUpCallback(){

0<prevIndex&&(
rows[prevIndex].backgroundColor=prevBackgroundColor,--

prevIndex,
prevBackgroundColor=rows[prevIndex].backgroundColor,
rows[prevIndex].backgroundColor=selectedBackgroundColor,

danniTableView.selectRow(prevIndex));



}

function scrollDownCallback(){

prevIndex<rows.length-1&&(

rows[prevIndex].backgroundColor=prevBackgroundColor,++

prevIndex,

prevBackgroundColor=rows[prevIndex].backgroundColor,
rows[prevIndex].backgroundColor=selectedBackgroundColor,

danniTableView.selectRow(prevIndex));


}







































function createRowDanno(codice,descrizione){var

foreColor="black",

row_backgroundColor="transparent",

viewRow=Ti.UI.createView({
left:0,
width:402,
backgroundColor:row_backgroundColor,
layout:"horizontal",
height:37,
touchEnabled:!1}),


labelCodice_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
text:codice,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:70,
height:30});


viewRow.add(labelCodice_row);

var lblSpace_row=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10});

viewRow.add(lblSpace_row);

var labelDescrizione_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:16},

color:"black",
text:descrizione,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:300,
height:30});


viewRow.add(labelDescrizione_row);

var lblSpace2_row=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10});




return viewRow.add(lblSpace2_row),viewRow;
}

function loadDanniIntoTableView(){

danniTableView.visible=!1,

rows=[];

var fTipoDanni=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fTipoDanni.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLATIPODANNI);for(

var strDanni=fTipoDanni.DbTextFirst();

""!==strDanni.trim();){var

m_codice=strDanni.substring(0,4),
m_descrizione=strDanni.substring(4,30).trim(),

row=Titanium.UI.createTableViewRow({
height:37,
width:Ti.UI.SIZE,
backgroundColor:"white",
backgroundSelectedColor:"white",
focusable:!0,
codice:m_codice,
tipodanno:strDanni});


row.add(createRowDanno(m_codice,m_descrizione)),

rows.push(row),

strDanni=fTipoDanni.DbTextNext();
}

danniTableView.setData(rows),

danniTableView.visible=!0,


fTipoDanni.DbTextCloseOnly();

}




function onLoad(){

loadDanniIntoTableView(),

0<rows.length&&(

prevIndex=0,
prevBackgroundColor=rows[0].backgroundColor,

rows[0].backgroundColor="#1E90FF"),



intervalID=setInterval(function(){
refresh();
},6e4),

_isWaiting=!1;

}

function onCloseCleanup(){
clearInterval(intervalID);
}

function refresh(){

try{

0<App.settingsManager.getValue("lNumRecords")||0<App.settingsManager.getValue("lNumRecordsGP")||!0==App.settingsManager.getValue("ReadyTrxFile")?
App.settingsManager.setValue("bDataOn",!0):

App.settingsManager.setValue("bDataOn",!1),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(exception){

}

}var soundManager=require("libraries/soundManager/soundManager").createSoundManager(),objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),fTipoDanni=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var frmAutistiSettings=require("uiConfigs/android/handheld/frmListaTipoDanniView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmAutistiSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmListaTipoDanni.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmAutistiSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmListaTipoDanni.esc");var sem=null;if(!0===App.byod_release){label2.top+=30;var ritiriIn=require("ui/handheld/common/component/ritiri").getRitiriView();sem=require("ui/handheld/common/component/semaphore").getSemaphoreView(),sem.left=ritiriIn.left+ritiriIn.width,viewDati.add(sem)}viewDati.add(label2);var label3=Ti.UI.createLabel(frmAutistiSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmListaTipoDanni.ent"),label3.visible=!0,viewDati.add(label3);var scrollView=Ti.UI.createScrollView({showHorizontalScrollIndicator:!0,backgroundColor:"white",scrollingEnabled:!0,left:1.5,right:1.5,top:165,bottom:0,scrollType:"horizontal",layout:"vertical",contentHeight:Ti.UI.SIZE,contentWidth:Ti.UI.SIZE}),labelCodice_width=70,labelDescrizione_width=300,row_header_fontsize=16,row_header_height=30,viewHeader=Ti.UI.createView({left:0,width:5+labelCodice_width+11+5+labelDescrizione_width+11,backgroundColor:"gray",layout:"horizontal",height:row_header_height}),labelCodice=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Codice",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelCodice_width,height:row_header_height});viewHeader.add(labelCodice);var lblSpace=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace);var labelDescrizione=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Descrizione",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelDescrizione_width,height:row_header_height});viewHeader.add(labelDescrizione);var lblSpace2=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace2),scrollView.add(viewHeader),scrollView.add(Ti.UI.createView({height:1,backgroundColor:"black",left:0,right:0}));var danniTableView=Titanium.UI.createTableView({backgroundColor:"white",left:0,right:0,top:0,bottom:0});scrollView.add(danniTableView);var prevBackgroundColor,prevIndex=-1,rows=[];danniTableView.addEventListener("click",function(e){-1<prevIndex&&(rows[prevIndex].backgroundColor=prevBackgroundColor),prevIndex=e.index,prevBackgroundColor=rows[prevIndex].backgroundColor,e.row.backgroundColor=selectedBackgroundColor}),viewDati.add(scrollView);var escSettings={},entSettings=frmAutistiSettings.getEntSettings(),buttonOneSettings=frmAutistiSettings.getButtonOneSettings(),buttonThreeSettings=frmAutistiSettings.getButtonThreeSettings(),buttonTwoSettings=frmAutistiSettings.getButtonTwoSettings(),m_buttonClicked=!1,EscActWin=null,buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,scrollUpCallback,null,scrollDownCallback);win.add(buttonView);var _isInitializing=!1,_isWaiting=!0;Titanium.UI.Android.hideSoftKeyboard(),App.debugInfoEnabled&&Ti.API.info("**** ending window at: "+App.getDate()),App.debugInfoEnabled&&Ti.API.info("****** frmListaTipodanniView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),win.reload=function(){},win.paused=function(){},win.doInit=function(){},win.checkForUpdates=function(){};var selectedBackgroundColor="#1E90FF",row_height=37,row_fontsize=16,intervalID=-1;;;









































return win.onAnimationCompleted=function(){App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmListaTipoDanniView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmListaTipoDanniView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};