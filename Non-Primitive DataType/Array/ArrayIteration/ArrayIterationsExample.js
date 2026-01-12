let arr=[1,2,3,4,5,7];
let newArr1=arr.map((val,index,orArr)=>val-1);
console.log(newArr1);// [0, 1, 2, 3, 4, 6]

let newArr2=arr.filter((val)=>val%2!=0);
console.log(newArr2);// [1, 3, 5, 7]

let names=["apple","mango","banana"]
console.log(names.map(val => val.toUpperCase()));// ['APPLE', 'MANGO', 'BANANA']

let numString=[10,20,30];
console.log(numString.map(val => val.toString()));// ['10', '20', '30']

let letters=['a','b','c','d'];
console.log(letters.map((val,index)=> val+index));// ['a0', 'b1', 'c2', 'd3']

let array=[10,9,10,4,5,3,4,5,3];
console.log(array.filter((val,index)=>array.indexOf(val)==index));// [10, 9, 4, 5, 3]

let numbers=["9854768798","9854747534","764533448798","6344768798"]
console.log(numbers.map(num =>"+91"+num))// ['+919854768798', '+919854747534', '+91764533448798', '+916344768798']

let company=["amazon","filpkart","myntra","zomato"]
console.log(company.map(companies => companies+".com"));// ['amazon.com', 'filpkart.com', 'myntra.com', 'zomato.com']

let tittle=["Hello World","Good Morning", "Good Evening"];
console.log(tittle.map(titels=>titels.replace(" ","-")));// ['Hello-World', 'Good-Morning', 'Good-Evening']

let minutes=[60,128,430,72]
console.log(minutes.map(min => min/60));// [1, 2.1333333333333333, 7.166666666666667, 1.2]))

let phones=["854768798","9854747534","764533448798","634476879"]
console.log(phones.map(phone => "*".repeat(6)+phone.slice(-4)));// 854768798","9854747534","764533448798","6344768798"]

let falsyValues=[true,0,false,1,null,NaN,8,9]
console.log(falsyValues.filter(val=>Boolean(val)));
console.log(falsyValues.filter(falseval=>!Boolean(falseval)));

let employees=[
    {ename:"Subba",age:21,gender:"m"},
    {ename:"Reddy",age:24,gender:"m"},
    {ename:"Ravi",age:20,gender:"m"},
    {ename:"Manasa",age:18,gender:"f"}
];
console.log(employees.map(empName =>empName.ename))// ['Subba', 'Reddy', 'Ravi','Manasa']
console.log(employees.filter(empAge => empAge.age<25))//  [{…}, {…}, {…}, {…}]
console.log(employees.map(empName =>empName.ename+" --> "+empName.age))// ['Subba --> 21', 'Reddy --> 24', 'Ravi --> 20', 'Manasa --> 18']
console.log(employees.filter(empgender =>empgender.gender == "m").map(empnames=>empnames.ename))// ['Subba', 'Reddy', 'Ravi']
console.log(employees.filter(empgender =>empgender.gender == "f").map(empnames=>empnames.ename))// ['Manasa']

let arrays=["hello","moon","sun","code","js"]
console.log(arrays.filter(namelengths => namelengths.length%2==0).map(reversed => reversed.split("").reverse().join()));


let nums = [1, 2, 3, 4, 5, 6];

let result = nums
  .filter(n => n % 2 === 0)
  .map(n => n * n)
  .reduce((sum, n) => sum + n);

console.log(result); // 56


let products = [
  { name: "Pen", price: 20 },
  { name: "Book", price: 150 },
  { name: "Bag", price: 600 }
];

let totals = products
  .filter(p => p.price > 100)
  .map(p => p.price)
  .reduce((sum, price) => sum + price);

console.log(totals); // 750

let marks = [20, 45, 60, 30, 80];

let totalMarks = marks
  .filter(m => m >= 35)
  .map(m => m)
  .reduce((sum, m) => sum + m, 0);

console.log(totalMarks); // 185

let num = [1, 2, 3, 4, 5];

let res = num
  .filter(n => n % 2 !== 0)
  .map(n => n * 2)
  .reduce((sum, n) => sum + n, 0);

console.log(res); // 18


let users = [
  { age: 20, amount: 100 },
  { age: 30, amount: 200 },
  { age: 40, amount: 300 }
];

let total = users
  .filter(u => u.age > 25)
  .map(u => u.amount)
  .reduce((sum, amt) => sum + amt, 0);

console.log(total); // 500

let arra = [0, 1, 2, 3, "", null, undefined];

let results = arr
  .filter(Boolean)
  .map(x => x * 2)
  .reduce((a, b) => a + b, 0);

console.log(results);

let product=[
    {name:"Marker", count:10, brand: "camlin", color:"Blue"},
    {name:"Marker", count:9, brand: "Doms", color:"Black"},
    {name:"Marker", count:10, brand: "camlin", color:"Black"},
    {name:"Marker", count:109, brand: "Doms", color:"Red"},
    {name:"Marker", count:1033, brand: "camlin", color:"Black"},
    {name:"Marker", count:1230, brand: "doms", color:"Black"},
];

let filterdeProducts=product.filter(products => products.brand == "camlin" && products.color == "Black")
console.log(filterdeProducts.reduce((acc,val) => acc+val.count,0));