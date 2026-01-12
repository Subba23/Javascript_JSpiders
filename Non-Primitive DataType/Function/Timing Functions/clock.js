 var clock=document.getElementsByTagName("h2");
setInterval( ()=>{
    var date=new Date();
    clock[1].innerHTML=date.toLocaleTimeString();
},1000);


setInterval(()=>{
    var time=document.getElementsByTagName("h1");
    var date=new Date().getSeconds();
},1000);


var count=0;
var seconds=document.getElementById("h1");
seconds.textContent=count;
var stopId;
function start(){    
    stopId=setInterval(()=>seconds.textContent=count++,1000);
};
function stop(){
    clearInterval(stopId);
};
function reset(){
    clearInterval(stopId);
    seconds.textContent=0;
    count=0;
}
