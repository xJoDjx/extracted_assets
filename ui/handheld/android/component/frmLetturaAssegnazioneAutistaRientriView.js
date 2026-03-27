var











App=require("/lib/setup").App,
GoodParcel=require("/gls_moduli/GoodParcel").createGoodParcel(),
soundManager=require("libraries/soundManager/soundManager").createSoundManager();

exports.getCenterView=function(){
























































































function hideDriverList(){
null!=viewDriver&&(
viewDati.remove(viewDriver),
viewDriver=null);

}

function showDriverList(drivers,onCancelCallback,onOkCallback){

if(null==viewDriver){



buttonView.setButtonVisibileStatus(0,!1),
buttonView.setButtonVisibileStatus(4,!1),

viewDriver=Ti.UI.createView({
top:0,
left:0,
right:0,
bottom:0,
backgroundColor:viewDati.backgroundColor});



var baseView=Ti.UI.createScrollView({
scrollingEnabled:!0,
showVerticalScrollIndicator:!0,
left:0,
right:0,
top:0,
bottom:0,
backgroundColor:viewDati.backgroundColor,
scrollType:"vertical",
layout:"vertical",
contentHeight:Ti.UI.SIZE});


viewDriver.add(baseView),

baseView.add(Ti.UI.createLabel({

width:"90%",
height:Ti.UI.SIZE,
top:"30dp",
text:"CONTROLLI FINALI",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"red",
font:{
fontSize:28,
fontFamily:"Arial",
fontWeight:"bold"}})),




baseView.add(Ti.UI.createLabel({

width:"100%",
height:Ti.UI.SIZE,
top:"20dp",
text:"Selezionare autisti",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
color:"black",
font:{
fontSize:22,
fontFamily:"Arial",
fontWeight:"bold"}}));var




chkArray=[],
names=[],
fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI);

for(var counter=0,ln=drivers.length;counter<ln;counter++){var

lRecord=fDati.DbTextFind(drivers[counter],1),
aut=fDati.DbTextRecord(lRecord),
res=GlsGeneral.LeggiAutista(aut),

chkBoxDriver=Ti.UI.createSwitch(frmSettings.getchkBoxDriverSettings());
names.push(res.sDescrizione),
chkBoxDriver.title=res.sCodice+" - "+res.sDescrizione,

chkArray.push(chkBoxDriver),

baseView.add(chkBoxDriver);
}
fDati.DbTextClose();var


viewButtons=Ti.UI.createView({
top:30,
left:0,
right:0,
height:200,
backgroundColor:viewDati.backgroundColor}),



buttonCancel=Ti.UI.createButton({

font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
title:"ANNULLA",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
backgroundColor:"#C0C0C0",
left:10,
width:150,
height:39});


buttonCancel.addEventListener("click",function(){

m_buttonClicked=!1,

"function"==typeof onCancelCallback&&
onCancelCallback();


}),

viewButtons.add(buttonCancel);



var buttonGo=Ti.UI.createButton({

font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
title:"CONTROLLA",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
backgroundColor:"#C0C0C0",
right:10,
width:150,
height:39});


buttonGo.addEventListener("click",function(){




for(var selectedDrivers=[],selectedNames=[],counter=0,ln=chkArray.length;counter<ln;counter++)
!0==chkArray[counter].value&&(
selectedDrivers.push(drivers[counter]),
selectedNames.push(names[counter]));return(



0==selectedDrivers.length?void
App.UI.notification.showMessage(win,"Selezionare almeno un autista per procedere.",function(){
m_buttonClicked=!1;

}):void(




"function"==typeof onOkCallback&&
onOkCallback(selectedDrivers,selectedNames)));


}),

viewButtons.add(buttonGo),

baseView.add(viewButtons),


viewDati.add(viewDriver)}

}







function findFirmaIndex(firma){


for(var index=-1,counter=0,
ln=listaFirmeArray.length;counter<ln;counter++)
if(App.strStartsWith(listaFirmeArray[counter].toUpperCase(),firma.toUpperCase())){
index=counter;
break;
}


return index;
}

function saveImage(paintView,filename,halfDimension){

try{var

ImageFactory=require("ti.imagefactory"),
Compression=require("ti.compression"),

blob=paintView.toImage(),
path=App.getAndroidAppData(),


resized=null;


resized=!1===halfDimension?ImageFactory.imageAsResized(blob,{
width:320,
height:200,
format:ImageFactory.JPEG,
quality:1}):




ImageFactory.imageAsResized(blob,{
width:320,
height:100,
format:ImageFactory.JPEG,
quality:1});




var jpgImage=null;



jpgImage=resized;var



file=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+filename),

res=file.write(jpgImage);

GlsGeneral.WriteLog("OK - FILE FIRMA RIENTRI GENERATO PER "+filename);

}catch(excp){

GlsGeneral.WriteLog("############################################ IMMAGINE FIRMA  NON SALVATA a causa di errore "+excp.message),
GlsGeneral.WriteLog("NOT OK - FILE FIRMA RIENTRI NON GENERATO PER "+filename);
}

}

function saveImage_org(paintView,filename,halfDimension){

try{var

ImageFactory=require("ti.imagefactory"),
Compression=require("ti.compression"),

blob=paintView.toImage(),
path=App.getAndroidAppData(),


resized=null;


resized=!1===halfDimension?ImageFactory.imageAsResized(blob,{
width:320,
height:200,
format:ImageFactory.JPEG,
quality:1}):




ImageFactory.imageAsResized(blob,{
width:320,
height:100,
format:ImageFactory.JPEG,
quality:1});




var jpgImage=null;



jpgImage=resized;var



file=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.TMP_DIR_FIRMEPATH+filename),

res=file.write(jpgImage),





zipfilename=path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+filename.replace(".jpg",".zop");

if(!0==res){
var result=Compression.zip(zipfilename,[file.nativePath]);

GlsGeneral.WriteLog("############################################ IMMAGINE FIRMA  SALVATA e COMPRESSA in "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+filename+"\t##################################################################");

}else
GlsGeneral.WriteLog("############################################ IMMAGINE FIRMA  NON SALVATA E NON COMPRESSA in "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+filename+"\t##################################################################");





objlibFileSystem.DeleteFile(App.glsGlobal.TMP_DIR_FIRMEPATH+filename),
GlsGeneral.WriteLog("OK - FILE FIRMA RIENTRI GENERATO PER "+filename);
}catch(excp){

GlsGeneral.WriteLog("############################################ IMMAGINE FIRMA  NON SALVATA a causa di errore "+excp.message),
GlsGeneral.WriteLog("NOT OK - FILE FIRMA RIENTRI NON GENERATO PER "+filename);
}

}

