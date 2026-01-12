var seconds = document.getElementById("timer");
var timer = document.getElementById("time");
var redc = document.getElementsByClassName("redc");
var yellowc = document.getElementsByClassName("yellowc");
var greenc = document.getElementsByClassName("greenc");

var count = 10;
var state = "red";

redc[0].style.backgroundColor = "red";
seconds.style.color="red";
var time = setInterval(() => {

    timer.textContent = count;
    count--;

    if (count < 0) {
        redc[0].style.backgroundColor = "white";
        yellowc[0].style.backgroundColor = "white";
        greenc[0].style.backgroundColor = "white";


        if (state == "red") {
            seconds.style.color="yellow";
            yellowc[0].style.backgroundColor = "yellow";
            state = "yellow";
            count = 5;  
        }

        else if (state == "yellow") {
            seconds.style.color="green";
            greenc[0].style.backgroundColor = "green";
            state = "green";
            count = 20; 
        }

        else if (state == "green") {
             seconds.style.color="red";
            redc[0].style.backgroundColor = "red";
            state = "red";
            count = 10; 
        }
    }

}, 1000);
