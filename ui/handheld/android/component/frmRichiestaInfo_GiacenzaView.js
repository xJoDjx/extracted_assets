var









App=require("/lib/setup").App,

frmSettings=require("uiConfigs/android/handheld/frmRichiestaInfo_GiacenzaView_Settings").createSettingsManager(),
GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),

row_height=37,
row_fontsize=16,

lblInfoSpedizione=null,
lblGiacenzaNumero=null,
lblGiacenza_giacenza=null,
lblGiacenza_scadenza=null,
lblSvincolo_svincolo=null,
lblSvincolo_datasvincolo=null,

nonconformiTableView=null,


FrmRichiestaInfo_GiacenzaView=function(){
};


exports.createGiacenzaView=function(){
return new FrmRichiestaInfo_GiacenzaView;
},

FrmRichiestaInfo_GiacenzaView.prototype.VisualizzaInfoGiacenza=function(barcode,InfoSped){


lblInfoSpedizione.text=GestioneXML.FormatBarcode(barcode),

lblGiacenzaNumero.text=InfoSped.NGiac,
lblGiacenza_giacenza.text=InfoSped.DescGiac,
lblGiacenza_scadenza.text=GestioneXML.XFormatData(InfoSped.DataScadenza,2),
lblSvincolo_svincolo.text=InfoSped.InfoSvincolo,
lblSvincolo_datasvincolo.text=GestioneXML.XFormatData(InfoSped.DataSvincolo,2);


var rows=[];
nonconformiTableView.setData(rows);


for(var


row,counter=0,ln=InfoSped.NonConformi.length;counter<ln;counter++)row=Titanium.UI.createTableViewRow({
height:row_height,
width:Ti.UI.SIZE,
backgroundColor:"#FFD900",
backgroundSelectedColor:"#FFD900",
focusable:!0}),


row.add(createRowNonConforme(InfoSped.NonConformi[counter].Desc.toUpperCase(),InfoSped.NonConformi[counter].Tipologia,InfoSped.NonConformi[counter].Istruzione,InfoSped.NonConformi[counter].Svincolo)),

rows.push(row);


nonconformiTableView.setData(rows);

},


FrmRichiestaInfo_GiacenzaView.prototype.getCenterView=function(){








































































































































































































































































function createRowNonConforme(nonconforme,tipologia,istruzione,svincolo){var

foreColor="black",

row_backgroundColor="transparent",

viewRow=Ti.UI.createView({
left:0,
width:849,
backgroundColor:row_backgroundColor,
layout:"horizontal",
height:row_height,
touchEnabled:!1}),


labelNonConforme_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:nonconforme,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:200,
height:row_height,
touchEnabled:!1});


viewRow.add(labelNonConforme_row);

var lblSpace=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace);

var labelTipologia_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:tipologia,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:140,
height:row_height,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1});

viewRow.add(labelTipologia_row);

var lblSpace2=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace2);

var labelIstruzione_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:istruzione,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:150,
height:row_height,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1});

viewRow.add(labelIstruzione_row);

var lblSpace3=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace3);

var labelSvincolo_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:svincolo,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:300,
height:row_height,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1});

viewRow.add(labelSvincolo_row);

var lblSpace4=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});