function showFirmaPanel(result_for_driver,selectedNames,onCancelCallback,onOkCallback){






































































































































































































































































































function onDrawSignature(){
cSignature_draw=!0,
cSignature.removeEventListener("swipe",onDrawSignature);
}cSignature_draw=!1;var prevBackgroundColor,indexFirma=-1,UltimaFirma="",prevIndex=-1,rows=[];viewFirma=Ti.UI.createView({top:0,left:0,right:0,bottom:0,backgroundColor:viewDati.backgroundColor});var lblTitolo=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:24,fontWeight:"bold"},color:"black",top:0,width:300,height:Ti.UI.SIZE,text:"INSERIMENTO FIRMA",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP});viewFirma.add(lblTitolo);var lblFirmaNomeInChiaro=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:18,fontWeight:"bold"},color:"black",left:10,top:60,width:170,height:Ti.UI.SIZE,textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP});lblFirmaNomeInChiaro.text="Nome in chiaro",viewFirma.add(lblFirmaNomeInChiaro);var edtFirma=Ti.UI.createTextField({font:{fontFamily:"Arial",fontSize:24,fontWeight:"bold"},maxLength:32,color:"black",backgroundColor:"white",borderColor:"black",borderWidth:1,left:1.5,right:1.5,top:100,height:50,bubbleParent:!1,autocorrect:!1,autocapitalization:Ti.UI.TEXT_AUTOCAPITALIZATION_NONE,zIndex:1});edtFirma.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("alphanumber",!0,null,!0,!0),edtFirma.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtFirma),keyboard.show())});var selectedBackgroundColor="#1E90FF";keyboard.setKeypressCallback(function(key){return(Ti.API.info("####################################################################  IN  keyboard setKeypressCallback "),disable)?void(disable=!1):""==edtFirma.value.trim()?void(listFirme.visible=!1):(good_value=edtFirma.value,indexFirma=findFirmaIndex(edtFirma.value.trim()),0>indexFirma?void(listFirme.visible=!1):edtFirma.value.trim().toLowerCase()==listaFirmeArray[indexFirma].trim().toLowerCase()?void(listFirme.visible=!1):void(-1<prevIndex&&(rows[prevIndex].backgroundColor=prevBackgroundColor),prevIndex=indexFirma,prevBackgroundColor=rows[prevIndex].backgroundColor,rows[prevIndex].backgroundColor="#1E90FF",disableScroll=!0,listFirme.selectRow(indexFirma),listFirme.visible=!0))}),viewFirma.add(edtFirma),viewFirma.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtFirma.blur()});var listFirme=Ti.UI.createTableView({top:160,left:1.5,right:1.5,bottom:10,backgroundColor:"white",borderColor:"black",borderWidth:1,visible:!1,zIndex:3});viewFirma.add(listFirme),objGestioneFirme.LoadFirmeInRam(),listaFirmeArray=objGestioneFirme.LoadListFirme(),listFirme.data=[],rows=[];for(var counter=0,ln=listaFirmeArray.length;counter<ln;counter++){var row=Ti.UI.createTableViewRow({height:Ti.UI.SIZE,left:0,right:0,backgroundColor:"white"}),label=Ti.UI.createLabel({left:5,font:{fontFamily:"Arial",fontSize:18},color:"black",text:listaFirmeArray[counter].toUpperCase(),height:40});row.add(label),rows.push(row)}listFirme.data=rows,listFirme.addEventListener("click",function(e){Titanium.UI.Android.hideSoftKeyboard(),edtFirma.blur(),-1<prevIndex&&(rows[prevIndex].backgroundColor=prevBackgroundColor),prevIndex=e.index,prevBackgroundColor=rows[prevIndex].backgroundColor,e.row.backgroundColor="#1E90FF",disable=!0,edtFirma.value=listaFirmeArray[e.index],edtFirma.fireEvent("change"),listFirme.visible=!1});var disableScroll=!1;listFirme.addEventListener("scroll",function(){return disableScroll?void(disableScroll=!1):void(Titanium.UI.Android.hideSoftKeyboard(),edtFirma.blur())});var lblFirma=Ti.UI.createLabel({font:{fontFamily:"Arial",fontSize:18,fontWeight:"bold"},color:"black",left:10,top:170,width:170,height:Ti.UI.SIZE,text:"Firma qui",textAlign:Titanium.UI.TEXT_ALIGNMENT_LEFT,verticalAlign:Titanium.UI.TEXT_VERTICAL_ALIGNMENT_TOP});viewFirma.add(lblFirma);var buttonClean=Ti.UI.createButton({font:{fontFamily:"Arial",fontSize:20},color:"black",borderColor:"black",borderWidth:1,title:"PULISCI",textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,backgroundColor:"#C0C0C0",top:160,right:10,width:150,height:39});viewFirma.add(buttonClean);var Paint=require("ti.paint"),cSignature_background=Ti.UI.createView({backgroundColor:"white",top:210,right:0,height:135,left:0}),cSignature=Paint.createPaintView({backgroundColor:"transparent",top:0,right:0,height:135,left:0,strokeColor:"black",strokeAlpha:255,strokeWidth:5});cSignature_background.add(cSignature);;

cSignature.addEventListener("swipe",onDrawSignature),

viewFirma.add(cSignature_background),

buttonClean.addEventListener("click",function(){

try{
!0==cSignature_draw&&(
cSignature_draw=!1,
cSignature.addEventListener("swipe",onDrawSignature)),


cSignature.clear();
}catch(excp){

}

});var




viewButtons=Ti.UI.createView({
bottom:30,
left:0,
right:0,
height:50,
backgroundColor:viewDati.backgroundColor}),



buttonCancel=Ti.UI.createButton({

font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
title:"ANNULLA",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
backgroundColor:"#C0C0C0",
left:10,
width:150,
height:39});


buttonCancel.addEventListener("click",function(){

m_buttonClicked=!1,

"function"==typeof onCancelCallback&&
onCancelCallback();


}),

viewButtons.add(buttonCancel);var


buttonGo=Ti.UI.createButton({

font:{
fontFamily:"Arial",
fontSize:20},

color:"black",
borderColor:"black",
borderWidth:1,
title:"SALVA",
textAlign:Titanium.UI.TEXT_ALIGNMENT_CENTER,
backgroundColor:"#C0C0C0",
right:10,
width:150,
height:39}),

