var settingsManager=function(){

},

settings="";





settingsManager.prototype.clear=function(){
settings="",
this.storeSettings(settings);
},






settingsManager.prototype.getValue=function(key){

var sett=this.retrieveSettings();

return sett[key];
},







settingsManager.prototype.setValue=function(key,value){
var sett=this.retrieveSettings();

sett[key]=value,


this.storeSettings(sett);
},






settingsManager.prototype.storeSettings=function(jsonSettings){
Titanium.App.Properties.setString("appSettings",JSON.stringify(jsonSettings)),


settings=JSON.parse(Titanium.App.Properties.getString("appSettings","{}"));

},






settingsManager.prototype.retrieveSettings=function(){































































































































































return("undefined"==typeof settings||""==settings)&&(Titanium.App.Properties.hasProperty("appSettings")?settings=JSON.parse(Titanium.App.Properties.getString("appSettings","{}")):settings={lockTrx:!1,ReadyTrxFile:!1,backdoor:"",fIniFile:0,retMsgBoxYesNo:!1,FrmIstruzioniOK:!1,FrmFotoScondizionatiOK:!1,FrmPesoScondizionatiOK:!1,FrmListTipoDanniOK:!1,FrmfrmLetturaBarcodeDocOK:!1,SelectTipoDanno:"",SelectPesoScond:"",BarcodeScondizionato:"",ImpossibileRicondizionare:!1,RilevamentoPesoAutomatico:!1,FotoSalvata:!1,sDataOraFoto1:"",sDataOraFoto2:"",RichiestaFirmaxRod:!1,retESCIdentPIN:!1,fCausali:null,fRitiri:null,fIdCollo:null,fTabRitiri:null,fColliLetti:null,TipoTrasmissioneAutista:0,ret_fdati:0,ret_fcausali:0,ret_fritiri:0,ret_fidcollo:0,ret_fColliLetti:0,ret_fGabbie:0,TipoUltimaFirma:0,sMyServerIPAddress:"",sForcedServerIPAddress:"",sMySocketPort:"",EmergencyServerIPAddress:"",EmergencySocketPort:"",GlsFtpAddress:"",DataUltimoInvioRepository:null,DataUltimoChkUpdate:null,NumRichiesteUpd:0,EyeKnowProcessTimeout:0,PrevistoTimbroElettronico:!1,LetturaBarcodeDaTastiera:!1,BrigdePresence:!0,iProgressivo:0,iTerminale:0,iAutista:0,sPassword:"",sSede:"",sPunto:"",NameAPN:[6],strAPN:[6],idxAPN:0,NetworkOperator:"",strGprsInfo:"",strMacAddress:"",strMoxaAddress:"",strMoxaPort:"",iAutistaxIdCollo:0,sLetture:"",sTipoLettura:"",sTipoLinea:"",lNumRecords:0,lNumRecordsGP:0,lMaxRecords:0,lMinRecordsBk:0,iControlloLineaCSM:0,iAttivaLineeDirettexGabbie:0,bDataOn:!1,CodiceColloLetturaAutista:"",RiservaDiControllo:!1,sAltriAutisti:"",iStatoDistinta:0,iStatoPesoVolume:0,bShowSetup:!1,bShowProteggi:!1,bChkPassword:!1,bEscType:0,bSelectedCausale:!1,SelectCodiceCausale:"",SelectCodiceNonConf:"",SelectDescNonConf:"",bSelectedNonConf:!1,ProgramType:0,ProgramShow:0,ModoLettura:1,ModoWifi:0,BandaWifi:1,sFlagAssAutista:"",sFlagEmergenza:!1,sFlagEmergenzaSocketPort:!1,sFlagAccessoConSim:!1,chkState:null,GlbstrNColli:"",GlbstrPeso:"",strStatoRitiro:"",sStatoRitiro:0,SelectNumRitiro:"",UUID:"",MasterActivity:!1,ThreadActivity:!1,FileAccessMasterActivity:!1,FileAccessThreadActivity:!1,SocketActivity:!1,bShowPresenzaGps:!1,bShowPresenzaRitiri:!1,bShowRicezioneRitiri:!1,ShowMsgNoBackup:!0,FirstConnection:!0,TipoRicRitAuto:0,RicRitDalleOre:0,RicRitDalMin:0,RicRitAlleOre:0,RicRitAlMin:0,RicRitFreq:0,ArrIdCollo:[],Criterio1:0,CriterioCrescente1:0,Criterio2:0,CriterioCrescente2:0,Criterio3:0,CriterioCrescente3:0,gpsLatitude:"0.0",gpsLongitude:"0.0",gpsAltitude:"0",gpsTimestamp:"00:00:00",SetAlignSede:!1,NAP_NomeinChiaro:"",NAP_ModuloBarcode:!1,NAP_EscapeFirma:!1,NAP_EscapeModuloBarcode:!1,NAP_EscapeNoteNap:!1,strFrmGabbieTagText:"",ContParziale:0,ContTotale:0,sTipoTrx:null,globalIPAddress:"",TipoRicezioneProgramma:null,LastVersion:"",TipoUpdateProgramma:""}),settings;
},

exports.createSettingsManager=function(){
return new settingsManager;
};