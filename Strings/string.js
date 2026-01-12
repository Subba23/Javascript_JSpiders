var str="Hello World";

console.log(str);//Hello World
console.log(str.length);//11
console.log(str.length-1);//d
console.log(str.toLowerCase());//hello world
console.log(str.toUpperCase());//HELLO WORLD
console.log(str.charAt(0));//H
console.log(str.charCodeAt(0));//72
console.log(str.split());//["hello world"]
console.log(str.split(""));//['H','e','l','l','o',' ','W','o','r','l','d']
console.log(str.split(" "));//['Hello','World']

//replace() method
var mes="he is an actor and he is a doctor";
console.log(mes.replace("he","Bharath"));
console.log(mes.replaceAll("he","Bharath"));

/* 
R&D:- slice vs subString vs substr both with positive indexing and negative indexing
*/

//.Method() inside the console.log() can be written directly
//var data="hello";✖️
//console.log(data.toUpperCase());✖️
console.log("hello".toUpperCase());


//Split() Method
console.log("applemangokiwi".split());
console.log("applemangokiwi".split(""));
console.log("applemangokiwi".split(" "));
console.log("apple,mango,kiwi".split(","));
console.log("apple/mango/kiwi".split("/"));

//includes()
console.log("apple".includes("a"));//true
console.log("apple".includes("A"));//false
console.log("apple".includes("h"));//false
console.log("a pple".includes(" "));//true

//indexOf()
console.log("apple".indexOf("a"));//0
console.log("apple".indexOf("k"));//-1
console.log("applea".lastIndexOf("a"));//5

console.log("apapalaea".indexOf("a",1));//0//from which position we start cheking i.e., Syntax:- indexOf(searchString: string, position?: number) 
 
//slice()
//Syntax: slice(firstIndex,lastIndex)
console.log("JSpiders".slice());//JSpiders
//FirstIndex>LastIndex it will return Empty String
console.log("JSpiders".slice(0,3));//JSp
console.log("JSpiders".slice(9,0));//""
console.log("JSpiders".slice(5));//ers
console.log("JSpiders".slice(-4));//ders
console.log("JSpiders".slice(-4,-2));//ders
console.log("JSpiders".slice(-2,-4));//""
console.log("JSpiders".slice(-8,2));//JS
console.log("JSpiders".slice(2,-1));//der

//substring()
//Syntax:- substring(firstIndex,lastIndex)
//It doesnot support any Negative Indexes
console.log("Honey".substring());//Honey
console.log("Honey".substring(0));//Honey
console.log("Honey".substring(0,3));//Hon
//if FirstIndex>LastIndex it will Swap LatIndex,FirstIndex
console.log("Honey".substring(3,0));//Hon
console.log("Honey".substring(-5,-1));//""

//substr() -->Depricated
//Syntax:- substr(firstIndex,length)
console.log("JSpiders".substr());//
console.log("apple".substr(0));//apple
console.log("apple".substr(0,2));//ap
console.log("JSpiders".substr(2,4));//pide
console.log("JSpiders".substr(-1,4));//s
console.log("JSpiders".substr(-4,2));//de


//trim()
console.log("    JSpiders     ".trim());//JSpiders
console.log("    JSpiders     ".trimStart());//JSpiders
console.log("    JSpiders     ".trimEnd());//    JSpiders

//padStart() and padEnd()
console.log("3".padStart(3,"*"));//**3
console.log("3".padEnd(10,"*"));//3*********

//repeat()
console.log("*".repeat(10));//**********

//at()
//Same as charAt() Method but Supports Negative Values
console.log("Hello Mama".at(7));//a
console.log("Hello world".at(100));//undefined value
console.log("Hello world".at(-4));//0

//concat()
console.log("Hello".concat(" Bye"));//Hello Bye
console.log("Hello".concat(" World"));//Hello World

/*
var data="Hello"
console.log(data.charAt(data.length-1));
*/

var accountNumber="9090830309"
console.log(accountNumber.slice(-4).padStart(10,"*"));
console.log("*".repeat(6)+accountNumber.slice(-4));