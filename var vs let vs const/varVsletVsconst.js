// {
//     //var contains the global Scpe
//     var x=10;
//     console.log(x);// 10
// }
// console.log(x);// l0

{
    //let and const contains the global Scpe
    let x=10;
    const y=20
    console.log(x);// 10
    console.log(y);// 30
}
//console.log(x);// Error
//  console.log(y);// Error

if(true)
{
    let username="Divya@123";
    let password="123@hi"
    console.log(username,password);
}

//console.log(username,password);

for(let i=0;i<2;i++)
{
    // console.log(i);
}
//console.log(i);

//
var ename="deepa";// Declaration and Initialization
ename="deepa R";// re-initialixzatio
console.log(ename);

let sal=15000;
// sal=35000;
console.log(sal);//35000

const dob="10-11-99"
// dob="01-12-90"; // typeError✖️ 
console.log(dob);

// var a;
// console.log(a);//undefined

// let b;
// console.log(b);//undefined

// const c;
// console.log(c); // Syntax Error

//let and const will not alove Duplicate  where as var alows Duplicate
var id=890287;
var id=132456;
console.log(id);

var a=10;
let b=20;
const c=30;
console.log(a);
console.log(window.a);//a will be present in Global Window Object where it has a Global Scope
console.log(window.b);//undefined ,as b will not be present in Global Window Object where it has a Script Scope
console.log(window.c);//undefined ,as c will not be present in Global Window Object where it has a Script Scope

let obj={
    x:10,
    y:20
}
obj.z;
console.log(obj.x);
console.log(obj.z);//Undefined

