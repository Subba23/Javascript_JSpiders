// function demo(){
//     console.log("Demo Called");
//     function fun(){
//         console.log("Fun Called");
//         function sub(){
//             console.log("Sub Called");
//         }
//         sub();
//     }
//     fun();
// }
// demo();



// let demo=() => {
//     console.log("Demo Called");
//     let fun=() => {
//         console.log("Fun Called");
//         let sub=() => {
//             console.log("Sub Called");
//         }
//         sub();
//     }
//     fun();
// }
// demo();


console.log("Start");
function f1(){
    console.log("f1");
}
console.log("GEC");
function f2(){
    console.log("f2");
    f1();
    console.log("F2");
}
f2();
console.log("GEC");
console.log("End");