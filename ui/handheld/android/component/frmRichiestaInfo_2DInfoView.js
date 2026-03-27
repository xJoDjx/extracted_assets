var












App=require("/lib/setup").App,

frmSettings=require("uiConfigs/android/handheld/frmRichiestaInfo_2DInfoView_Settings").createSettingsManager(),
GestioneXML=require("/gls_moduli/GestioneXML").createGestioneXML(),

labelDettaglio_width=220,
labelNote_width=300,

row_header_fontsize=14,
row_header_height=30,
row_height=28,
row_fontsize=14,



lblInfoSpedizione=null,
Info2DTableView=null,



FrmRichiestaInfo_2DInfoView=function(){
};




exports.create2DInfoView=function(){
return new FrmRichiestaInfo_2DInfoView;
},



FrmRichiestaInfo_2DInfoView.prototype.VisualizzaInfo2DBarcode=function(barcode,sCodice){



null!=lblInfoSpedizione&&(
lblInfoSpedizione.text=GestioneXML.FormatBarcode(barcode));var


rows=[],

GlsInfo2DBarcode=require("/gls_moduli/GlsInfo2DBarcode").createGlsInfo2DBarcode(),
info2DBarcode=[];

null!=sCodice&&(
info2DBarcode=GlsInfo2DBarcode.getInfo2DBarcode(sCodice));

for(var
row,counter=0,ln=info2DBarcode.length;counter<ln;counter++)row=Titanium.UI.createTableViewRow({
height:row_height,
width:Ti.UI.SIZE,
backgroundColor:"#FFD900",
backgroundSelectedColor:"#FFD900",
focusable:!0}),

row.add(createRow2DInfoView(info2DBarcode[counter])),
rows.push(row);


Info2DTableView.setData(rows);

};


function createRow2DInfoView(info){var

foreColor="black",
row_backgroundColor="white",

viewRow=Ti.UI.createView({
left:0,
width:5+labelDettaglio_width+21+5+labelNote_width+11+5,
backgroundColor:row_backgroundColor,
layout:"horizontal",
height:row_height,
touchEnabled:!1}),


labelDettaglio=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize,
fontWeight:"bold"},

color:"black",
text:info[0],
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelDettaglio_width,
height:row_height,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});

viewRow.add(labelDettaglio);

var labelNote=Ti.UI.createLabel({
backgroundColor:row_backgroundColor,
font:{
fontFamily:"Arial",
fontSize:row_fontsize,
fontWeight:"bold"},

color:"black",
text:info[1],
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelNote_width,
height:row_height,
touchEnabled:!1,
ellipsize:Ti.UI.TEXT_ELLIPSIZE_TRUNCATE_END,
wordWrap:!1});




return viewRow.add(labelNote),viewRow;

}



FrmRichiestaInfo_2DInfoView.prototype.getCenterView=function(){
















function createTableView(){


var scrollView=Ti.UI.createScrollView({
showHorizontalScrollIndicator:!0,
backgroundColor:"white",
scrollingEnabled:!0,
left:1.5,
right:1.5,
top:0,
bottom:0,
scrollType:"horizontal",
layout:"vertical",
contentHeight:Ti.UI.SIZE,
contentWidth:Ti.UI.SIZE});


scrollView.removeAllChildren();

var viewHeader=getViewHeader();























return scrollView.add(viewHeader),scrollView.add(Ti.UI.createView({height:1,backgroundColor:"black",left:0,right:0,width:viewHeader.width})),Info2DTableView=Titanium.UI.createTableView({backgroundColor:"white",left:0,right:0,top:0,width:viewHeader.width,bottom:40,width:5+labelDettaglio_width+26+labelNote_width+16}),scrollView.add(Info2DTableView),scrollView.scrollToTop(),scrollView;
}

function getViewHeader(){var

viewHeader=Ti.UI.createView({
left:0,
width:5+labelDettaglio_width+26+labelNote_width+16,
backgroundColor:"gray",
layout:"horizontal",
height:row_header_height}),


labelDettaglio=Ti.UI.createLabel({
backgroundColor:"gray",
font:{
fontFamily:"Arial",
fontSize:row_header_fontsize},

color:"black",
text:"Dettaglio",
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelDettaglio_width,
height:row_header_height});

viewHeader.add(labelDettaglio);

var labelNote=Ti.UI.createLabel({
backgroundColor:"gray",
font:{
fontFamily:"Arial",
fontSize:row_header_fontsize},

color:"black",
text:"Note",
textAlign:Ti.UI.TEXT_ALIGNMENT_LEFT,
left:5,
width:labelNote_width,
height:row_header_height});



return viewHeader.add(labelNote),viewHeader;
}var viewDati=Ti.UI.createView({backgroundColor:"white",left:0,right:0,top:0,bottom:0,layout:"vertical",contentHeight:Ti.UI.SIZE,contentWidth:Ti.UI.SIZE});




return lblInfoSpedizione=Ti.UI.createLabel(frmSettings.getlblInfoSpedizioneSettings()),viewDati.add(lblInfoSpedizione),viewDati.add(createTableView()),viewDati;

};