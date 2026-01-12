// var bulb=document.getElementById("bulb");

// var bulbon=()=>{
//    bulb.src="https://www.w3schools.com/js/pic_bulbon.gif";
//    bulb.alt="on"
// }

// var bulboff=()=>{
//    bulb.src="https://www.w3schools.com/js/pic_bulboff.gif";
//    bulb.alt="off"
// }

var bulb=document.getElementById("bulb");
var button=document.getElementById("but");
var bool=true;
var bulbonoff=()=>{
    if(bool)
    {
        button.textContent="Off"
        bulb.src="https://www.w3schools.com/js/pic_bulbon.gif";
        bool=false;
    }
    else
    {
        button.textContent="On"
        bulb.src="https://www.w3schools.com/js/pic_bulboff.gif";
        bool=true;
    }
}
