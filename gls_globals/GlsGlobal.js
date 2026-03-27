var GlsGlobal={



CHECKASSEGNAZIONI_DATAPATH:"dati_gls/assegnazioni/",
CHECKRIENTRI_DATAPATH:"dati_gls/rientri/",

TagTipoInfraStruttura:{
SEDE:0,
PUNTO:1,
CSM:2,
NONE:3},


TagModoReset:{
NO_INSTALL:0,
INSTALL:1},


TagModoRicezioneProgramma:{
GLS:0,
COMPLETO:1},


TagModoVisualizzaIstruzioniScondizionati:{
WAIT_SOCKET_RESPONSE_AUTO:0,
CONSEGNARE:1,
NON_CONSEGNARE:2,
NON_CONSEGNARE_E_SPUNTARE:3,
WAIT_SOCKET_RESPONSE_MANUAL:4},


TagProgramShow:{
NORMALE:0,
DISTINTA:1,
GABBIA:2},


TagProcessoLetturaGabbie:{
ARRIVO:0,
PARTENZA:1,
NONE:3},


TagTipoAquisizione:{
AUTO:0,
CONSEGNA:1,
NONCONSEGNA:2,
RITIRO:3,
NAP:4},


TagPesoVolumeShow:{
BARCODE:0,
NUMERO_COLLI:1,
DIMENSIONI:2},



TagProgramType:{
AUTISTI:0,
MAGAZZINO:1,
CSM:2},



TagModoLettura:{
EXECUTIVE:1,
GP:2},



TagModoWiFi:{
NONE:0,
SEDE_WPA:1,
CSM_WPA:2,
GLS_WPA:3,
SEDE_WEP:4,
CSM_WEP:5,
GLS_WEP:6,
GLS_TEST_WEP:7,
CSM_PLUS_WPA:8},



TagStatoLettura:{
NESSUNA_LETTURA:0,
LETTURA_EXECUTIVE:1,
LETTURA_GP:2},



TagTipoTrasmissione:{
TUTTO:0,
CONSEGNE:1,
RITIRI:2},



TagTipoCriterioOrdinamento:{
NESSUNO:0,
RAGIONESOCIALE:1,
LOCALITA:2,
INDIRIZZO:3,
PERCONTO:4,
INTRASEDE:5,
SPRINTER:6},



TipoTrasmissione:{
WiFi:0,
Bluetooth:1},



TagTipoUltimaFirma:{
None:0,
Sign:1,
Barcode:2},



TagConnGPRS:{
NO_ERR:0,
ERR_SERVER_FTP:1,
ERR_TX_FTP:2,
ERR_RX_FTP:3,
ERR_BLUETOOTH:4,
ERR_NO_RITIRI:5,
ERR_NO_AUTISTA:6,
ERR_TX_CONSEGNE:7,
ERR_TX_RITIRI:8,
ERR_PAIRING:9,
ERR_NO_CONNECTION:10},



TagAutomaDataOra:{
SYNC_INTERNET:0,
SYNC_CONSEGNA:1,
SYNC_MANUALE:2},



TagNomeFileConsegne:{
NONE:0,
SENZA_SEDE:1,
CON_SEDE:2},



TagSprinterType:{
TIMBRO:0,
CONTENT_CHECK:1},



AutomaGabbieState:{

SHOW_INFO_START_LINEA:0,


SHOW_INFO_STOP_LINEA:1,


SHOW_ALERT:2,


LEGGI_GABBIA:3,

WAIT_SHOW_INFO_START_LINEA:4,

WAIT_SHOW_INFO_STOP_LINEA:5},




PRG:"G.l.s Italy",
TITOLO:"G.l.s Italy",
_VERSION_:Ti.App.version,
_DEBUGMODE_:!1,
DATI_GLS_PATH:"dati_gls/",
GLS_MAG_AUT_PATH:"dati_gls/temp/",
PROGRAMPATH:"dati_gls/GLSApps/",
DIR_PROGRAMPATH:"dati_gls/GLSApps/",
DATAPATH:"dati_gls/temp/",
DIR_DOWNLOADPATH:"dati_gls/temp/",
DIR_FIRMEPATH:"dati_gls/firme/",

FILE_CODE_SERIAL_DEVICE:"dati_gls/GLSApps/serial_device.txt",
FILE_CODE_IMEI:"dati_gls/GLSApps/imei.txt",
FILE_CODE_SIM:"dati_gls/GLSApps/sim.txt",
FILE_ACTIVATION:"dati_gls/GLSApps/activation.txt",
FILE_MAC_ADDRESS:"dati_gls/GLSApps/macaddress.txt",


TMP_DIR_FIRMEPATH:"dati_gls/temp/",
DIR_NONFIRMEPATH:"dati_gls/nonfirme/",
DIR_TRXFIRMEDIGITALIPATH:"dati_gls/trxfirmedigitali/",
DIR_FTPDOWNLOADPATH:"dati_gls/TempFtp/in/",
DIR_FTPDOWNLOAD_TMP:"dati_gls/TempFtp/in/tmp/",
DIR_FTPUPLOADPATH:"dati_gls/TempFtp/out/",
DIR_FTPUPLOAD_TMP:"dati_gls/TempFtp/out/tmp/",

DIR_STORAGECARD:"",
DIR_STORAGECARD_TMP:"tmpsc/",
DIR_STORAGECARD_APPS:"apps/",
DIR_STORAGECARD_APPS_TMP:"tmpapps/",
DIR_STORAGECARD_2577:"2577/",
DIR_STORAGECARD_GLSSETUP:"glssetup/",
DIR_STORAGECARD_TOOLS:"tools/",
DIR_STORAGECARD_WLAN:"wlan/",

DIR_STORAGECARD_APPS_WLAN:"apps/wlan/",
DIR_STORAGECARD2:"Storage Card2/",
DIR_STORAGECARD2_TOOLS:"Storage Card2/tools/",

OLD_FILE_FIRME:"Application/GLSApps/firme.txt",
FILE_FIRME:"dati_gls/GLSApps/firme.txt",
FILE_BLOCKEDPARCEL:"dati_gls/GLSApps/blockedparcel.txt",
FILE_GOODPARCEL:"dati_gls/GLSApps/goodparcel.txt",
FILE_FOTOSCOND1:"dati_gls/temp/fotoscond1.jpg",
FILE_FOTOSCOND2:"dati_gls/temp/fotoscond2.jpg",
FILE_FOTO_MANCATA_REG:"dati_gls/temp/foto00.jpg",
FILE_FOTO_DISGUIDO_1:"dati_gls/temp/foto10.jpg",
FILE_FOTO_DISGUIDO_2:"dati_gls/temp/foto20.jpg",
FILE_CONSEGNE:"dati_gls/GLSApps/consegne.txt",

OLD_FILE_PAIRINFO:"Application/GLSApps/pairinfo.txt",
FILE_PAIRINFO:"dati_gls/GLSApps/pairinfo.txt",

FILE_LOGFILE:"dati_gls/GLSApps/log.txt",
FILE_TMPLOGFILE:"dati_gls/GLSApps/log.tmp",
FILE_BADLOGFILE:"dati_gls/GLSApps/logfile_bad.txt",
FILE_DEBUGFILE:"dati_gls/GLSApps/debuglog.txt",
FILE_EDFFTPLOGFILE:"dati_gls/GLSApps/edtftplog.txt",
FILE_TMPDEBUGFILE:"dati_gls/GLSApps/debuglog.tmp",
SEPARATORE_PERCONTO_NOTE:"@@",

FILE_LOGFILE_NAME:"log.txt",
FILE_TMPLOGFILE_NAME:"log.tmp",
FILEGPS:"gps.txt",
FILEGPSRITIRI:"gpsritiri.txt",

FILE_SHOPTODESTFILE:"dati_gls/GLSApps/shoptodest.txt",

STATUSBARHEIGHT:210,
IMAXRECORDSDEFAULT:20,
MINUTO:6e4,
DUE_MINUTI:120000,
TREDICI_MINUTI:780000,
DIECI_MINUTI:600000,
VENTI_MINUTI:1200000,
CINQUE_MINUTI:300000,



TABELLAIMPORT:"dati.in",
TABELLADATI:"dati.txt",
TABELLADATITEMP:"datitemp.txt",
TABELLADATIGP:"datigp.txt",
TABELLAAUTISTI:"tabaut.txt",
TABELLALINEE:"tablin.txt",
TABELLACAUSALI:"tabcaus.txt",
TABELLARITIRI:"ritiri.txt",
TABELLACONSEGNE:"consegne.txt",
TABELLAIDCOLLO:"idcollo.txt",
TABELLACAUSRIT:"tabritiri.txt",
TABELLACAUSRIT_DAT:"tabritiri.dat",
TABELLAFIRME:"firme.txt",
TABELLACOLLILETTI:"colliletti.txt",
TABELLADESCNONCONF:"scond.txt",
TABELLADESCNONCONF_DAT:"scond.dat",
TABELLATIPODANNI:"tipodanni.txt",
TABELLASCONDLETTI:"scondletti.txt",
SIGLASEDE:"siglasede.txt",
SIGLAPUNTO:"siglapunto.txt",
TABELLASCONDLETTIDELGIORNO:"scondlettidelgiorno.txt",
TMPTABELLASCONDLETTIDELGIORNO:"scondlettidelgiorno.tmp",
TABELLAGABBIE:"gabbielette.txt",
TABELLAGABBIELETTEDELGIORNO:"gabbielettedelgiorno.txt",
TMPTABELLAGABBIELETTEDELGIORNO:"gabbielettedelgiorno.tmp",
TABELLAINFOULTIMALINEA:"infoultimalinea.txt",
TABELLADESTINAZIONI_CSM_DAT:"tabdest.dat",
TABELLADESTINAZIONI_CSM_TXT:"tabdest.txt",


CERT_WS_new:"keyWs_new.cer",
CERT_WS_old:"keyWs_old.cer",
KEY_WS_OLD_EXPIRATION:"keyWsOldExpiration",




INIFILENAME:"Setup.ini",
INIFILEMODOWIFI:"ModoWifi",
INIFILEMODOLETTURA:"Modolettura",
INIFILEBANDAWIFI:"BandaWifi",
INIFILEPROGRESSIVO:"progressivo",
INIFILEDATAINVIOREPOSITORY_AUT:"datainviorepository_aut",
INIFILEDATAINVIOREPOSITORY_MAG:"datainviorepository_mag",
INIFILEDATAINVIOREPOSITORY_CSM:"datainviorepository_csm",
INIFILEDATAINVIOREPOSITORY_VIA:"datainviorepository_via",
INIFILEDATAREQUPDATE:"datarequpdate",
INIFILEDATACHKUPDATE:"datachkupdate",
INIFILENUMRICHIESTEUPD:"numrichiesteupd",
INIFILEMACADDRESS:"macaddress",
INIFILECONTROLLOLINEACSM:"ControlloLineaCSM",
INIFILEATTIVALINEEDIRETTEXGABBIE:"AttivaLineeDirettexGabbie",
INIFILETERMINALE:"nterminale",
INIFILESEDE:"ssede",
INIFILEAUTISTA:"nautista",
INIFILEPROGRAMMA:"programma",
INIFILEINDICEAPN:"indiceapn",
INIFILEOPERATORE:"operatore",
INIFILEPASSWORD:"password",

INIFILEPASSWORD_PARAMETRI:"password_parametri",
INIFILEPASSWORD_CAMBIOPROGRAMMA:"password_cambioprogramma",
INIFILEPASSWORD_SERVIZIO:"password_servizio",

INIFILELETTURE:"letture",
INIFILEFLAGEMERGENZA:"FlagEmergenza",
INIFILEFLAGEMERGENZASOCKETPORT:"FlagEmergenzaSocketPort",
INIFILEFLAGACCESSOCONSIM:"FlagAccessoConSim",
INIFILESERVEREMERGENZA:"ServerEmergenza",
INIFILESOCKETPORTEMERGENZA:"SocketPortEmergenza",
INIFILESERVERFTP:"ServerFtp",
INIFILESERVERLMS:"ServerLms",
INIFILESHAREPROGRAMMA:"uncprogramma",
INIFILESHAREANAGRAFICAMAG:"uncanagraficaMag",
INIFILESHAREANAGRAFICAAUT:"uncanagraficaAut",
INIFILEMAXRECORDS:"MaxRecords",
INIFILEFLAGASSAUT:"FlagAssAut",
INIFILEFLAGRINGSCANNER:"FlagRingScanner",
INIFILESHAREANAGRAFICARIT:"uncanagraficaRit",
INIFILESHAREANAGRAFICANONCONF:"uncanagraficaNonConf",
INIFILETIPOTRX:"tipoTrx",
INIFILEALTRIAUTISTI:"AltriAutisti",
INIFILESSID:"ssid",

INIFILE_RIAVVIO_RICEZ_CONS:"DataRiavvioRicCons",
INIFILE_DATA_CHK_LINEADIRETTA:"DataChkLineaDiretta",


INIFILETIPORICRIT:"tipoRicRit",
INIFILERICDALLEORE:"RicDalleOre",
INIFILERICDALMIN:"RicDalMin",
INIFILERICALLEORE:"RicAlleOre",
INIFILERICALMIN:"RicAlMin",
INIFILERICFREQ:"RicFreq",


INIFILE1CRITERIO:"Criterio1",
INIFILE1CRITERIO_CRESC:"CriterioCrecente1",

INIFILE2CRITERIO:"Criterio2",
INIFILE2CRITERIO_CRESC:"CriterioCrecente2",

INIFILE3CRITERIO:"Criterio3",
INIFILE3CRITERIO_CRESC:"CriterioCrecente3",

PORT_SOCKET:8888,


BYPASSFILETRX:"ByPassInstall",
LMS_SERVER:"https://etras.gls-italy.com",
FTP_SERVER:"ftp.gls-italy.com",
FTP_SERVER_TESTSYSTEM:"testftp.gls-italy.com",
FTP_UTENTE:"em",
FTP_PASSWORD:"eyemob",

FTP_UTENTE_NO_EYE:"palmariftp",
FTP_PASSWORD_NO_EYE:"ftppalmari",
FTP_UTENTE_ARRIVO_LINEA:"arrlinea",
FTP_PASSWORD_ARRIVO_LINEA:"lineaarr",
FTP_UTENTE_FOTOSCOND:"sconduser",
FTP_PASSWORD_FOTOSCOND:"6rig345v",


FTP_UTENTE_FOTOECCEDENZE_PROD:"eccuser",
FTP_PASSWORD_FOTOECCEDENZE_PROD:"rt8Hpqw2",
FTP_UTENTE_FOTOECCEDENZE_TEST:"eccuserts",
FTP_PASSWORD_FOTOECCEDENZE_TEST:"67hwiP94",


LENGTH_BARCODE_2D:224,


MESSAGGIO_ERRORE_DATA_ORA_HONEYWELL:"Assicurarsi di essere nel campo Wi-Fi della sede e riavviare il palmare. Se l\u2019aggiornamento della data-ora non avviene in automatico, impostarla manualmente nella sezione parametri e segnalare l\u2019anomalia a Support GLS.",
MESSAGGIO_ERRORE_DATA_ORA_BOX:"Assicurarsi di essere nel campo Wi-Fi della sede e riavviare il palmare. Se l\u2019aggiornamento della data-ora non avviene in automatico, segnalare l\u2019anomalia a Support GLS.",
MESSAGGIO_ERRORE_DATA_ORA_EASY:"Uscire da SmartDriver, accedere alle impostazioni di Android per aggiornare data e ora."};




module.exports.GlsGlobal=GlsGlobal;