




var Aes={};









Aes.cipher=function(input,w){




for(var _Mathfloor=Math.floor,Nb=4,Nr=w.length/Nb-1,state=[[],[],[],[]],i=0;i<4*Nb;i++)state[i%4][_Mathfloor(i/4)]=input[i];

state=Aes.addRoundKey(state,w,0,Nb);

for(var round=1;round<Nr;round++)
state=Aes.subBytes(state,Nb),
state=Aes.shiftRows(state,Nb),
state=Aes.mixColumns(state,Nb),
state=Aes.addRoundKey(state,w,round,Nb);


state=Aes.subBytes(state,Nb),
state=Aes.shiftRows(state,Nb),
state=Aes.addRoundKey(state,w,Nr,Nb);


for(var output=Array(4*Nb),i=0;i<4*Nb;i++)output[i]=state[i%4][_Mathfloor(i/4)];
return output;
},







Aes.keyExpansion=function(key){







for(var
r,Nb=4,Nk=key.length/4,Nr=Nk+6,w=Array(Nb*(Nr+1)),temp=[,,,,],i=0;i<Nk;i++)r=[key[4*i],key[4*i+1],key[4*i+2],key[4*i+3]],
w[i]=r;


for(var i=Nk;i<Nb*(Nr+1);i++){
w[i]=[,,,,];
for(var t=0;4>t;t++)temp[t]=w[i-1][t];
if(0==i%Nk){
temp=Aes.subWord(Aes.rotWord(temp));
for(var t=0;4>t;t++)temp[t]^=Aes.rCon[i/Nk][t];
}else 6<Nk&&4==i%Nk&&(
temp=Aes.subWord(temp));

for(var t=0;4>t;t++)w[i][t]=w[i-Nk][t]^temp[t];
}

return w;
},





Aes.subBytes=function(s,Nb){
for(var r=0;4>r;r++)
for(var c=0;c<Nb;c++)s[r][c]=Aes.sBox[s[r][c]];

return s;
},

Aes.shiftRows=function(s,Nb){

for(var t=[,,,,],r=1;4>r;r++){
for(var c=0;4>c;c++)t[c]=s[r][(c+r)%Nb];
for(var c=0;4>c;c++)s[r][c]=t[c];
}
return s;
},

Aes.mixColumns=function(s,Nb){
for(var c=0;4>c;c++){


for(var a=[,,,,],b=[,,,,],i=0;4>i;i++)
a[i]=s[i][c],
b[i]=128&s[i][c]?283^s[i][c]<<1:s[i][c]<<1;



s[0][c]=b[0]^a[1]^b[1]^a[2]^a[3],
s[1][c]=a[0]^b[1]^a[2]^b[2]^a[3],
s[2][c]=a[0]^a[1]^b[2]^a[3]^b[3],
s[3][c]=a[0]^b[0]^a[1]^a[2]^b[3];
}
return s;
},

Aes.addRoundKey=function(state,w,rnd,Nb){
for(var r=0;4>r;r++)
for(var c=0;c<Nb;c++)state[r][c]^=w[4*rnd+c][r];

return state;
},

Aes.subWord=function(w){
for(var i=0;4>i;i++)w[i]=Aes.sBox[w[i]];
return w;
},

Aes.rotWord=function(w){

for(var tmp=w[0],i=0;3>i;i++)w[i]=w[i+1];

return w[3]=tmp,w;
},


Aes.sBox=[99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,
202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,
183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,
4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,
9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,
83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,
208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,
81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,
205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,
96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,
224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,
231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,
186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,
112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,
225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,
140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],


Aes.rCon=[[0,0,0,0],
[1,0,0,0],
[2,0,0,0],
[4,0,0,0],
[8,0,0,0],
[16,0,0,0],
[32,0,0,0],
[64,0,0,0],
[128,0,0,0],
[27,0,0,0],
[54,0,0,0]],







Aes.Ctr={},











Aes.Ctr.encrypt=function(plaintext,password,nBits){var _Mathceil=




































Math.ceil,_StringfromCharCode=String.fromCharCode,_Mathfloor2=Math.floor,blockSize=16;if(128!=nBits&&192!=nBits&&256!=nBits)return"";plaintext=Utf8.encode(plaintext),password=Utf8.encode(password);for(var nBytes=nBits/8,pwBytes=Array(nBytes),i=0;i<nBytes;i++)pwBytes[i]=isNaN(password.charCodeAt(i))?0:password.charCodeAt(i);var key=Aes.cipher(pwBytes,Aes.keyExpansion(pwBytes));key=key.concat(key.slice(0,nBytes-16));for(var counterBlock=Array(16),nonce=new Date().getTime(),nonceMs=nonce%1e3,nonceSec=_Mathfloor2(nonce/1e3),nonceRnd=_Mathfloor2(65535*Math.random()),i=0;2>i;i++)counterBlock[i]=255&nonceMs>>>8*i;for(var i=0;2>i;i++)counterBlock[i+2]=255&nonceRnd>>>8*i;for(var i=0;4>i;i++)counterBlock[i+4]=255&nonceSec>>>8*i;for(var ctrTxt="",i=0;8>i;i++)ctrTxt+=_StringfromCharCode(counterBlock[i]);


for(var keySchedule=Aes.keyExpansion(key),blockCount=_Mathceil(plaintext.length/16),ciphertxt=Array(blockCount),b=0;b<blockCount;b++){


for(var c=0;4>c;c++)counterBlock[15-c]=255&b>>>8*c;
for(var c=0;4>c;c++)counterBlock[15-c-4]=b/4294967296>>>8*c;







for(var cipherCntr=Aes.cipher(counterBlock,keySchedule),blockLength=b<blockCount-1?16:(plaintext.length-1)%16+1,cipherChar=Array(blockLength),i=0;i<blockLength;i++)
cipherChar[i]=cipherCntr[i]^plaintext.charCodeAt(16*b+i),
cipherChar[i]=_StringfromCharCode(cipherChar[i]);

ciphertxt[b]=cipherChar.join("");
}


var ciphertext=ctrTxt+ciphertxt.join("");


return ciphertext=Base64.encode(ciphertext),ciphertext;
},









