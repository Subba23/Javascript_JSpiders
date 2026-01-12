//1) Number() (or) +()
console.log((true)); //1
console.log(Number(false)); //0
console.log(Number("77")); //77
console.log(Number("hello")); //NaN
console.log(Number(NaN)); //NaN
console.log(Number(undefined)); //NaN
console.log(Number(null)); //0
console.log(Number("")); //0
console.log(Number(0)); //0
console.log(Number("0.1")); //0.1

//2) String() (or) reference.toString()
var num=45678958;
console.log(num.toString());//"45678958"
var tru=true;
console.log(tru.toString());//"true"

console.log(String(0.1));//"0.1"
console.log(String(NaN));//"NaN"
console.log(String(null));//"null"
console.log(String(undefined));//"undefined"


// var num1=Number(prompt("Enter the First Number"));
// var num2=Number(prompt("Enter the Second Number"));
// var final=num1+num2;
// alert(final);

// var num1=+prompt("Enter the First Number");
// var num2=+prompt("Enter the Second Number");
// var final=num1+num2;
// alert(final);

//3) Boolean()
console.log(Boolean(true));//true
console.log(Boolean(false));//false
console.log(Boolean(1));//true
console.log(Boolean(0));//false
console.log(Boolean(""));//false
console.log(Boolean("100"));//true
console.log(Boolean("true"));//true
console.log(Boolean("false"));//true
console.log(Boolean(100));//true
console.log(Boolean(0.1));//true
console.log(Boolean(null));//false
console.log(Boolean(undefined));//false
console.log(Boolean(NaN));//false

//4)parseInt()
var num="546.879gh"
console.log(parseInt(num));//546
var num1="546879gh"
console.log(parseInt(num1));//546879

console.log(parseInt("456.fyuhcguh"));//456
console.log(parseInt("45fyuhcguh879"));//45

//4)parseFloat()
var num="546.879gh"
console.log(parseFloat(num));//546.879
var num1="546879gh"
console.log(parseFloat(num1));//546879

console.log(parseFloat("456.fyuhc54guh"));//456
console.log(parseFloat("45fyuhcguh879"));//45
console.log(parseFloat("45.8547854fyuhcguh879"));//45.8547854