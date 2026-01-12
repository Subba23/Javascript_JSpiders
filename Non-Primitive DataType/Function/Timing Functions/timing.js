// console.log(setInterval);
// console.log(setTimeout);

//setTimeout() - It displays the output only once at the given time
/*
setTimeout( function (){
    console.log("Hello World")
},2000);

setTimeout(()=>console.log("Hello"),2500);
*/

//setInterval() - It displays the output every time at the given interval of time
/*
setInterval(function (){
    console.log("HI")
},1000);

setInterval(()=>console.log("Bye"),1500);
*/

//clearInterval() - It stops the setInterval()

var sec=setInterval(()=>console.log("Hello"),1000);

setTimeout(()=>clearInterval(sec),10000)