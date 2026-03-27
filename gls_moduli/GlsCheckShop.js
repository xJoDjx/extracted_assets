var settingsManager=require("libraries/settingsManager/settingsManager").createSettingsManager(),
glsGlobal=require("/gls_globals/GlsGlobal").GlsGlobal,
network=require("/gls_moduli/network").createNetworkManager(),
moment=require("libraries/moment/moment"),

objGlsUtil=require("/gls_moduli/GlsUtil").createGlsUtil(),

GlsGeneral=require("/gls_moduli/GlsGeneral").createGlsGeneral(),


baseUrl_SVIL="https://shop-api2-svil.gls-italy.com",


baseUrl_TEST="https://shop-api2-test.gls-italy.com",


baseUrl_PROD="https://shop-api2.gls-italy.com",

baseUrl="",

clientID_SVIL="hPB7Hx8Cppx04DcVnz0hAHeqt7AmLt",
clientSECRET_SVIL="6ka58VA6kxyFOSc",

clientID_TEST="NCh5S6nCuAzgwXeC09ZKgWWj0x48mj",
clientSECRET_TEST="ik7JGd3unKI2A47",

clientID_PROD="0e7s0sQhNORWZ8VXZg1MYtnZD205Eu",
clientSECRET_PROD="BWC0MTnBYIwlor6",

clientID="",
clientSECRET="",

token="",
token_timestamp="",

token_refresh_minutes=120,

m_timeout=1e4,

debug=!0;

function missing(obj){
return obj===void 0||null===obj;
};

function checkTokenValidity(){
var result=!1;





return""!==token&&(result=!0),result;
}


function checkTokenValidity_ORG(){
var result=!1;





return""!==token&&(result=!0),result;


if(""==token)
result=!1;else
{var



now=moment().clone(),

_year=now.year(),
_month=now.month()+1,
_day=now.date(),
_hour=now.hour(),
_minute=now.minute();

10>_month&&(
_month="0"+_month),


10>_day&&(
_day="0"+_day),


10>_hour&&(
_hour="0"+_hour),


10>_minute&&(
_minute="0"+_minute);var


nowString=_year+"-"+_month+"-"+_day+" "+_hour+":"+_minute,

lastStr=token_timestamp.add("m",token_refresh_minutes).format("YYYY-MM-DD HH:mm");

debug&&Ti.API.info("@@@@@ nowString "+nowString),
debug&&Ti.API.info("@@@@@ lastStr "+lastStr);

var condition=moment(lastStr).isBefore(nowString);

debug&&Ti.API.info("@@@@@ condition "+condition),


result=!condition;




}

return result;

};

