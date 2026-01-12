console.log("Start");
fds();
function fds(){
    console.log("Function Declaration Statement");
};
fds();

fe();//Error
var fe=function(){
    console.log("Function Expression");
};
fe();
console.log("End");