bclick=!1;

buttonGo.addEventListener("click",function(){

if(!bclick)




if(bclick=!0,""!==edtFirma.value.trim()&&!0==cSignature_draw){




objGestioneFirme.CkhFileFirme(edtFirma.value.trim()),

listaFirmeArray=objGestioneFirme.LoadListFirme(),

objGestioneFirme.WriteFirmeToDisk();var


now=App.getDateTimeObject(),
tmpSignatureFileName=""+now.year+now.month+now.day+now.hours+now.minutes+now.seconds+now.milliseconds;
saveImage(cSignature_background,tmpSignatureFileName+".jpg",!1),



createFileAndSignature(result_for_driver,selectedNames,edtFirma.value.trim(),tmpSignatureFileName),

"function"==typeof onOkCallback&&
onOkCallback();


}else

App.UI.notification.showMessage(win,"Inserire nome in chiaro e firma per proseguire.",function(){
bclick=!1;

});



}),

viewButtons.add(buttonGo),

viewFirma.add(viewButtons),

viewDati.add(viewFirma);

}


function createFileAndSignature(result_for_driver,selectedNames,firmaInChiaro,tmpSignatureFileName){var

Compression=require("ti.compression"),
path=App.getAndroidAppData();









Ti.API.info("##### Preparing tx file for dataspooler transmission #####"),
GlsGeneral.CreaFileXTrasmissione(),

Ti.API.info("##### start loop for "+result_for_driver.length+" items");

for(var counter=0,
ln=result_for_driver.length;counter<ln;counter++){var

driver_info=result_for_driver[counter],
driver_name=selectedNames[counter],


drv_name_for_filename=driver_name;
drv_name_for_filename=drv_name_for_filename.replace("_","");var

Now=App.getDateTimeObject(),
currentDate=GlsUtil.Right(Now.year,2)+Now.month+Now.day,
currentTime=""+Now.hours+""+Now.minutes,

info=glsCheckReturn.getSpedCheckedInfoForDriver(driver_info.codice_autista),

filename=glsCheckReturn.getBorderoFilename(driver_info.codice_autista,drv_name_for_filename,currentDate,currentTime,info.totspedizioni,info.totcolli,info.totpeso,info.totcassegni,info.totpassegnati,info.totincassi,firmaInChiaro);
Ti.API.info("##### current file name for driver "+driver_info.codice_autista+" is "+filename),

Ti.API.info("##### writing progress file for driver "+driver_info.codice_autista),
glsCheckReturn.writeProgressFile(driver_info.codice_autista,driver_name,currentDate,currentTime,firmaInChiaro,filename);var


sped_lette=glsCheckReturn.getAllSpedCheckedForDriver(driver_info.codice_autista),
numb=sped_lette.length;
glsCheckReturn.removeSpedCheckedForDriver(driver_info.codice_autista);var
lNumRecords=App.settingsManager.getValue("lNumRecords"),
lMaxRecords=App.settingsManager.getValue("lMaxRecords");
lNumRecords-=numb,
0>lNumRecords&&(
lNumRecords=0),
App.settingsManager.setValue("lNumRecords",lNumRecords),
GlsGeneral.DataIcon(!0),
dataIn.setDataInYes(),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),


Ti.API.info("##### renaming tempfile for driver "+driver_info.codice_autista+" to "+filename+".jpg"),


objlibFileSystem.CopyFile(App.glsGlobal.DIR_FIRMEPATH+tmpSignatureFileName+".jpg",App.glsGlobal.DIR_FIRMEPATH+filename+".jpg");var

file=Titanium.Filesystem.getFile(path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+filename+".jpg"),

zipfilename=path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+filename+".zop",

result=Compression.zip(zipfilename,[file.nativePath]);

objlibFileSystem.DeleteFile(App.glsGlobal.DIR_FIRMEPATH+filename+".jpg"),

GlsGeneral.WriteLog("############################################ IMMAGINE FIRMA  SALVATA e COMPRESSA in "+path+Ti.Filesystem.separator+App.glsGlobal.DIR_FIRMEPATH+zipfilename+"\t##################################################################");

}

Ti.API.info("#### removing temp signature file"),


objlibFileSystem.DeleteFile(App.glsGlobal.DIR_FIRMEPATH+tmpSignatureFileName+".jpg");

var activePath=require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator;
Ti.API.info("#### renaming progress data file");


for(var files=objlibFileSystem.GetFilesList(App.glsGlobal.DATAPATH),counter=0,
ln=files.length;counter<ln;counter++)
if(App.strStartsWith(files[counter],"X_BM_")){var
fl=Ti.Filesystem.getFile(activePath+App.glsGlobal.DATAPATH+files[counter]),
borderoFilename=files[counter].replace("X_","");
fl.rename(borderoFilename);
}


Ti.API.info("#### renaming signature data file");



for(var firmes=objlibFileSystem.GetFilesList(App.glsGlobal.DIR_FIRMEPATH),counter=0,
ln=firmes.length;counter<ln;counter++)

if(-1!=firmes[counter].indexOf(".zop")){var
fl=Ti.Filesystem.getFile(activePath+App.glsGlobal.DIR_FIRMEPATH+firmes[counter]),
borderoFilename=firmes[counter].replace(".zop",".zip");
fl.rename(borderoFilename);
}


App.settingsManager.setValue("ReadyTrxFile",!0),

Ti.API.info("##### end loop for "+result_for_driver.length+" items");

}


function hideFirma(){
null!=viewFirma&&(
viewDati.remove(viewFirma),
viewFirma=null);

}










function cleanDataForcheckSpedOnProgress(){

result_for_driver=[],
m_drivers_counter=0;

}