function checkLimitiCall(token,urlToCall,sendData,onSuccessCallback,onErrorCallback){

GlsGeneral.WriteLog("@@@@@@@ checkLimitiCall URLTOCALL IS "+urlToCall),
GlsGeneral.WriteLog("@@@@@@@ checkLimitiCall SENDDATA IS "+JSON.stringify(sendData));


var bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,

bnXhr.onload=function(){

debug&&Ti.API.info("@@@@@@@ checkLimiti HERE @@@@@@@");

var res=null;

try{

debug&&Ti.API.info("@@@@@@@ checkLimiti STATUS IS "+this.status),

debug&&Ti.API.info("@@@@@@@ checkLimiti RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

checkLimitiResponse={
code:result.code,
showMessage:!1,
isBlockingMessage:!1,
error:result.error,
description:result.description};


"231"==checkLimitiResponse.code&&(
checkLimitiResponse.showMessage=!0,
checkLimitiResponse.isBlockingMessage=!0,
checkLimitiResponse.description="ATTENZIONE|LA SPEDIZIONE NON PUO' ESSERE PORTATA A UNO SHOP"),


"232"==checkLimitiResponse.code&&(
checkLimitiResponse.showMessage=!0,
checkLimitiResponse.isBlockingMessage=!1,
checkLimitiResponse.description="ATTENZIONE|LA SPEDIZIONE NON RISPETTA I PARAMETRI PER ESSERE PORTATA A UNO SHOP"),



onSuccessCallback&&
onSuccessCallback(checkLimitiResponse);



}catch(excp){

debug&&Ti.API.info("************ "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){





if(debug&&Ti.API.info("*****  error unknown in bnXhr "),debug&&Ti.API.info("*****  error unknown in bnXhr "+JSON.stringify(message)),400==this.status||404==this.status){
var checkLimitiResponse={
code:this.status,
showMessage:!1,
isBlockingMessage:!1,
error:this.statusText,
description:this.statusText};


Ti.API.info("@@@@@@@ RESPONSE FROM ONERROR IS "+JSON.stringify(checkLimitiResponse)),

onSuccessCallback&&
onSuccessCallback(checkLimitiResponse);


}else

Ti.API.info("@@@@@@@ RESPONSE FROM ONERROR STATUS IS "+this.status),

onErrorCallback&&
onErrorCallback("error unknown in bnXhr "+JSON.stringify(message));






},

bnXhr.open("POST",urlToCall),

bnXhr.setRequestHeader("access_token",token),

bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send(JSON.stringify(sendData));
};

function annullaAffidapaccoCall(token,urlToCall,onSuccessCallback,onErrorCallback){


GlsGeneral.WriteLog("@@@@@@@ annullaAffidapaccoCall URLTOCALL IS "+urlToCall);

var bnXhr=null;
bnXhr=Ti.Network.createHTTPClient(),
bnXhr.timeout=1e4,
bnXhr.enableKeepAlive=!0,

bnXhr.onload=function(){

GlsGeneral.WriteLog("@@@@@@@ annullaAffidapaccoCall ONLOAD @@@@@@@");

var res=null;

try{

GlsGeneral.WriteLog("@@@@@@@ annullaAffidapaccoCall STATUS IS "+this.status),

GlsGeneral.WriteLog("@@@@@@@ annullaAffidapaccoCall RESPONSE IS "+this.responseText);var

result=JSON.parse(this.responseText),

annullaAffidapaccoResponse={
code:result.code,
error:result.error,
description:result.description};


onSuccessCallback&&
onSuccessCallback(annullaAffidapaccoResponse);



}catch(excp){

GlsGeneral.WriteLog("************ annullaAffidapaccoCall EXCEPTION IS "+excp),

onErrorCallback&&
onErrorCallback("EXCEPTION in bnXhr"+excp);

}

},

bnXhr.onerror=function(message){





if(GlsGeneral.WriteLog("***** annullaAffidapaccoCall - error unknown in bnXhr "),400==this.status||404==this.status){
var annullaAffidapaccoResponse={
code:this.status,
error:this.statusText,
description:this.statusText};


GlsGeneral.WriteLog("@@@@@@@ RESPONSE FROM ONERROR IS "+JSON.stringify(annullaAffidapaccoResponse)),

onSuccessCallback&&
onSuccessCallback(annullaAffidapaccoResponse);


}else

onErrorCallback&&
onErrorCallback("error unknown in bnXhr ");




},

bnXhr.open("DELETE",urlToCall),

bnXhr.setRequestHeader("access_token",token),
bnXhr.setRequestHeader("Content-Type","application/json; charset=utf-8"),

bnXhr.send();

};

function getTokenCall(onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/v1/internal/token/",

sendData={
grant_type:"credential",
client_id:clientID,
client_secret:clientSECRET},


formBody=[];
for(var property in sendData){var
encodedKey=encodeURIComponent(property),
encodedValue=encodeURIComponent(sendData[property]);
formBody.push(encodedKey+"="+encodedValue);
}
formBody=formBody.join("&"),

GlsGeneral.WriteLog("@@@@@@@ TOKEN URLTOCALL IS "+urlToCall);






var anXhr=null;
anXhr=Ti.Network.createHTTPClient(),

anXhr.timeout=m_timeout,
anXhr.enableKeepAlive=!0,

anXhr.onload=function(){

var result=null;

try{

result=JSON.parse(this.responseText),

GlsGeneral.WriteLog("@@@@@@@ TOKEN STATUS IS "+this.status),


200==this.status?(

token=result.access_token,
token_timestamp=moment().clone(),

onSuccessCallback&&
onSuccessCallback("TOKEN_OK")):




onErrorCallback&&
onErrorCallback("HTTP STATUS "+this.status);




}catch(exception){
GlsGeneral.WriteLog("************ getToken EXCEPTION "+exception),

onErrorCallback&&
onErrorCallback("EXCEPTION "+exception);

}

},

anXhr.onerror=function(message){
debug&&Ti.API.info("************ ONERROR "+JSON.stringify(message)),
onErrorCallback&&
onErrorCallback("auth_onerror");

},

anXhr.open("POST",urlToCall),
anXhr.setRequestHeader("Content-Type","application/x-www-form-urlencoded;charset=UTF-8"),
anXhr.send(formBody);


}


var GlsCheckShop=function(){

var sSede=settingsManager.getValue("sSede").toUpperCase();

"Y"==objGlsUtil.Left(sSede,1)?(
baseUrl=baseUrl_TEST,

clientID=clientID_TEST,
clientSECRET=clientSECRET_TEST):(












baseUrl=baseUrl_PROD,

clientID=clientID_PROD,
clientSECRET=clientSECRET_PROD);


};

GlsCheckShop.prototype.getToken=function(onSuccessCallback,onErrorCallback){

getTokenCall(onSuccessCallback,onErrorCallback);

},

GlsCheckShop.prototype.checkConnectivity=function(onSuccessCallback,onErrorCallback){var

shipmentID="YD600000085",
barcode="YD600000085010YD",
n_of_packages=1,
weight=0,
length=0,
depth=0,
height=0,
p_v=0,
ca=!1,
plus=!1,
sprinterArray=[],
insuranceArray=[];

GlsGeneral.WriteLog("@@@@@@@ CheckConnettivity calling checkLimiti"),

this.checkLimiti("YD600000085",barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
onSuccessCallback,onErrorCallback);

},

GlsCheckShop.prototype.checkLimiti=function(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
onSuccessCallback,onErrorCallback){var

urlToCall=baseUrl+"/v1/internal/check/limit/"+shipmentID,

sendData={
barcode:barcode,
nOfPackages:n_of_packages,
weight:weight,
measures:{length:length,depth:depth,height:height},
pv:p_v,
ca:ca,
plus:plus,
sprinterList:sprinterArray,
insuranceList:insuranceArray};



!0==checkTokenValidity()?(
GlsGeneral.WriteLog("@@@@@@ TOKEN VALIDITY TRUE"),
checkLimitiCall(token,urlToCall,sendData,onSuccessCallback,function(msg){

token="",
GlsGeneral.WriteLog("@@@@@@@ INTO checkLimitiCall ASKING FOR NEW TOKEN "),
getTokenCall(function(result){


GlsGeneral.WriteLog("@@@@@@@ INTO checkLimitiCall  TOKEN TIMESTAMP  IS "+token_timestamp),

checkLimitiCall(token,urlToCall,sendData,onSuccessCallback,onErrorCallback);
},function(){
GlsGeneral.WriteLog("@@@@@@@ ERROR in getToken INTO checkLimitiCall "),

onErrorCallback&&
onErrorCallback("ERROR in getToken INTO checkLimitiCall");

});

})):(

GlsGeneral.WriteLog("@@@@@@ TOKEN VALIDITY FALSE"),
getTokenCall(function(result){


GlsGeneral.WriteLog("@@@@@@@ BEFORE checkLimitiCall NEW TOKEN TIMESTAMP  IS "+token_timestamp),

checkLimitiCall(token,urlToCall,sendData,onSuccessCallback,onErrorCallback);
},function(){
GlsGeneral.WriteLog("@@@@@@@ ERROR in getToken before checkLimitiCall "),

onErrorCallback&&
onErrorCallback("ERROR in getToken before checkLimitiCall");

}));


},

GlsCheckShop.prototype.checkLimitiExt=function(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
onSuccessCallback,onErrorCallback){var

urlToCall="https://shop-api-svil.gls-italy.com/v1/check/limit",

measures=[];
measures.push({length:length,depth:depth,height:height});var

cartItem={
nOfPackages:n_of_packages,
weight:weight,
measures:measures,
pv:p_v},


cartItemList=[];
cartItemList.push(cartItem);

var sendData={
cartItemList:cartItemList,
ca:ca,
plus:plus,
sprinterList:sprinterArray,
insuranceList:insuranceArray};


checkLimitiCall(token,"https://shop-api-svil.gls-italy.com/v1/check/limit",sendData,onSuccessCallback,onErrorCallback);
},


GlsCheckShop.prototype.addInfoAnnullaAffidaPacco=function(partner_id,parcelshopid,shipmentid){

GlsGeneral.WriteLog("Aped shop consegnata a destinatario - partner_id "+partner_id+" - parcelshopid "+parcelshopid+" - shipmentid "+shipmentid);var

shoptodestfile=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_SHOPTODESTFILE),

json=[];
if(shoptodestfile.exists()){
var sh=shoptodestfile.read().text;
json=JSON.parse(sh);
}

json.push({
pt_id:partner_id,
ps_id:parcelshopid,
ship:shipmentid}),


shoptodestfile.write(JSON.stringify(json),!1),

shoptodestfile=null;
},

GlsCheckShop.prototype.clearInfoAnnullaAffidaPacco=function(){var
shoptodestfile=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_SHOPTODESTFILE),

json=[];



return shoptodestfile.write(JSON.stringify(json),!1),shoptodestfile=null,json;
},

GlsCheckShop.prototype.removeFirstInfoAnnullaAffidaPacco=function(){var
shoptodestfile=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_SHOPTODESTFILE),

json=[];
if(shoptodestfile.exists()){
var sh=shoptodestfile.read().text;
json=JSON.parse(sh);
}













return GlsGeneral.WriteLog("removeFirstInfoAnnullaAffidaPacco BEFORE SHIFT - length: "+json.length),0<json.length&&json.shift(),GlsGeneral.WriteLog("removeFirstInfoAnnullaAffidaPacco AFTER SHIFT - length: "+json.length),shoptodestfile.write(JSON.stringify(json),!1),shoptodestfile=null,json;
},

