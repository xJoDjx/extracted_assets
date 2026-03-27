var









App=require("/lib/setup").App,

GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),
GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),
frmSettings=require("uiConfigs/android/handheld/frmRichiestaInfo_StoricoView_Settings").createSettingsManager(),





storicoTableView=null,

lblInfoSpedizione=null,
lblTitle1=null,
lblConsegnaPrevista=null,

row_height=37,
row_fontsize=16,
row_header_fontsize=16,
row_header_height=30,
labelData_width=115,
labelEsito_width=38,
labelCodice_width=30,
labelDescrizione_width=300,



FrmRichiestaInfo_StoricoView=function(){
};


exports.createInfoStoricoView=function(){
return new FrmRichiestaInfo_StoricoView;
},


FrmRichiestaInfo_StoricoView.prototype.VisualizzaInfoStorico=function(barcode,InfoSped){


null!=lblInfoSpedizione&&(
lblInfoSpedizione.text=GestioneXML.FormatBarcode(barcode)),


null!=InfoSped.DataPrevistaConsegna&&(
lblConsegnaPrevista.text=GestioneXML.XFormatData(InfoSped.DataPrevistaConsegna,2));


var rows=[];
storicoTableView.setData(rows);


for(var counter=InfoSped.Storico.length-1;0<=counter;counter--){var

row=Titanium.UI.createTableViewRow({
height:row_height,
width:Ti.UI.SIZE,
backgroundColor:"#FFD900",
backgroundSelectedColor:"#FFD900",
focusable:!0}),


storico_data=GestioneXML.XFormatData(InfoSped.Storico[counter].Data,0),
storico_esito=InfoSped.Storico[counter].Esito,
storico_codice=GlsUtil.RiempiZeroSx(parseInt(InfoSped.Storico[counter].Codice,10),2),
storico_descrizione=InfoSped.Storico[counter].Descrizione;
row.add(createRowStorico(storico_data,storico_esito.toUpperCase(),storico_codice,storico_descrizione.toUpperCase())),

rows.push(row);
}

storicoTableView.setData(rows);

},


FrmRichiestaInfo_StoricoView.prototype.getCenterView=function(){

var viewDati=Ti.UI.createView({
backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,
layout:"vertical"});


lblInfoSpedizione=Ti.UI.createLabel(frmSettings.getlblInfoSpedizioneSettings()),
viewDati.add(lblInfoSpedizione),

lblTitle1=Ti.UI.createLabel(frmSettings.getlblTitle1Settings()),
lblTitle1.text=App.localeManager.i18n.getString("frmRichiestaInfo_Storico.lblTitle1"),
viewDati.add(lblTitle1),

lblConsegnaPrevista=Ti.UI.createLabel(frmSettings.getlblConsegnaPrevistaSettings()),
viewDati.add(lblConsegnaPrevista);var



scrollView=Ti.UI.createScrollView({
showHorizontalScrollIndicator:!0,
backgroundColor:"#FFD900",
scrollingEnabled:!0,
left:0,
right:0,
top:0,
bottom:0,
scrollType:"horizontal",
layout:"vertical",
contentHeight:Ti.UI.SIZE,
contentWidth:Ti.UI.SIZE}),




viewHeader=Ti.UI.createView({
left:0,
width:5+labelData_width+11+5+labelEsito_width+11+5+labelCodice_width+11+5+labelDescrizione_width+11+5,
backgroundColor:"gray",
layout:"horizontal",
height:row_header_height}),


labelData=Ti.UI.createLabel({
backgroundColor:"gray",
font:{
fontFamily:"Arial",
fontSize:row_header_fontsize},

color:"black",
text:"Data",
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelData_width,
height:row_header_height});


viewHeader.add(labelData);

var lblSpace=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10});

viewHeader.add(lblSpace);

var labelEsito=Ti.UI.createLabel({
backgroundColor:"gray",
font:{
fontFamily:"Arial",
fontSize:row_header_fontsize},

color:"black",
text:"Esito",
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelEsito_width,
height:row_header_height});