function checkSpedOnProgress(){

if(m_drivers_counter>=m_drivers.length){


GlsGeneral.WriteLog("Controllo finale rientri - TERMINATO LOOP CHIAMATE per verifica finale"),

Ti.API.info("##### checkSpedOnProgress - TERMINATO LOOP CHIAMATE per verifica finale");



for(var


driver_result,msg_to_show=!1,counter=0,ln=result_for_driver.length;counter<ln;counter++)
if(driver_result=result_for_driver[counter],!1==driver_result.status||!0==driver_result.status&&""!==driver_result.risposta){
msg_to_show=!0;
break;
}


if(msg_to_show){

var messageViewManager=require("ui/handheld/common/component/messageListFullScreen");

messageViews=messageViewManager.createBasePanels(viewDati.backgroundColor),

messageViews.messageView.add(messageViewManager.createTitleAttention()),

Ti.API.info("##### finalCheck - MESSAGGI DA MOSTRARE per verifica finale");

for(var counter=0,
ln=result_for_driver.length;counter<ln;counter++){var

driver_result=result_for_driver[counter],
driver_name=m_drivers_name[counter];






if(messageViews.messageView.add(messageViewManager.createSubtitle("AUTISTA "+driver_name)),GlsGeneral.WriteLog("Controllo finale rientri - VERIFICA FINALE - MESSAGGI PER AUTISTA "+driver_name),Ti.API.info("##### finalCheck- VERIFICA FINALE - MESSAGGI PER AUTISTA "+driver_name),!1==driver_result.status)

messageViews.messageView.add(messageViewManager.createMessageRow("Errore durante la chiamata di verifica finale.")),

messageViews.messageView.add(messageViewManager.createLineSeparator());else



if(""!=driver_result.risposta){



for(var rows=driver_result.risposta.split("$"),cn=0,
lnk=rows.length;cn<lnk;cn++)

if(""!=rows[cn].trim()){var

columns=rows[cn].split("|"),

msg=columns[0]+columns[1]+"\r\n"+columns[2]+"\r\n"+columns[6];

messageViews.messageView.add(messageViewManager.createMessageRow(msg)),

messageViews.messageView.add(messageViewManager.createLineSeparator());

}}else



messageViews.messageView.add(messageViewManager.createMessageRow("Nessuna anomalia.")),

messageViews.messageView.add(messageViewManager.createLineSeparator());



}var



baseView=messageViewManager.createBaseButtonView(),

yesButton=messageViewManager.createYesButton(),
noButton=messageViewManager.createNoButton();

messageViews.messageView.add(messageViewManager.createMessageAttention("RILEGGI LE SPEDIZIONI")),

noButton.addEventListener("click",function(){



showFirmaPanel(result_for_driver,m_drivers_name,function(){



hideFirma(),
buttonView.setButtonVisibileStatus(0,!0),
buttonView.setButtonVisibileStatus(4,!0),
hideDriverList(),
m_buttonClicked=!1;

},function(){


















return Ti.API.info("### TERMINE PREPARAZIONE FILES DA INVIARE"),void App.UI.notification.showMessage(win,"Terminata preparazione dati e firme per invio.",function(){return hideFirma(),buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(2,!1),buttonView.setButtonVisibileStatus(4,!0),hideDriverList(),m_buttonClicked=!1,App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),void SetForm()});

}),

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1;
}),

yesButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
messageViews=null,
viewMessageVisibile=!1,

m_buttonClicked=!1,



buttonView.setButtonVisibileStatus(2,!0),
buttonView.setButtonVisibileStatus(0,!0),
buttonView.setButtonVisibileStatus(4,!0),

buttonView.getButton(2).color="red",
buttonView.getButton(2).title="LISTA";
}),

baseView.add(yesButton),
baseView.add(noButton),

messageViews.messageView.add(baseView),

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),


viewDati.add(messageViews.baseView),
viewMessageVisibile=!0;

}else










































return Ti.API.info("##### finalCheck - NO MESSAGGI DA MOSTRARE per verifica finale"),actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void showFirmaPanel(result_for_driver,m_drivers_name,function(){hideFirma(),buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(4,!0),hideDriverList(),m_buttonClicked=!1},function(){return Ti.API.info("### TERMINE PREPARAZIONE FILES DA INVIARE"),void App.UI.notification.showMessage(win,"Terminata preparazione dati e firme per invio.",function(){return hideFirma(),buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(2,!1),buttonView.setButtonVisibileStatus(4,!0),hideDriverList(),m_buttonClicked=!1,App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),void SetForm()})});



return;
}


var driver=m_drivers[m_drivers_counter];

Ti.API.info("##### checkSpedOnProgress - Check for driver "+driver),

glsCheckReturn.checkProgressStatusReturn(driver,"","T","",function(result){


result_for_driver.push(result);

var risposta=result.risposta;



if(Ti.API.info("#### driver "+driver+" - risposta "+risposta),""!=risposta){
var rows=risposta.split("$");

Ti.API.info("#### driver "+driver+" - righe ricevute "+rows.length-1);
}else
Ti.API.info("#### driver "+driver+" - righe ricevute 0");




m_drivers_counter++,
checkSpedOnProgress();

},function(result){


Ti.API.info("#### failure for driver "+driver),


result_for_driver.push(result),

m_drivers_counter++,
checkSpedOnProgress();

});




}

function finalCheck(selectedDrivers,selectedNames){

GlsGeneral.WriteLog("Verifica connessione per avvio controllo finale rientri"),


actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){

m_buttonClicked=!1,

hideDriverList(),

glsCheckReturn.checkConnectivity(function(){

GlsGeneral.WriteLog("Controllo finale rientri - connessione ATTIVA"),
m_drivers=selectedDrivers,
m_drivers_name=selectedNames,

cleanDataForcheckSpedOnProgress(),

checkSpedOnProgress();

},
function(){


GlsGeneral.WriteLog("Controllo finale rientri - connessione NON ATTIVA"),

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),



fuoriTuttiMessageManager.showNoConnessioneUscitaRientriMessage(win,function(){

buttonView.setButtonVisibileStatus(0,!0),
buttonView.setButtonVisibileStatus(4,!0),
hideDriverList(),
m_buttonClicked=!1;

});

});

},1e3);

});
}

function finalCheck_OLD(selectedDrivers,selectedNames){

GlsGeneral.WriteLog("Verifica connessione per avvio controllo finale rientri"),



actWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),