GlsCheckShop.prototype.getInfoAnnullaAffidaPacco=function(){var
shoptodestfile=Ti.Filesystem.getFile(require("/gls_moduli/GlsAndroidAppData").getAndroidAppData()+Ti.Filesystem.separator,glsGlobal.FILE_SHOPTODESTFILE),

json=[];

if(shoptodestfile.exists()){
var sh=shoptodestfile.read().text;
json=JSON.parse(sh);
}



return shoptodestfile=null,json;
},

GlsCheckShop.prototype.AnnullaAffidaPacco=function(partner_id,parcelshopid,shipmentid,onSuccessCallback,onErrorCallback){

var urlToCall=baseUrl+"/v1/internal/shop/cancel-request-delivery-to-shop/"+partner_id+"/"+parcelshopid+"/"+shipmentid;

GlsGeneral.WriteLog("AnnullaAffidaPacco - Sped shop da annullare - partner_id "+partner_id+" - parcelshopid "+parcelshopid+" - shipmentid "+shipmentid),


!0==checkTokenValidity()?
annullaAffidapaccoCall(token,urlToCall,onSuccessCallback,function(msg){

token="",
GlsGeneral.WriteLog("@@@@@@@ INTO annullaAffidapaccoCall ASKING FOR NEW TOKEN "),
getTokenCall(function(result){


GlsGeneral.WriteLog("@@@@@@@ AFTER annullaAffidapaccoCall  TOKEN TIMESTAMP  IS "+token_timestamp),

annullaAffidapaccoCall(token,urlToCall,onSuccessCallback,onErrorCallback);
},function(){
GlsGeneral.WriteLog("@@@@@@@ ERROR in getToken AFTER annullaAffidapaccoCall "),

onErrorCallback&&
onErrorCallback("ERROR in getToken AFTER annullaAffidapaccoCall");

});

}):

getTokenCall(function(result){


GlsGeneral.WriteLog("@@@@@@@ BEFORE annullaAffidapaccoCall  TOKEN TIMESTAMP  IS "+token_timestamp),

annullaAffidapaccoCall(token,urlToCall,onSuccessCallback,onErrorCallback);
},function(){
GlsGeneral.WriteLog("@@@@@@@ ERROR in getToken before annullaAffidapaccoCall "),

onErrorCallback&&
onErrorCallback("ERROR in getToken before annullaAffidapaccoCall");

});

},