return viewRow.add(lblSpace4),viewRow;
}var viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();lblInfoSpedizione=Ti.UI.createLabel(frmSettings.getlblInfoSpedizioneSettings()),lblInfoSpedizione.text="",viewDati.add(lblInfoSpedizione);var lblTitle1=Ti.UI.createLabel(frmSettings.getlblTitle1Settings());lblTitle1.text=App.localeManager.i18n.getString("frmRichiestaInfo_Giacenza.lblTitle1"),viewDati.add(lblTitle1),lblGiacenzaNumero=Ti.UI.createLabel(frmSettings.getlblGiacenzaNumeroSettings()),viewDati.add(lblGiacenzaNumero);var label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmRichiestaInfo_Giacenza.label1"),viewDati.add(label1);var label4=Ti.UI.createLabel(frmSettings.getLabel4Settings());label4.text=App.localeManager.i18n.getString("frmRichiestaInfo_Giacenza.label4"),viewDati.add(label4),lblGiacenza_giacenza=Ti.UI.createLabel(frmSettings.getlblGiacenza_giacenzaSettings()),lblGiacenza_giacenza.text="1234",viewDati.add(lblGiacenza_giacenza),lblGiacenza_scadenza=Ti.UI.createLabel(frmSettings.getlblGiacenza_scadenzaSettings()),lblGiacenza_scadenza.text="06/07/17",viewDati.add(lblGiacenza_scadenza);var label6=Ti.UI.createLabel(frmSettings.getLabel6Settings());label6.text=App.localeManager.i18n.getString("frmRichiestaInfo_Giacenza.label6"),viewDati.add(label6);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmRichiestaInfo_Giacenza.label2"),viewDati.add(label2),lblSvincolo_svincolo=Ti.UI.createLabel(frmSettings.getlblSvincolo_svincoloSettings()),lblSvincolo_svincolo.text="svincolo",viewDati.add(lblSvincolo_svincolo),lblSvincolo_datasvincolo=Ti.UI.createLabel(frmSettings.getlblSvincolo_datasvincoloSettings()),lblSvincolo_datasvincolo.text="06/07/17",viewDati.add(lblSvincolo_datasvincolo);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmRichiestaInfo_Giacenza.label3"),viewDati.add(label3);var scrollView=Ti.UI.createScrollView({showHorizontalScrollIndicator:!0,backgroundColor:"#FFD900",scrollingEnabled:!0,left:0,right:0,top:295,bottom:0,scrollType:"horizontal",layout:"vertical",contentHeight:Ti.UI.SIZE,contentWidth:Ti.UI.SIZE}),row_header_fontsize=16,row_header_height=30,labelNonConforme_width=200,labelTipologia_width=140,labelIstruzione_width=150,labelSvincolo_width=300,viewHeader=Ti.UI.createView({left:0,width:5+labelNonConforme_width+11+5+labelTipologia_width+11+5+labelIstruzione_width+11+labelSvincolo_width+11,backgroundColor:"gray",layout:"horizontal",height:row_header_height}),labelNonConforme=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Non conforme",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelNonConforme_width,height:row_header_height});viewHeader.add(labelNonConforme);var lblSpace=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace);var labelTipologia=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Tipologia",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelTipologia_width,height:row_header_height});viewHeader.add(labelTipologia);var lblSpace2=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace2);var labelIstruzione=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Istruzione",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelIstruzione_width,height:row_header_height});viewHeader.add(labelIstruzione);var lblSpace3=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace3);var labelSvincolo=Ti.UI.createLabel({backgroundColor:"gray",font:{fontFamily:"Arial",fontSize:row_header_fontsize},color:"black",text:"Svincolo",textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,left:5,width:labelSvincolo_width,height:row_header_height});viewHeader.add(labelSvincolo);var lblSpace4=Ti.UI.createView({height:Ti.UI.FILL,backgroundColor:"black",width:1,left:10});viewHeader.add(lblSpace4),scrollView.add(viewHeader),scrollView.add(Ti.UI.createView({height:1,backgroundColor:"black",left:0,right:0})),nonconformiTableView=Titanium.UI.createTableView({backgroundColor:"#FFD900",left:0,right:0,top:0,bottom:0}),scrollView.add(nonconformiTableView),viewDati.add(scrollView);var infoView=Ti.UI.createView({left:0,right:0,top:295,bottom:0,backgroundColor:"transparent",bubbleParent:!0}),labelLeft=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:80,fontWeight:"bold"},color:"white",backgroundColor:"transparent",left:5,text:"<"}),labelRight=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:80,fontWeight:"bold"},color:"white",backgroundColor:"transparent",right:5,text:">"});infoView.add(labelLeft),infoView.add(labelRight),viewDati.add(infoView);var animationOpacity=Ti.UI.createAnimation({opacity:0,duration:2e3}),onAnimationOpacity=function(){viewDati.remove(infoView),infoView=null};animationOpacity.addEventListener("complete",onAnimationOpacity),infoView.animate(animationOpacity);;













return Titanium.UI.Android.hideSoftKeyboard(),App.debugInfoEnabled&&Ti.API.info("**** ending window at: "+App.getDate()),App.debugInfoEnabled&&Ti.API.info("****** frmRichiestaInfo_Giacenza_View page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),viewDati;

};