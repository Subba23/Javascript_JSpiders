console.log(5 - 1 * 9);//-4
console.log(0 / 1);//0
console.log(1 / 0);//Infinity
console.log(typeof Infinity);//nuumber

var a=3;
var b=5;
console.log(a+=b);//a=a+b;
/*
    a=3+5;
    a=8
*/
console.log(a*=b);//a=a*b;
/*
    a=8*5;
    a=40
*/

console.log(8>9<90>10);
/*  true=1, false=0

    8>9:0
    0<90:1
    1>10:0 --> false

*/
console.log(1>2>4>8>9>999);//false
/*  true=1, false=0

    1>2:0
    0>4:0
    0>8:0
    0>9:0
    0>999:0 --> false
*/