GlsCheckShop.prototype.sendAllAnnullaAffidaPacco=function(onFinishedCallback){var

items=this.getInfoAnnullaAffidaPacco(),

that=this;

GlsGeneral.WriteLog("Sped shop consegnata a destinatario da annullare - length: "+items.length),

0<items.length?(

GlsGeneral.WriteLog("Sped shop consegnata a destinatario da annullare - partner_id "+items[0].pt_id+" - parcelshopid "+items[0].ps_id+" - shipmentid "+items[0].ship),

this.AnnullaAffidaPacco(items[0].pt_id,items[0].ps_id,items[0].ship,function(response){

GlsGeneral.WriteLog("AnnullaAffidaPacco -  success - Sped shop da annullare - response "+JSON.stringify(response)),


that.removeFirstInfoAnnullaAffidaPacco(),


that.sendAllAnnullaAffidaPacco(onFinishedCallback);

},function(response){

GlsGeneral.WriteLog("AnnullaAffidaPacco -  error - Sped shop da annullare - response "+JSON.stringify(response)),


that.removeFirstInfoAnnullaAffidaPacco(),


that.sendAllAnnullaAffidaPacco(onFinishedCallback);

})):



onFinishedCallback&&
onFinishedCallback("OK");




},

GlsCheckShop.prototype.doAutomaticTest=function(onSuccessCallback,onErrorCallback){var

shipmentID="YD600000085",
barcode="YD600000085010YD",
n_of_packages=1,
weight=0,
length=0,
depth=0,
height=0,
p_v=0,
ca=!1,
plus=!1,
sprinterArray=[],
insuranceArray=[];




Ti.API.info("@@@ TEST CHECK LIMITI con dati corretti ");
var that=this;
this.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){


shipmentID="00600000085",
Ti.API.info("@@@ TEST CHECK LIMITI con shipmentID errato "+shipmentID),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

shipmentID="YD600000085",

n_of_packages=0,
Ti.API.info("@@@ TEST CHECK LIMITI con n_of_packages errato "+n_of_packages),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

n_of_packages=1,

weight=30.6,
Ti.API.info("@@@ TEST CHECK LIMITI con weight errato "+weight),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){


weight=30,
Ti.API.info("@@@ TEST CHECK LIMITI con weight errato "+weight),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

weight=0,

p_v=101.766,
Ti.API.info("@@@ TEST CHECK LIMITI con p_v errato "+p_v),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

p_v=0,

ca=!0,
Ti.API.info("@@@ TEST CHECK LIMITI con ca errato "+ca),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

ca=!1,

plus=!0,
Ti.API.info("@@@ TEST CHECK LIMITI con plus errato "+plus),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

plus=!1,

height=2e3,
Ti.API.info("@@@ TEST CHECK LIMITI con height errato "+height),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

height=0,

depth=1100.54,
Ti.API.info("@@@ TEST CHECK LIMITI con depth errato "+depth),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

depth=0,

length="1000.99",
Ti.API.info("@@@ TEST CHECK LIMITI con length errato "+length),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

length=0,

sprinterArray.push({sprinterCode:"3"}),
sprinterArray.push({sprinterCode:"2"}),
Ti.API.info("@@@ TEST CHECK LIMITI con sprinterArray errato "+JSON.stringify(sprinterArray)),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

sprinterArray=[],

insuranceArray.push({insuranceCode:"ALL IN"}),
insuranceArray.push({insuranceCode:"10/10"}),
Ti.API.info("@@@ TEST CHECK LIMITI con insuranceArray errato "+JSON.stringify(insuranceArray)),

that.checkLimiti(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){


insuranceArray=[],

Ti.API.info("@@@ TEST CHECK LIMITI - FINE - SUCCESSO"),

onSuccessCallback&&
onSuccessCallback("TEST CHECK LIMITI - FINE - SUCCESSO");


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con insuranceArray errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con sprinterArray errato");

});

},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con length errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con depth errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con height errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con plus errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con ca errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con p_v errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con weight errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con weight errato");

});

},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con weight errato");

});

},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con n_of_packages errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con shipmentID errato");

});


},

