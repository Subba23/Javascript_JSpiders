//1.Anonymous Function
var x=function (){
    console.log("Anonymous Function Block");
}
x();

//2.Self Invoking Function (or) Immediate Invoke Function
(function demo(){
    console.log("Self Invoking Function");
})();

var iif=(function demo(){
    console.log("Immediate Invoke Function");
})();

//3.Arrow Functions
var demo1 = () =>console.log("Arrow Function");
demo1();

var demo2 = () =>console.log("Arrow Function Statement 1");//will not get executed
console.log("Arrow Function Statement 2")//will get executed even if we remove the function call as Arrow function can execute only one line if Curly Brases are not used
//demo2()

var demo3 = () =>{
    console.log("Arrow Function Statement 1");
    console.log("Arrow Function Statement 2");
}
demo3();

var demo4=num=>num*num;//for a Single Statement return statement is not mandatory
console.log(demo4(2));

var demo5=num=>{
    console.log("Hello");
    num*num;//for a Multiple Statements return statement is not mandatory. It returns Undifined if return Keyword is not used

}
console.log(demo5(2));


var demo6=num=>num*num;//Implicit Return statement
console.log(demo6(2));
var demo7=num=>{
    return num*num;//Explicit Return statement
    }
console.log(demo7(2));

/* 4.Higher Order Function and 
5.Call Back Function */

//Higher Order Function--Accept
//Call Back Function--Passed


//a() is Higher Order Function as it accepts another Function as an Argument
//b() is Call Back Function as it is Passed as an Argument to the Higher Order Function
function a(para1){
    console.log("a called");
    console.log(para1);
    para1();
} ;
a(function b(){
    console.log("b called");
} );