actWin.openAsModal(function(){

setTimeout(function(){

m_buttonClicked=!1,

hideDriverList(),

glsCheckReturn.checkConnectivity(function(){


GlsGeneral.WriteLog("Controllo finale rientri - connessione ATTIVA");





for(var


driver,result_for_driver=[],counter=0,ln=selectedDrivers.length;counter<ln;counter++)driver=selectedDrivers[counter],

glsCheckReturn.checkProgressStatusReturn(driver,"","T","",function(result){


result_for_driver.push(result);

var risposta=result.risposta;

Ti.API.info("#### driver "+driver+" - risposta "+risposta);

var rows=risposta.split("$");

Ti.API.info("#### driver "+driver+" - righe ricevute "+rows.length);

},function(result){



result_for_driver.push(result);

});



GlsGeneral.WriteLog("Controllo finale rientri - TERMINATO LOOP CHIAMATE per verifica finale"),

Ti.API.info("##### finalCheck - TERMINATO LOOP CHIAMATE per verifica finale");



for(var

driver_result,msg_to_show=!1,counter=0,ln=result_for_driver.length;counter<ln;counter++)
if(driver_result=result_for_driver[counter],!1==driver_result.status||!0==driver_result.status&&""!==driver_result.risposta){
msg_to_show=!0;
break;
}


if(msg_to_show){

var messageViewManager=require("ui/handheld/common/component/messageListFullScreen");

messageViews=messageViewManager.createBasePanels(viewDati.backgroundColor),

messageViews.messageView.add(messageViewManager.createTitleAttention()),

Ti.API.info("##### finalCheck - MESSAGGI DA MOSTRARE per verifica finale");

for(var counter=0,ln=result_for_driver.length;counter<ln;counter++){var

driver_result=result_for_driver[counter],
driver_name=selectedNames[counter];






if(messageViews.messageView.add(messageViewManager.createSubtitle("AUTISTA "+driver_name)),GlsGeneral.WriteLog("Controllo finale rientri - VERIFICA FINALE - MESSAGGI PER AUTISTA "+driver_name),Ti.API.info("##### finalCheck- VERIFICA FINALE - MESSAGGI PER AUTISTA "+driver_name),!1==driver_result.status)

messageViews.messageView.add(messageViewManager.createMessageRow("Errore durante la chiamata di verifica finale.")),

messageViews.messageView.add(messageViewManager.createLineSeparator());else



if(""!=driver_result.risposta){



for(var rows=driver_result.risposta.split("$"),cn=0,lnk=rows.length;cn<lnk;cn++)

if(""!=rows[cn].trim()){var

columns=rows[cn].split("|"),

msg=columns[0]+columns[1]+"\r\n"+columns[2]+"\r\n"+columns[6];

messageViews.messageView.add(messageViewManager.createMessageRow(msg)),

messageViews.messageView.add(messageViewManager.createLineSeparator());

}}else



messageViews.messageView.add(messageViewManager.createMessageRow("Nessuna anomalia.")),

messageViews.messageView.add(messageViewManager.createLineSeparator());



}var



baseView=messageViewManager.createBaseButtonView(),

yesButton=messageViewManager.createYesButton(),
noButton=messageViewManager.createNoButton();

messageViews.messageView.add(messageViewManager.createMessageAttention("RILEGGI LE SPEDIZIONI")),

noButton.addEventListener("click",function(){



showFirmaPanel(result_for_driver,selectedNames,function(){



hideFirma(),
buttonView.setButtonVisibileStatus(0,!0),
buttonView.setButtonVisibileStatus(4,!0),
hideDriverList(),
m_buttonClicked=!1;

},function(){


















return Ti.API.info("### TERMINE PREPARAZIONE FILES DA INVIARE"),void App.UI.notification.showMessage(win,"Terminata preparazione dati e firme per invio.",function(){return hideFirma(),buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(2,!1),buttonView.setButtonVisibileStatus(4,!0),hideDriverList(),m_buttonClicked=!1,App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),void SetForm()});

}),


viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1;








}),

yesButton.addEventListener("click",function(){

viewDati.remove(messageViews.baseView),
viewMessageVisibile=!1,

m_buttonClicked=!1,



buttonView.setButtonVisibileStatus(2,!0),
buttonView.setButtonVisibileStatus(0,!0),
buttonView.setButtonVisibileStatus(4,!0),

buttonView.getButton(2).color="red",
buttonView.getButton(2).title="LISTA";
}),


baseView.add(yesButton),
baseView.add(noButton),

messageViews.messageView.add(baseView),

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),


viewDati.add(messageViews.baseView),
viewMessageVisibile=!0;


}else










































return Ti.API.info("##### finalCheck - NO MESSAGGI DA MOSTRARE per verifica finale"),actWin&&(actWin.hide(),actWin.closeAsModal(),actWin=null),void showFirmaPanel(result_for_driver,selectedNames,function(){hideFirma(),buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(4,!0),hideDriverList(),m_buttonClicked=!1},function(){return Ti.API.info("### TERMINE PREPARAZIONE FILES DA INVIARE"),void App.UI.notification.showMessage(win,"Terminata preparazione dati e firme per invio.",function(){return hideFirma(),buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(2,!1),buttonView.setButtonVisibileStatus(4,!0),hideDriverList(),m_buttonClicked=!1,App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),void SetForm()})});





},function(){


GlsGeneral.WriteLog("Controllo finale rientri - connessione NON ATTIVA"),

actWin&&(
actWin.hide(),
actWin.closeAsModal(),
actWin=null),










fuoriTuttiMessageManager.showNoConnessioneUscitaRientriMessage(win,function(){

buttonView.setButtonVisibileStatus(0,!0),
buttonView.setButtonVisibileStatus(4,!0),
hideDriverList(),
m_buttonClicked=!1;

});

});

},1e3);

});

}
























































































function LetturaAssAutista_Tag0_secondStep(onCompletedCallback){



var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),sRecord=fDati.DbTextRecord(lRecord),fDati.DbTextClose(),""==sRecord.trim())








return void App.UI.notification.showMessage(win,"Nessun autista letto dalla tabella",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});


sStartLinea="***";
var res=GlsGeneral.LeggiAutista(sRecord);

sDescrizioneAutista=res.sDescrizione,
sCodiceAutista=res.sCodice,

labelAutistaDescrizione.text=sDescrizioneAutista,
App.settingsManager.setValue("sAssAutistaEdtCodiceTag","1"),
SetForm(),

"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);



}