GlsCheckShop.prototype.doAutomaticTestExt=function(onSuccessCallback,onErrorCallback){var

shipmentID="YD600000085",
barcode="YD600000085010YD",
n_of_packages=1,
weight=0,
length=0,
depth=0,
height=0,
p_v=0,
ca=0,
plus=!1,
sprinterArray=[],
insuranceArray=[];




Ti.API.info("@@@ TEST CHECK LIMITI con dati corretti ");
var that=this;
this.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){


shipmentID="00600000085",
Ti.API.info("@@@ TEST CHECK LIMITI con shipmentID errato "+shipmentID),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

shipmentID="YD600000085",

n_of_packages=0,
Ti.API.info("@@@ TEST CHECK LIMITI con n_of_packages errato "+n_of_packages),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

n_of_packages=1,

weight=30.6,
Ti.API.info("@@@ TEST CHECK LIMITI con weight errato "+weight),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){


weight=30,
Ti.API.info("@@@ TEST CHECK LIMITI con weight errato "+weight),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

weight=0,

p_v=101.766,
Ti.API.info("@@@ TEST CHECK LIMITI con p_v errato "+p_v),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

p_v=0,

ca=5.3,
Ti.API.info("@@@ TEST CHECK LIMITI con ca errato "+ca),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

ca=0,

plus=!0,
Ti.API.info("@@@ TEST CHECK LIMITI con plus errato "+plus),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

plus=!1,

height=2e3,
Ti.API.info("@@@ TEST CHECK LIMITI con height errato "+height),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

height=0,

depth=1100.54,
Ti.API.info("@@@ TEST CHECK LIMITI con depth errato "+depth),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

depth=0,

length="1000.99",
Ti.API.info("@@@ TEST CHECK LIMITI con length errato "+length),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

length=0,

sprinterArray.push({sprinterCode:"3"}),
sprinterArray.push({sprinterCode:"2"}),
Ti.API.info("@@@ TEST CHECK LIMITI con sprinterArray errato "+JSON.stringify(sprinterArray)),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){

sprinterArray=[],

insuranceArray.push({insuranceCode:"ALL IN"}),
insuranceArray.push({insuranceCode:"10/10"}),
Ti.API.info("@@@ TEST CHECK LIMITI con insuranceArray errato "+JSON.stringify(insuranceArray)),

that.checkLimitiExt(shipmentID,barcode,n_of_packages,weight,length,depth,height,p_v,
ca,plus,sprinterArray,insuranceArray,
function(){


insuranceArray=[],

Ti.API.info("@@@ TEST CHECK LIMITI - FINE - SUCCESSO"),

onSuccessCallback&&
onSuccessCallback("TEST CHECK LIMITI - FINE - SUCCESSO");


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con insuranceArray errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con sprinterArray errato");

});

},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con length errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con depth errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con height errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con plus errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con ca errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con p_v errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con weight errato");

});


},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con weight errato");

});

},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con weight errato");

});

},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con n_of_packages errato");

});



},function(){

onErrorCallback&&
onErrorCallback("ERROR in doAutomaticTest - TEST CHECK LIMITI con shipmentID errato");

});


},




exports.createGlsCheckShop=function(){
return new GlsCheckShop;
};