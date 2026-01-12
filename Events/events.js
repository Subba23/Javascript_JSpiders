var date=new Date();
var spanTag=document.getElementsByTagName("span");

function getCurrentDate()
{
    spanTag[0].textContent=date.toLocaleDateString();
}

function getCurrentTime()
{
    spanTag[1].textContent=date.toLocaleTimeString();
}

function generateOTP()
{
    var num="";
for(var i=0;i<4;i++)
{
    var res=Math.floor(Math.random()*8);
    num+=res;
}
 console.log(num);
 alert(`OPT is ${num}`)
}

var container=document.getElementById("container");
function crimson()
{
    // document.body.style.backgroundColor="crimson";
    container.style.backgroundColor="crimson";
};

function teal()
{
    // document.body.style.backgroundColor="teal";
    container.style.backgroundColor="teal";
};

function green()
{
    // document.body.style.backgroundColor="green";
    container.style.backgroundColor="green";
};

function randomColor()
{
    
    var rValue=Math.floor(Math.random()*256);
    var gValue=Math.floor(Math.random()*256);
    var bValue=Math.floor(Math.random()*256);

    // document.body.style.backgroundColor=`rgb(${rValue},${gValue},${bValue})`;
    container.style.backgroundColor=`rgb(${rValue},${gValue},${bValue})`;
}