var


MemoryMultiBarcode=[],
MemoryMultiSped=[],
MemoryMultiSpedBarcodeFirma=[],
debugInfoEnabled=!0,

objGestioneConsegne=require("/gls_moduli/GestioneConsegne").createGestioneConsegne(),
objGestioneIdentPin=require("/gls_moduli/GestioneIdentPIN").createGestioneIdentPIN(),

glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,


GestioneMultiBarcode=function(){

};

GestioneMultiBarcode.prototype.Remove=function(barcode){

var position=MemoryMultiSpedBarcodeFirma.indexOf(barcode);

-1!==position&&
MemoryMultiSpedBarcodeFirma.splice(position,1);


},

GestioneMultiBarcode.prototype.GetMemoryMultiBarcode=function(){
return MemoryMultiBarcode;
},

GestioneMultiBarcode.prototype.SetMemoryMultiBarcode=function(array_value){
MemoryMultiBarcode=array_value;
},

GestioneMultiBarcode.prototype.GetMemoryMultiSped=function(){
return MemoryMultiSped;
},

GestioneMultiBarcode.prototype.GetMemoryMultiSpedBarcodeFirma=function(){
return MemoryMultiSpedBarcodeFirma;
},

GestioneMultiBarcode.prototype.AddBarcodeInRam=function(sCodice){


-1===MemoryMultiBarcode.indexOf(sCodice)&&
MemoryMultiBarcode.push(sCodice);
;


-1===MemoryMultiSped.indexOf(sCodice.substring(0,11))&&
MemoryMultiSped.push(sCodice.substring(0,11));
;


-1===MemoryMultiSpedBarcodeFirma.indexOf(sCodice.substring(0,11))&&
MemoryMultiSpedBarcodeFirma.push(sCodice.substring(0,11));
;

},

GestioneMultiBarcode.prototype.RemoveBarcodeBySpedInRam=function(sped){


for(var counter=MemoryMultiBarcode.length-1;0<=counter;counter--)
MemoryMultiBarcode[counter].substring(0,11).trim().toUpperCase()===sped.substring(0,11).trim().toUpperCase()&&
MemoryMultiBarcode.splice(counter,1);




MemoryMultiSped.splice(MemoryMultiSped.indexOf(sped.substring(0,11).trim().toUpperCase()),1),


MemoryMultiSpedBarcodeFirma.splice(MemoryMultiSpedBarcodeFirma.indexOf(sped.substring(0,11).trim().toUpperCase()),1);
},

GestioneMultiBarcode.prototype.BypassAllFirmaDigitale=function(){

BypassAllFirmaDigitale=!0;


for(var i=0;i<MemoryMultiSped.length;i++)
if(!1==objGestioneConsegne.IsServizioTimbroxSped(MemoryMultiSped[i])&&!1==objGestioneConsegne.IsServizioContentCheckxSped(MemoryMultiSped[i])){
BypassAllFirmaDigitale=!1;
break;
}
;

return BypassAllFirmaDigitale;
},

GestioneMultiBarcode.prototype.SetPrevistoTimbroElettronico=function(){

PrevistoTimbroElettronico=!1;


for(var i=0;i<MemoryMultiSped.length;i++)
if(!0==objGestioneConsegne.IsServizioTimbroxSped(MemoryMultiSped[i])){
PrevistoTimbroElettronico=!0;
break;
}
;

return PrevistoTimbroElettronico;
},

GestioneMultiBarcode.prototype.RemoveAllBarcodeInRam=function(){

MemoryMultiBarcode=[],
MemoryMultiSped=[],
MemoryMultiSpedBarcodeFirma=[],
objGestioneIdentPin.RemoveStateIdentPINInRam();
},

GestioneMultiBarcode.prototype.GetNSpedBarcodeFirmaInRam=function(){
return MemoryMultiSpedBarcodeFirma.length;
},

GestioneMultiBarcode.prototype.GetNSpedInRam=function(){
return MemoryMultiSped.length;
},

GestioneMultiBarcode.prototype.GetNBarcodeInRam=function(){
return MemoryMultiBarcode.length;
},

GestioneMultiBarcode.prototype.GetAssignedColliInRam=function(){var
Sped="",
AssignedColliInRam=0;

MemoryMultiBarcode.sort();

try{
for(var i=0;i<MemoryMultiBarcode.length;i++)
-1==objGestioneConsegne.GetIdxConsegna(MemoryMultiBarcode[i].substring(0,11))?
AssignedColliInRam+=1:

MemoryMultiBarcode[i].substring(0,11)!==Sped&&(
Sped=MemoryMultiBarcode[i].substring(0,11),
AssignedColliInRam+=objGestioneConsegne.GetAssignedCollixSped(Sped));



}catch(e){
}
return AssignedColliInRam;
},

GestioneMultiBarcode.prototype.GetIncassoInRam=function(){var

Sped="",
IncassoInRam=0;

try{
for(var i=0;i<MemoryMultiSped.length;i++)
IncassoInRam+=objGestioneConsegne.GetAssignedIncassoxSped(MemoryMultiSped[i]);

}catch(e){
}

return IncassoInRam;
},

