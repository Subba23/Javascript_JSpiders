/*let arr=[10,20];
arr.pop();//removes the value from last index
console.log(arr);//[10]

arr.push(true);//add the value to last index
console.log(arr);//[10,true]

arr.shift()//remove the value from first index
console.log(arr);//[true]

arr.unshift(false)////add the value from first index
console.log(arr);//[false,true]

console.log(arr.at(0));//false
console.log(arr.at(-1));//true
console.log(arr.at(-2));//false

arr.reverse();
console.log(arr);//[true,false]

//convert array to string toString() or join()

console.log(arr.toString());//true,false
console.log(arr.join());//true,false
console.log(arr.join(""));//truefalse
console.log(arr.join("*"));//true*false

let arr1=[10,20];
let arr2=[30,40];
console.log(arr1.concat(arr2));//[10, 20, 30, 40]

//reverse a string or palindrome
let str="hello";
console.log(str.split("").reverse().join(""));//olleh*/

//assignment slice vs splice()

let arr=[10,20,30,40,50,60];
console.log(arr);//[10, 20, 30,=
//  40, 50,60]
//syntax arrayName.slice(startIndex,endIndex)
console.log(arr.slice(0));//[10, 20, 30, 40, 50,60]
console.log(arr.slice(5));//[60]
console.log(arr.slice(0,5));//[10, 20, 30, 40, 50]
console.log(arr.slice(3,5));//[40,50]
console.log(arr.slice(5,3));//[]
console.log(arr.slice(-1));//[60]
console.log(arr.slice(-6));//[10, 20, 30, 40, 50,60]
console.log(arr.slice(-6,-3));//[10,20,30]

//delete
let mutable=[10,20,30]
/*syntax:
arrName.splice(startIndex,deleteCount,addItem1,addItem2...,etc);
*/
// let deleted =mutable.splice(0,2);
// let deleted =mutable.splice(1,2);
// console.log(deleted);

// let additems=mutable.splice(0,0,true,false);
let additems=mutable.splice(2,0,true,false);
console.log(mutable)

let replaceiterms=mutable.splice(0,1,"hello");
console.log(mutable)