Aes.Ctr.decrypt=function(ciphertext,password,nBits){var _Mathceil2=
























Math.ceil,_StringfromCharCode2=


















String.fromCharCode,blockSize=16;if(128!=nBits&&192!=nBits&&256!=nBits)return"";ciphertext=Base64.decode(ciphertext),password=Utf8.encode(password);for(var nBytes=nBits/8,pwBytes=Array(nBytes),i=0;i<nBytes;i++)pwBytes[i]=isNaN(password.charCodeAt(i))?0:password.charCodeAt(i);var key=Aes.cipher(pwBytes,Aes.keyExpansion(pwBytes));key=key.concat(key.slice(0,nBytes-16));var counterBlock=Array(8);ctrTxt=ciphertext.slice(0,8);for(var i=0;8>i;i++)counterBlock[i]=ctrTxt.charCodeAt(i);for(var keySchedule=Aes.keyExpansion(key),nBlocks=_Mathceil2((ciphertext.length-8)/16),ct=Array(nBlocks),b=0;b<nBlocks;b++)ct[b]=ciphertext.slice(8+16*b,8+16*b+16);ciphertext=ct;for(var plaintxt=Array(ciphertext.length),b=0;b<nBlocks;b++){for(var c=0;4>c;c++)counterBlock[15-c]=255&b>>>8*c;for(var c=0;4>c;c++)counterBlock[15-c-4]=255&(b+1)/4294967296-1>>>8*c;for(var cipherCntr=Aes.cipher(counterBlock,keySchedule),plaintxtByte=Array(ciphertext[b].length),i=0;i<ciphertext[b].length;i++)plaintxtByte[i]=cipherCntr[i]^ciphertext[b].charCodeAt(i),plaintxtByte[i]=_StringfromCharCode2(plaintxtByte[i]);

plaintxt[b]=plaintxtByte.join("");
}


var plaintext=plaintxt.join("");


return plaintext=Utf8.decode(plaintext),plaintext;
};







var Base64={};

Base64.code="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",










Base64.encode=function(str,utf8encode){
utf8encode="undefined"!=typeof utf8encode&&utf8encode;var
o1,o2,o3,bits,h1,h2,h3,h4,c,plain,coded,e=[],pad="",
b64=Base64.code;




if(plain=utf8encode?str.encodeUTF8():str,c=plain.length%3,0<c)for(;3>c++;)pad+="=",plain+="\0";


for(c=0;c<plain.length;c+=3)
o1=plain.charCodeAt(c),
o2=plain.charCodeAt(c+1),
o3=plain.charCodeAt(c+2),

bits=o1<<16|o2<<8|o3,

h1=63&bits>>18,
h2=63&bits>>12,
h3=63&bits>>6,
h4=63&bits,


e[c/3]=b64.charAt(h1)+b64.charAt(h2)+b64.charAt(h3)+b64.charAt(h4);






return coded=e.join(""),coded=coded.slice(0,coded.length-pad.length)+pad,coded;
},










Base64.decode=function(str,utf8decode){var _StringfromCharCode3=



















String.fromCharCode;utf8decode="undefined"!=typeof utf8decode&&utf8decode;var o1,o2,o3,h1,h2,h3,h4,bits,plain,coded,d=[],b64=Base64.code;coded=utf8decode?str.decodeUTF8():str;for(var c=0;c<coded.length;c+=4)h1=b64.indexOf(coded.charAt(c)),h2=b64.indexOf(coded.charAt(c+1)),h3=b64.indexOf(coded.charAt(c+2)),h4=b64.indexOf(coded.charAt(c+3)),bits=h1<<18|h2<<12|h3<<6|h4,o1=255&bits>>>16,o2=255&bits>>>8,o3=255&bits,d[c/4]=_StringfromCharCode3(o1,o2,o3),

64==h4&&(d[c/4]=_StringfromCharCode3(o1,o2)),
64==h3&&(d[c/4]=_StringfromCharCode3(o1));



return plain=d.join(""),utf8decode?plain.decodeUTF8():plain;
};







var Utf8={};










Utf8.encode=function(strUni){var _StringfromCharCode4=






String.fromCharCode,strUtf=strUni.replace(/[\u0080-\u07ff]/g,function(c){var cc=c.charCodeAt(0);return _StringfromCharCode4(192|cc>>6,128|63&cc)});







return strUtf=strUtf.replace(/[\u0800-\uffff]/g,function(c){var cc=c.charCodeAt(0);return _StringfromCharCode4(224|cc>>12,128|63&cc>>6,128|63&cc)}),strUtf;
},







Utf8.decode=function(strUtf){var _StringfromCharCode5=





String.fromCharCode,strUni=strUtf.replace(/[\u00e0-\u00ef][\u0080-\u00bf][\u0080-\u00bf]/g,function(c){var cc=(15&c.charCodeAt(0))<<12|(63&c.charCodeAt(1))<<6|63&c.charCodeAt(2);return _StringfromCharCode5(cc)});







return strUni=strUni.replace(/[\u00c0-\u00df][\u0080-\u00bf]/g,function(c){var cc=(31&c.charCodeAt(0))<<6|63&c.charCodeAt(1);return _StringfromCharCode5(cc)}),strUni;
},



exports.Aes=Aes,
exports.Base64=Base64,
exports.Utf8=Utf8;