GestioneMultiBarcode.prototype.GetModalitaIncassoInRam=function(){var

ModalitaIncassoInRam="empty",
IncassoInRam=0;

try{
for(var i=0;i<MemoryMultiSped.length;i++)

if("empty"==ModalitaIncassoInRam)
ModalitaIncassoInRam=objGestioneConsegne.GetAssignedModalitaIncassoxSped(MemoryMultiSped[i]);else

if(ModalitaIncassoInRam!=objGestioneConsegne.GetAssignedModalitaIncassoxSped(MemoryMultiSped[i])){
ModalitaIncassoInRam="DIVERSE Vedi Border\xF2";
break;
}


}catch(e){
}

return ModalitaIncassoInRam;
},

GestioneMultiBarcode.prototype.GetSpedinRamByIdx=function(idx){
return MemoryMultiSped[idx];
},


GestioneMultiBarcode.prototype.UpdateColliLettiGiorno=function(){var

item="",
fColliLetti=require("/gls_moduli/libTextDataBase").createlibTextDataBase();
fColliLetti.DbTextOpenOrCreate(glsGlobal.DATAPATH+glsGlobal.TABELLACOLLILETTI);

for(var i=0;i<MemoryMultiBarcode.length;i++)

item=MemoryMultiBarcode[i],


0==fColliLetti.DbTextFind(item,1)&&

fColliLetti.DbTextAppend(item);



fColliLetti.DbTextClose();





},

GestioneMultiBarcode.prototype.GetNBarcodeInRamxSpedRodTipo1=function(){

var NBarcodeInRamxSpedRodTipo1=0;

try{
MemoryMultiBarcode.sort();

for(var i=0;i<MemoryMultiBarcode.length;i++)
!0==objGestioneConsegne.IsERodTipo1xSped(MemoryMultiSped[i].substring(0,11))&&(
NBarcodeInRamxSpedRodTipo1+=1);


}catch(e){
}

return NBarcodeInRamxSpedRodTipo1;
},

GestioneMultiBarcode.prototype.GetNSpedERodTipo1InRam=function(){

var NSpedERodTipo1InRam=0;

try{

for(var i=0;i<MemoryMultiSped.length;i++)
!0==objGestioneConsegne.IsERodTipo1xSped(MemoryMultiSped[i])&&(
NSpedERodTipo1InRam+=1);


}catch(e){
}

return NSpedERodTipo1InRam;
},

GestioneMultiBarcode.prototype.GetIncassoInRamxSpedERodTipo1=function(){

var IncassoInRamxSpedERodTipo1=0;

try{

for(var i=0;i<MemoryMultiSped.length;i++)
!0==objGestioneConsegne.IsERodTipo1xSped(MemoryMultiSped[i])&&(
IncassoInRamxSpedERodTipo1+=objGestioneConsegne.GetAssignedIncassoxSped(MemoryMultiSped[i]));


}catch(e){
}

return IncassoInRamxSpedERodTipo1;
},

GestioneMultiBarcode.prototype.GetNSpedCompleteInRam=function(){var

NSpedCompleteInRam=0,
collinonconformi=0;

try{

for(var i=0;i<MemoryMultiSped.length;i++)
collinonconformi=objGestioneConsegne.GetColliNonConformixSped(MemoryMultiSped[i]),

0==collinonconformi&&(
NSpedCompleteInRam+=1);


}catch(e){
}

return NSpedCompleteInRam;
},

GestioneMultiBarcode.prototype.GetAssignedColliOfSpedCompleteInRam=function(){var

Sped="",
AssignedColliOfSpedCompleteInRam=0;

MemoryMultiBarcode.sort();

try{
for(var i=0;i<MemoryMultiBarcode.length;i++)
-1==objGestioneConsegne.GetIdxConsegna(MemoryMultiBarcode[i].substring(0,11))?
AssignedColliOfSpedCompleteInRam+=1:

MemoryMultiBarcode[i].substring(0,11)!==Sped&&(
Sped=MemoryMultiBarcode[i].substring(0,11),


0==objGestioneConsegne.GetColliNonConformixSped(Sped)&&(
AssignedColliOfSpedCompleteInRam+=objGestioneConsegne.GetAssignedCollixSped(Sped)));




}catch(e){
}

return AssignedColliOfSpedCompleteInRam;
},

GestioneMultiBarcode.prototype.GetIncassoOfSpedCompleteInRam=function(){

var IncassoOfSpedCompleteInRam=0;

try{

for(var i=0;i<MemoryMultiSped.length;i++)

0==objGestioneConsegne.GetColliNonConformixSped(MemoryMultiSped[i])&&(
IncassoOfSpedCompleteInRam+=objGestioneConsegne.GetAssignedIncassoxSped(MemoryMultiSped[i]));


}catch(e){
}

return IncassoOfSpedCompleteInRam;
},

exports.createGestioneMultiBarcode=function(){
return new GestioneMultiBarcode;
};