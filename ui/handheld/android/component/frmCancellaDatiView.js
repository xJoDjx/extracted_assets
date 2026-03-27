var









App=require("/lib/setup").App,
GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),
modGabbie=require("/gls_moduli/modGabbie").createModGabbieManager();

exports.getCenterView=function(){































function escCallback(){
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

function entCallback(){var

ObjTDB=require("/gls_moduli/libTextDataBase").createlibTextDataBase(),
ObjFS=require("/gls_moduli/libFileSystem").createlibFileSystem(),
ret_fdati=0,
message="",
datiInArchivio=!1;

ObjTDB.DbTextOpenOnly(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),
ret_fdati=ObjTDB.DbTextRecordCount(),
ObjTDB.DbTextClose(),

0<ret_fdati&&(
ObjFS.DeleteFile(App.glsGlobal.DATAPATH+App.glsGlobal.TABELLADATI),
App.settingsManager.setValue("lNumRecords",0),
datiInArchivio=!0