function LetturaAssAutista(sCodice,onCompletedCallback){

var tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

if("0"==tag){



"Checked"===App.settingsManager.getValue("sFlagAssAutista")&&(
edtCodice.value=sCodice.trim()),


edtCodice.value=GlsUtil.Mid(edtCodice.value+"    ",1,4);

var fDati=require("/gls_moduli/libTextDataBase").createlibTextDataBase();




if(fDati.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLAAUTISTI),lRecord=fDati.DbTextFind(edtCodice.value,1),fDati.DbTextClose(),0>=lRecord)








return void App.UI.notification.showMessage(win,"Codice autista "+edtCodice.value+" non trovato.",function(){"function"==typeof onCompletedCallback&&onCompletedCallback(!1)});var



codAut=edtCodice.value.trim(),
intAut=parseInt(codAut,10);

labelSocket.text="",

LetturaAssAutista_Tag0_secondStep(onCompletedCallback);



}else{


var codiceAutAss=parseInt(sCodiceAutista.trim(),10);



if(sCodice=GlsGeneral.CheckCodice(sCodice),""===sCodice)









return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Barcode non valido.",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});

objGestioneNotificheLED.notifySUCCESS(),




sTipoLettura=App.settingsManager.getValue("sTipoLettura");

var is_checked=glsCheckReturn.isSpedChecked(codiceAutAss,sCodice);

if(!0==is_checked)










return objGestioneNotificheLED.notifyERROR(),objGestioneNotificheLED.setScanningAllowed(!1),void App.UI.notification.showMessage(win,"Codice "+GlsUtil.Mid(sCodice,1,8)+" "+GlsUtil.Mid(sCodice,9,sCodice.length)+" gi\xE0 letto",function(){return objGestioneNotificheLED.setScanningAllowed(!0),void("function"==typeof onCompletedCallback&&onCompletedCallback(!1))});




glsCheckReturn.checkProgressStatusReturn(codiceAutAss,sCodice,"B","",function(result){


if(glsCheckReturn.barcodeNotFound(result)){


var json_info={
status:!1,
barcode:"",
tipo:"B",
codice_autista:"",
bloccante:"S",
risposta:"Barcode non riconosciuto",
informazioni:"",
comunicazione:"",
assegnati:""};














return void fuoriTuttiMessageManager.showRientriBloccanteNonRiconosciutoMessage(win,json_info,function(){return m_buttonClicked=!1,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});

}





if("ok"==result.risposta.trim().toLowerCase()&&(result.risposta=""),"S"==result.bloccante)














return void fuoriTuttiMessageManager.showRientriBloccanteMessage(win,result,function(){return m_buttonClicked=!1,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0))});





if(""==result.risposta.trim()&&""==result.comunicazione.trim()){



labelSocket.text="";var

Now=App.getDateTimeObject(),
sOra=Now.hours+"-"+Now.minutes,
sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes;

GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,codiceAutAss);

var info={
status:result.status,
barcode:sCodice,
tipo:"B",
codice_autista:codiceAutAss,
bloccante:result.bloccante,
risposta:result.risposta,
comunicazione:result.comunicazione,
informazioni:result.informazioni,
assegnati:result.assegnati,
data:moment().format("DD/MM/YY"),
ora:sOra};












return glsCheckReturn.addSpedChecked(codiceAutAss,sCodice,info,result.informazioni),dataIn.setDataInYes(),GlsGeneral.DataIcon(!0),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),m_buttonClicked=!1,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));

}



fuoriTuttiMessageManager.showRientriNonBloccanteMessage(win,result,function(){

labelSocket.text="";var

Now=App.getDateTimeObject(),
sOra=Now.hours+"-"+Now.minutes,

sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes;

GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,codiceAutAss);

var info={
status:result.status,
barcode:sCodice,
tipo:"B",
codice_autista:codiceAutAss,
bloccante:result.bloccante,
risposta:result.risposta,
comunicazione:result.comunicazione,
informazioni:result.informazioni,
assegnati:result.assegnati,
data:moment().format("DD/MM/YY"),
ora:sOra};












return glsCheckReturn.addSpedChecked(codiceAutAss,sCodice,info,result.informazioni),dataIn.setDataInYes(),GlsGeneral.DataIcon(!0),lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),m_buttonClicked=!1,void("function"==typeof onCompletedCallback&&onCompletedCallback(!0));



});














},function(result){


GlsGeneral.WriteLog("Controllo in assegnazione rientri FALLITO per barcode "+sCodice+" e autista "+codiceAutAss.toString()),

labelSocket.text="Comunicazione socket con server NON ATTIVA";var

Now=App.getDateTimeObject(),
sOra=Now.hours+"-"+Now.minutes,

sDataOra=GlsUtil.Right(Now.year,2)+Now.month+Now.day+Now.hours+Now.minutes;

GlsGeneral.AppendiRecord(sTipoLettura+sCodice+sCodiceAutista+sStartLinea+sDataOra,codiceAutAss);

var info={
status:!1,
barcode:sCodice,
tipo:"B",
codice_autista:codiceAutAss,
bloccante:"",
risposta:"",
comunicazione:"",
informazioni:"",
assegnati:"",
data:moment().format("DD/MM/YY"),
ora:sOra};


glsCheckReturn.addSpedChecked(codiceAutAss,sCodice,info,""),

dataIn.setDataInYes(),
GlsGeneral.DataIcon(!0),
lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),


m_buttonClicked=!1,
"function"==typeof onCompletedCallback&&
onCompletedCallback(!0);


});





}

}

function barcodeReadSuccessCallback(e){

if(b_barcodeReadEnabled){


b_barcodeReadEnabled=!1,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!1),

Titanium.API.info("#################################   in frmLescetturaAssegnazioneAutistiRientri e barcodeReadSuccessCallback  per barcode "+e.barcodeData+"    #################################"),
GlsGeneral.WriteLog("OK - LetturaAssegnazioneAutistiRientri, lettura barcode "+e.barcodeData),

ControlloSocket=GoodParcel.IsBadSped(e.barcodeData),
Titanium.API.info("#################################   ControlloSocket "+ControlloSocket+"    #################################");

try{
soundManager.play_decode(),
Titanium.Media.vibrate();
}catch(exception){
}


edtCodice.value=GlsGeneral.FormatCodice(e.barcodeData);
var code=edtCodice.value;

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),

LetturaAssAutista(code,function(e){
b_barcodeReadEnabled=!0,
edtCodice.value="";

}),

edtCodice.value=""}
}

function barcodeReadFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaAssegnazioneAutistiRientri e barcodeReadFailureCallback  per barcode     #################################");

}

function barcodeinitFailureCallback(e){
Titanium.API.info("#################################   in frmLetturaAssegnazioneAutistiRientri  barcodeinitFailureCallback   #################################");
}







function buttonTwoCallback(){

viewMessageVisibile||


_isWaiting||


m_buttonClicked||(


m_buttonClicked=!0,

null!=messageViews&&(
viewDati.add(messageViews.baseView),
viewMessageVisibile=!0,

messageViews.messageView.scrollTo(0,0),

buttonView.setButtonVisibileStatus(0,!1),
buttonView.setButtonVisibileStatus(2,!1),
buttonView.setButtonVisibileStatus(4,!1)),


m_buttonClicked=!1);

}

