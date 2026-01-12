//Homogenious type of Array
let homo=[1,4,3,5,5.76,NaN,Infinity,6.8888];//index Starts from 0
// for(let i=0;i<homo.length-1;i++)//length Starts from 1
// {
//     console.log(homo[i]);
// }


for(let i of homo)//It is similar to for loop it is used to get all the values from the Array
{
    console.log(i);
}

for(let i in homo)//It is used to get all the Indexs present in the Array 
{
    console.log(i);
};

let homo1=[true,false]

let homo2=['Hi',"Hello",`Welcome`]

//Hetrogenious type of Array
let heter=[1,23.54,'Hi',null,"Hello",true,`Welcome`]


let homo3=[1,5.76,NaN,Infinity,6.8888];
//Accessing the Values from the Array
console.log(homo3[1]);
console.log(homo3[4]);
console.log(homo3[homo3.length-1]);//last index

//Adding and Updatingthe Values from the Array
/*
If the Index Value is present in the Array it will be Updating
If the Index Value is not present in the Array it will be Adding
*/
homo3[1]=10;//Update
homo3[5]=20;//Adding
homo3[homo3.length]=10;//Adding

console.log(homo3);

//Deleting
delete homo3[0];/*It will not completely delete the value, 
                it replaces the index with empty when 
                we access the empty value it gives undifined as the output*/
console.log(homo3);
console.log(homo3[0]);//undefined

let mustKnow=[1,2];
mustKnow[9]="hello";
mustKnow[4]="hi";
console.log(mustKnow)
//[1, 2, empty × 2, 'hi', empty × 4, 'hello']

//Nested Array
let nestedArray=[1,2,[4,[5,6]],9];
console.log(nestedArray[1]);//2
console.log(nestedArray[2]);//[4, Array(2)]
console.log(nestedArray[2][0]);//4
console.log(nestedArray[2][1]);//[5, 6]
console.log(nestedArray[2][1][0]);//5
console.log(nestedArray[2][1][1]);//6
console.log(nestedArray[3]);//9

let output=[[[[[[[[[[[[[]]]]]]]]]]]]];/*How many ever Square Brases are there the 
                                        length will always be 1*/
console.log(output.length);