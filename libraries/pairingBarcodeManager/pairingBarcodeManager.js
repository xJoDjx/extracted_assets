var

array5bit_A=["f//AAAAAAAAAAAAAAAAAAAA","f//AAAAAAAAAAAAAAAAAAAB","f//AAAAAAAAAAAAAAEAAAD/","f//AAAAAAAAAAAAAAEAAAAA","f//AAAAAAAAAQAAAP8AAAAA","f//AAAAAAAAAQAAAP8AAAAB","f//AAAAAAAAAQAAAAAAAAD/","f//AAAAAAAAAQAAAAAAAAAA","f//AAABAAAA/wAAAAAAAAAA","f//AAABAAAA/wAAAAAAAAAB","f//AAABAAAA/wAAAAEAAAD/","f//AAABAAAA/wAAAAEAAAAA","f//AAABAAAAAAAAAP8AAAAA","f//AAABAAAAAAAAAP8AAAAB","f//AAABAAAAAAAAAAAAAAD/","f//AAABAAAAAAAAAAAAAAAA","QD/AAD/AAAAAAAAAAAAAAAA","QD/AAD/AAAAAAAAAAAAAAAB","QD/AAD/AAAAAAAAAAEAAAD/","QD/AAD/AAAAAAAAAAEAAAAA","QD/AAD/AAAAAQAAAP8AAAAA","QD/AAD/AAAAAQAAAP8AAAAB","QD/AAD/AAAAAQAAAAAAAAD/","QD/AAD/AAAAAQAAAAAAAAAA","QD/AAAAAAAA/wAAAAAAAAAA","QD/AAAAAAAA/wAAAAAAAAAB","SL/AADeAAAA/gAAAAIAAAD+","QD/AAAAAAAA/wAAAAEAAAAA","QD/AAAAAAAAAAAAAP8AAAAA","QD/AAAAAAAAAAAAAP8AAAAB","QD/AAAAAAAAAAAAAAAAAAD/","QD/AAAAAAAAAAAAAAAAAAAA"],
array5bit_B=["US0CAuSD38g","UUYCA7QBErs","ajEDAm49ReY","UUoCA+juogg","bjEDAjQrOn0","bkoDA3iPVH4","ajUDAt82atY","UU4CA1nljTg","cjEDAghkmFU","ckoDA0TA9lY","izUEAhrxcbg","ck4DAxY8F10","bjUDAlvFFR8","bk4DAxdhexw","ajkDAr7LFAw","UVICAyQ+UJI","TTECAq7UnEM","TUoCA+Jw8kA","ZjUDAmZGozo","TU4CA7CME0s","ajUDAvnk9E4","ak4DA7VAmk0","ZjkDAtle3bI","TVICAxOyzrM","STUCAqHeHtM","SU4CA+16cNA","h6QEAZKdo54","SVICA62zYxM","RTkCAqx1lb4","RVICA/z3WM0","QT0CAkdoxRU","KFYBA46vJCA"],


stringStart="<img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAQAAADLaIVbAAAANUlEQVQIHQEqANX/A",
stringMid="AAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAA",
stringEnd="AAAAASUVORK5CYII=\" style=\"width:",




arrayCode128Bin=["11011001100","11001101100","11001100110","10010011000","10010001100","10001001100","10011001000","10011000100","10001100100","11001001000","11001000100","11000100100","10110011100","10011011100","10011001110","10111001100","10011101100","10011100110","11001110010","11001011100","11001001110","11011100100","11001110100","11101101110","11101001100","11100101100","11100100110","11101100100","11100110100","11100110010","11011011000","11011000110","11000110110","10100011000","10001011000","10001000110","10110001000","10001101000","10001100010","11010001000","11000101000","11000100010","10110111000","10110001110","10001101110","10111011000","10111000110","10001110110","11101110110","11010001110","11000101110","11011101000","11011100010","11011101110","11101011000","11101000110","11100010110","11101101000","11101100010","11100011010","11101111010","11001000010","11110001010","10100110000","10100001100","10010110000","10010000110","10000101100","10000100110","10110010000","10110000100","10011010000","10011000010","10000110100","10000110010","11000010010","11001010000","11110111010","11000010100","10001111010","10100111100","10010111100","10010011110","10111100100","10011110100","10011110010","11110100100","11110010100","11110010010","11011011110","11011110110","11110110110","10101111000","10100011110","10001011110","10111101000","10111100010","11110101000","11110100010","10111011110","10111101110","11101011110","11110101110","11010000100","11010010000","11010011100","1100011101011","11010111000"],


strRaw="",
strText="";


function genBarcode(inputString,intWidth,intHeight){
var i,intChunks,resultString,arraySeq=[],intRawmod=inputString.length%5;
if(0<intRawmod)
for(i=0;i<5-intRawmod;i+=1)
inputString+="0";




for(intChunks=inputString.length/5,i=0;i<intChunks;i+=1)
arraySeq[i]=parseInt(inputString.substr(5*i,5),2);



for(resultString="",i=0;i<arraySeq.length;i+=1)
resultString+=stringStart+array5bit_A[arraySeq[i]]+stringMid+array5bit_B[arraySeq[i]]+stringEnd+intWidth+"px;height:"+intHeight+"px;\">";

return resultString;
}




function funcConsumeEscape(inputChar){return(

96===inputChar?
102:
49===inputChar?
97:
50===inputChar?
96:
51===inputChar?
96:
52===inputChar?
100:
65===inputChar?
101:
66===inputChar?
100:
67===inputChar?
99:
68===inputChar?
95:
97===inputChar?
98:
98===inputChar?
98:

inputChar-32);

}


function funcCode128B(){
var i,j,intWeight,intLength,intWtProd,arrayData=[];




for(intLength=strText.length,arrayData[0]=104,intWtProd=104,(i=0,j=0);i<intLength;i+=1,j+=1)
"`"===strText[i]?(




i+=1,
arrayData[j+1]=funcConsumeEscape(strText.charCodeAt(i)),
intWeight=j+1,
intWtProd+=intWeight*arrayData[j+1]):(arrayData[j+1]=strText.charCodeAt(i)-32,intWeight=j+1,intWtProd+=intWeight*arrayData[j+1]);





for(arrayData[j+1]=intWtProd%103,arrayData[j+2]=106,strRaw="",i=0;i<arrayData.length;i+=1)
strRaw+=arrayCode128Bin[arrayData[i]];

}


exports.getPairingBarcode=function(bluetoothAddress,width,height){

var intHt,intWd,strImages;
intHt=intWd=0,
strImages="",

intWd=width,
intHt=height,
strText=bluetoothAddress,

funcCode128B(),

strImages=genBarcode(strRaw,intWd,intHt);

var html="<!DOCTYPE HTML> <html> <head> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\"> <meta charset=\"UTF-8\"> <title></title> </head>";








return html+="<body style=\"position: relative;top: 0px; left:0px; right:0px; margin-left: 10px; margin-right: 5px; margin-top: 10px; margin-bottom: 2px; \">",html+="<div style=\"display:block;\">"+strImages+"</div>",html+="</body> </html>",html;

};