function entCallback(){

if(!_isWaiting&&!


m_buttonClicked&&


b_barcodeReadEnabled){




var code=edtCodice.value.toUpperCase();

0<code.length&&(

objGestioneNotificheLED=require("/gls_moduli/GestioneNotificheLED").createGestioneNotificheLED(dolphinBarcodeReader),

m_buttonClicked=!0,

App.settingsManager.setValue("LetturaBarcodeDaTastiera",!0),

b_barcodeReadEnabled=!1,

16<=code.length&&(
soundManager.play_decode(),
ControlloSocket=GoodParcel.IsBadSped(code),
Titanium.API.info("#################################   ControlloSocket "+ControlloSocket+"    #################################")),


LetturaAssAutista(code,function(e){

!0===e,


b_barcodeReadEnabled=!0,
m_buttonClicked=!1,
edtCodice.value="";


}))}



}


function escCallback(){
if(!_isWaiting&&!


m_buttonClicked){


m_buttonClicked=!0;

var edtCodice_tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

if("1"==edtCodice_tag)

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0"),
SetForm();else

{



var sped_in_memory=glsCheckReturn.getAllSpedChecked();

if(0<sped_in_memory.length)





































return void App.UI.notification.showDialog(win,"Le ultime letture effettuate andranno perse, Confermi?",function(){glsCheckReturn.removeAllSpedChecked();var lNumRecords=App.settingsManager.getValue("lNumRecords");lNumRecords=0,App.settingsManager.setValue("lNumRecords",lNumRecords),GlsGeneral.DataIcon(!1),dataIn.setDataInNo(),App.missing(dolphinBarcodeReader)||(dolphinBarcodeReader.releaseBarcode(),dolphinBarcodeReader=null),clearInterval(intervalID),EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),EscActWin.openAsModal(function(){setTimeout(function(){EscActWin.hide(),EscActWin.closeAsModal(),EscActWin=null,App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE)},1e3)})},function(){m_buttonClicked=!1});



glsCheckReturn.removeAllSpedChecked();

var lNumRecords=App.settingsManager.getValue("lNumRecords");
lNumRecords=0,
App.settingsManager.setValue("lNumRecords",lNumRecords),

GlsGeneral.DataIcon(!1),


App.missing(dolphinBarcodeReader)||(
dolphinBarcodeReader.releaseBarcode(),
dolphinBarcodeReader=null),


clearInterval(intervalID),

EscActWin=App.UI.notification.showActivityIndicator(win,"Attendere prego..."),
EscActWin.openAsModal(function(){
setTimeout(function(){
EscActWin.hide(),
EscActWin.closeAsModal(),
EscActWin=null,
App.UI.navController.goBack(1,App.UI.navController.ANIMATION_MODE_FADE);
},1e3);
});

}

m_buttonClicked=!1}
}












function ToggleAutistaCodice(bAutista){


edtCodice.value="",

bAutista?(
btnFinish.visible=!1,
label3.text="Codice Autista",
labelAutistaDescrizione.text="",
labelAutista.visible=!1,
edtCodice.maxLength=4,
edtCodice.width=76.5,


keyboard=new keybMgr("numbersonly",!0,null,!0,!0),
keyboard.setEnterCallback(entCallback),


edtCodice.enabled="Checked"!==App.settingsManager.getValue("sFlagAssAutista"),



App.settingsManager.setValue("sAssAutistaEdtCodiceTag","0")):(

btnFinish.visible=!0,
label3.text="Codice Collo",
labelAutista.visible=!0,
edtCodice.maxLength=18,
edtCodice.width=343.5,
edtCodice.enabled=!0,


keyboard=new keybMgr("alphanumber",!0,null,!0,!0),
keyboard.setEnterCallback(entCallback),

App.settingsManager.setValue("sAssAutistaEdtCodiceTag","1"));


}

