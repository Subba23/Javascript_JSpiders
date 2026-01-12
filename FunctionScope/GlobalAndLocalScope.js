//Global Scope
var x=10;
let y=20;
const z=30;

function scope()
{
    console.log(x,y,z);
}
scope();

console.log(x,y,z);

//Local Scope
var sum1=80;
var sum2=90;
function scope(sum1,sum2)
{
    console.log(sum1);//80
    console.log(sum2);//90

    var str="Hello";
    console.log(str);//Hello
}
console.log(sum1);//Error
console.log(sum2);//Error
console.log(str);//Error