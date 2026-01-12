//There are 2 way to Declare a Function 
//1) Function Declaration Statement (FDS)
//2) Function Expression (FE)

//1) FDS
function demo(){
    console.log("Hello World");
};
demo();//Function Name acts as a Function Call


//2) FE
var x= function demo1(){
    console.log("Hello Worlds");
};
x();//Variable Name acts as a Function Call