function SetForm(){

var edtCodice_tag=App.settingsManager.getValue("sAssAutistaEdtCodiceTag");

"0"==edtCodice_tag?

ToggleAutistaCodice(!0):

"1"==edtCodice_tag&&
ToggleAutistaCodice(!1);

}Ti.API.info("############  IN LETTURA ASSEGNAZIONE CON CHECK RIENTRI ############");var ControlloSocket,buttonView=null,sTipoLettura=App.settingsManager.getValue("sTipoLettura"),GlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),moment=require("libraries/moment/moment"),GestioneXMLSmart=require("/gls_moduli/SMART_BRIDGE_GestioneXML").createGestioneXMLSmart(),objlibFileSystem=require("/gls_moduli/libFileSystem").createlibFileSystem(),objGestioneFirme=require("/gls_moduli/GestioneFirme").createGestioneFirme(),glsCheckReturn=require("/gls_moduli/GlsCheckReturn").createGlsCheckReturn(),fuoriTuttiMessageManager=require("ui/handheld/android/component/fuorituttiCustomMessages").createFuoriTuttiCustomMessages(),objGestioneNotificheLED=null,dolphinBarcodeReader=null,intervalID=-1,b_barcodeReadEnabled=!1,win=Ti.UI.createView({backgroundColor:App.UI.settingsManager.getHomePageConfig().backgroundColor,layout:"vertical"}),viewDati=require("ui/handheld/common/component/motorolaBaseDataView").getMotorolaBaseDataView();win.add(viewDati);var ver=require("ui/handheld/common/component/appVersion").getAppVersionView();viewDati.add(ver);var dataIn=require("ui/handheld/common/component/dataIn").getDataInView();viewDati.add(dataIn);var battery=require("ui/handheld/common/component/batteryStatus").getBatteryStatusView();battery.bottom=5,viewDati.add(battery);var frmSettings=require("uiConfigs/android/handheld/frmLetturaAssegnazioneAutistaRientriView_Settings").createSettingsManager(),label1=Ti.UI.createLabel(frmSettings.getLabel1Settings());label1.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutistaRientri.label1"),viewDati.add(label1);var label2=Ti.UI.createLabel(frmSettings.getLabel2Settings());label2.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutistaRientri.esc"),viewDati.add(label2);var lblCont=Ti.UI.createLabel(frmSettings.getLblContSettings());lblCont.text=App.settingsManager.getValue("lNumRecords")+" / "+App.settingsManager.getValue("lMaxRecords"),viewDati.add(lblCont);var label3=Ti.UI.createLabel(frmSettings.getLabel3Settings());label3.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutistaRientri.label3"),viewDati.add(label3);var labelAutista=Ti.UI.createLabel(frmSettings.getLabelAutistaSettings());labelAutista.text=App.localeManager.i18n.getString("frmLetturaAssegnazioneAutistaRientri.labelAutista"),viewDati.add(labelAutista);var labelAutistaDescrizione=Ti.UI.createLabel(frmSettings.getLabelAutistaDescrizioneSettings());labelAutistaDescrizione.text="",viewDati.add(labelAutistaDescrizione);var labelSocket=Ti.UI.createLabel(frmSettings.getLabelSocketSettings());labelSocket.text="",viewDati.add(labelSocket);var btnFinish=Ti.UI.createButton(frmSettings.getButtonFinishedSettings());btnFinish.title="OK FINITO",viewDati.add(btnFinish);var viewDriver=null;;var viewFirma=null,cSignature_draw=!1,listaFirmeArray=[],disable=!1,good_value="";;;;;;var messageViews=null,viewMessageVisibile=!1,result_for_driver=[],m_drivers=[],m_drivers_name=[],m_drivers_counter=0;;btnFinish.addEventListener("click",function(){if(!m_buttonClicked){m_buttonClicked=!0;var sped_in_memory=glsCheckReturn.getAllSpedChecked();if(0==sped_in_memory.length)return void App.UI.notification.showMessage(win,"Nessuna spedizione letta.",function(){m_buttonClicked=!1});buttonView.setButtonVisibileStatus(2,!1);var drivers=glsCheckReturn.getAllDriver();showDriverList(drivers,function(){buttonView.setButtonVisibileStatus(0,!0),buttonView.setButtonVisibileStatus(4,!0),hideDriverList()},function(e,n){buttonView.setButtonVisibileStatus(0,!1),buttonView.setButtonVisibileStatus(2,!1),buttonView.setButtonVisibileStatus(4,!1),finalCheck(e,n)})}});var edtCodice=Ti.UI.createTextField(frmSettings.getEdtCodiceSettings());edtCodice.softKeyboardOnFocus=Titanium.UI.Android.SOFT_KEYBOARD_HIDE_ON_FOCUS;var keyboard=null,keybMgr=require("ui/handheld/common/component/glsKeyboard");keyboard=new keybMgr("numbersonly",!0,null,!0,!0),edtCodice.addEventListener("touchstart",function(){keyboard.isVisible()?keyboard.close():(keyboard.setInputComponent(edtCodice),keyboard.show())}),viewDati.add(edtCodice),viewDati.addEventListener("click",function(e){keyboard.isVisible()&&keyboard.close(),Titanium.UI.Android.hideSoftKeyboard(),edtCodice.blur()});var actWin=null;;;;var escSettings={},entSettings=frmSettings.getEntSettings(),buttonOneSettings=frmSettings.getButtonOneSettings(),buttonThreeSettings=frmSettings.getButtonThreeSettings(),buttonTwoSettings=frmSettings.getButtonTwoSettings();;var EscActWin=null,sDescrizioneAutista="",sCodiceAutista="",sStartLinea="",sRecord="",lRecord=-1,sDataOra="",Errore="",DataPreGdo="",MancanzaDocumentoRod=!1;

buttonView=require("ui/handheld/common/component/motorolaSoftwareButtonView").getMotorolaSoftwareButtonView(escSettings,entSettings,buttonOneSettings,buttonTwoSettings,buttonThreeSettings,escCallback,entCallback,null,buttonTwoCallback,null),

win.add(buttonView);var

_isInitializing=!1,

_isWaiting=!0,
m_buttonClicked=!1;

Titanium.UI.Android.hideSoftKeyboard(),

App.debugInfoEnabled&&
Ti.API.info("**** ending window at: "+App.getDate()),

App.debugInfoEnabled&&
Ti.API.info("****** frmLetturaAssegnazioneAutistaRientriView page SCREEN CREATION, available memory: "+Titanium.Platform.availableMemory),

win.reload=function(){

},

win.paused=function(){

},

win.doInit=function(){

},

win.checkForUpdates=function(){

};


{
function refreshInfo(){

if(Ti.App.Properties.hasProperty("exit"))

return void Ti.API.info("##### No refresh - exit occuring");


try{

battery&&

battery.refresh(),


!0==App.settingsManager.getValue("bDataOn")?
dataIn.setDataInYes():

dataIn.setDataInNo();


}catch(excp){

}

}

function onLoad(){

intervalID=setInterval(function(){
refreshInfo(),
refresh();
},6e4),

battery&&(

battery.startMonitoring(),

battery.refresh()),



b_barcodeReadEnabled=!0,
SetForm(),

_isWaiting=!1;

}

function onCloseCleanup(){

battery&&

battery.stopMonitoring(),




App.missing(keyboard)||(
keyboard.isVisible()&&
keyboard.close(),

keyboard.dispose(),
keyboard=null);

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

}

function WriteScondizionatiOdierni(lstrMessage){var

lstrMyDate="",
lstrMyTime="",
lstrLogMessage="",


dt=App.getDateTimeObject();

lstrLogMessage=dt.day+"/"+dt.month+"/"+dt.year+" "+dt.hours+":"+dt.minutes+":"+dt.seconds+" "+lstrMessage;

var fLogWrite=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fLogWrite.DbTextOpenOrCreate(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLASCONDLETTIDELGIORNO),
fLogWrite.DbTextAppend(lstrLogMessage),
fLogWrite.DbTextClose();
};;

}



























































return win.onAnimationCompleted=function(){dolphinBarcodeReader=require("ch.iconmedia.dolphinbarcode"),dolphinBarcodeReader.registerCallbacks({barcodereadsuccess:barcodeReadSuccessCallback,barcodereadfailure:barcodeReadFailureCallback,initfailure:barcodeinitFailureCallback}),m_buttonClicked=!1,b_barcodeReadEnabled=!0,edtCodice.value="",dataIn&&refresh(),App.analytics&&(analyticInfo={timestamp_in:App.getDateTime(),operation:"OPEN",screen:"frmLetturaAssegnazioneAutistaRientriView"},App.UI.analyticsManager.insertAnalytic(analyticInfo)),setTimeout(function(){_isWaiting=!1},App.enableDelay)},win.innerClose=function(){onCloseCleanup()},win.getModuleFilename=function(){return"frmLetturaAssegnazioneAutistaRientriView"},win.isDisposable=function(){return!1},win.load=function(){onLoad()},win;

};