viewHeader.add(labelEsito);

var lblSpace2=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10});

viewHeader.add(lblSpace2);

var labelCodice=Ti.UI.createLabel({
backgroundColor:"gray",
font:{
fontFamily:"Arial",
fontSize:row_header_fontsize},

color:"black",
text:"Cod",
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelCodice_width,
height:row_header_height});


viewHeader.add(labelCodice);

var lblSpace3=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10});

viewHeader.add(lblSpace3);

var labelDescrizione=Ti.UI.createLabel({
backgroundColor:"gray",
font:{
fontFamily:"Arial",
fontSize:row_header_fontsize},

color:"black",
text:"Descrizione",
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelDescrizione_width,
height:row_header_height});


viewHeader.add(labelDescrizione);

var lblSpace4=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10});

viewHeader.add(lblSpace4),

scrollView.add(viewHeader),

scrollView.add(Ti.UI.createView({
height:1,
backgroundColor:"black",
left:0,
right:0,
width:viewHeader.width})),



storicoTableView=Titanium.UI.createTableView({
backgroundColor:"#FFD900",
left:0,
right:0,
top:0,
bottom:0,
width:viewHeader.width}),


scrollView.add(Ti.UI.createView({
height:1,
backgroundColor:"black",
left:0,
right:0,
width:viewHeader.width})),


scrollView.add(storicoTableView),


viewDati.add(scrollView);var



infoView=Ti.UI.createView({
left:0,
right:0,
top:75,
bottom:0,
backgroundColor:"transparent",
bubbleParent:!0}),



labelLeft=Ti.UI.createLabel({
font:{
fontFamily:"Arial",
fontSize:80,
fontWeight:"bold"},

color:"white",
backgroundColor:"transparent",
left:5,
text:"<"}),


labelRight=Ti.UI.createLabel({
font:{
fontFamily:"Arial",
fontSize:80,
fontWeight:"bold"},

color:"white",
backgroundColor:"transparent",
right:5,
text:">"});


infoView.add(labelLeft),
infoView.add(labelRight),


viewDati.add(infoView);var

animationOpacity=Ti.UI.createAnimation({
opacity:0,
duration:2e3}),


onAnimationOpacity=function(){
viewDati.remove(infoView),
infoView=null;
};

















return animationOpacity.addEventListener("complete",onAnimationOpacity),infoView.animate(animationOpacity),Titanium.UI.Android.hideSoftKeyboard(),App.debugInfoEnabled&&Ti.API.info("**** ending window at: "+App.getDate()),App.debugInfoEnabled&&Ti.API.info("****** frmRichiestaInfo_Giacenza_View page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),viewDati;

};


function createRowStorico(data,esito,codice,descrizione){var

foreColor="black",

row_backgroundColor="transparent",

viewRow=Ti.UI.createView({
left:0,
width:5+labelData_width+11+5+labelEsito_width+11+5+labelCodice_width+11+5+labelDescrizione_width+11+5,
backgroundColor:row_backgroundColor,
layout:"horizontal",
height:row_height,
touchEnabled:!1}),


labelData_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:data,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelData_width,
height:row_height,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelData_row);

var lblSpace=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace);

var labelEsito_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:esito,
textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,
left:5,
width:labelEsito_width,
height:row_height,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelEsito_row);

var lblSpace2=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace2);

var labelCodice_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:codice,
textAlign:Ti.UI.TEXT_ALIGNMENT_CENTER,
left:5,
width:labelCodice_width,
height:row_height,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelCodice_row);

var lblSpace3=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});

viewRow.add(lblSpace3);

var labelDescrizione_row=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize},

color:"black",
text:descrizione,
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelDescrizione_width,
height:row_height,
backgroundSelectedColor:row_backgroundColor,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});


viewRow.add(labelDescrizione_row);

var lblSpace4=Ti.UI.createView({
height:Ti.UI.FILL,
backgroundColor:"black",
width:1,
left:10,
touchEnabled:!1});




return viewRow.add(lblSpace4),viewRow;
};