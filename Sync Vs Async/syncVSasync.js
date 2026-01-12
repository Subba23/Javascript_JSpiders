//Synchronous Execution - Blocks the code as it executes Line-By-Line
/*
console.log("Start")
console.lo("Hello")//Stops execution from this line
console.log("Bye")
console.log("End")
*/

//Asynchronous Execution - Doesn't Block the code as it executes after the Synchronous Code
console.log("Start")
setTimeout(()=>{console.log("Hello")},15000)
console.log("Bye")
console.log("End")

console.log("Start")
setTimeout(()=>{console.log("Hello")},5000)
setTimeout(()=>{console.log("Bye")},15000)
console.log("End");
