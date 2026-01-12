// = vs == vs ===

let x=10;
console.log(9 == 9);// values✔️ datatypes✖️
console.log(9 == "9");// true

console.log(9 === 9);// values✔️ datatypes✔️
console.log(9 === "9");// false

console.log(1 == true);// true
console.log(1 === true);// false
console.log(1 == "one");// false
console.log(NaN == NaN);// false
console.log(NaN === NaN);// false