console.log("Start");
console.log(a);//Undefined
var a=10;
console.log(a);//10

//console.log(b);//Error as Hoisted but Temporal Dead Zone(TDZ) Reference Error
let b=20;
console.log(b);
//console.log(c);//Error as Hoisted but Temporal Dead Zone(TDZ) Reference Error
const c=30;
console.log(c); 