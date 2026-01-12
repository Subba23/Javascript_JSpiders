// Rest

let arr=[10,20,30,40,50,60,70,80,90,100];
let [,,...rest]=arr;
console.log(rest);// [30, 40, 50, 60, 70, 80, 90, 100]

let obj={
    x:10,
    y:20,
    z:30,
    a:true,
    b:false
}

let {x,a,...rest1}=obj;
console.log(rest1);// {y: 20, z: 30, b: false}

function totalSummary(...total){
    let totalSum=total.reduce((acc,value)=>acc+value);
    console.log(totalSum);// 890
}
totalSummary(134,12,356,76,54,3,23,56,87,89);



let array=[10,20];
let [val1,val2]=array;
let newArr=[val2,val1];
console.log(newArr)// [20, 10]


let q=10;
let w=20;
q=q+w;
w=q-w;
q=q-w;
console.log(q);// 20
console.log(w);// 10


let students=["Subba","Naveen","Siddu","Anil","Raghu"]
let [leader,...others]=students
console.log(leader);// Subba
console.log(others);// ['Naveen', 'Siddu', 'Anil', 'Raghu']

let user={
    name:"Subba",
    age:21,
    email:"subba@gmail.com",
    password:"Subba@2004"
}
let {password,...public}=user;
console.log(public);// {name: 'Subba', age: 21, email: 'subba@gmail.com'}


let date=new Date();
let days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",]
console.log(days[date.getDay()]);// Sunday


let months=["January","February","March","April","May","June","July","August",
            "September","October","November","December"]
console.log(months[date.getMonth()]);// December




//Spread

let arr1=[10,20];
let arr2=[30,40];

    //combining
let arr3=[...arr1,...arr2];
console.log(arr3);// [10, 20, 30, 40]
    //Coyping
let copy=[...arr3];
console.log(copy);// [10, 20, 30, 40]

let objM={
    name:"Subba",
    age:21,
    email:"subba@gmail.com",
    password:"Subba@2004"
};
let objF={
    Name:"Reddy",
    Age:21,
    Email:"Reddy@gmail.com",
    Password:"Reddy@2004"
};
//combining
let objMa={...objM,...objF};
console.log(objMa);// {name: 'Subba', age: 21, email: 'subba@gmail.com', password: 'Subba@2004', Name: 'Reddy', …}
//copying
let newObj={...objMa};
console.log(newObj);// {name: 'Subba', age: 21, email: 'subba@gmail.com', password: 'Subba@2004', Name: 'Reddy', …}


let bucket1=["apple","banana"];
let bucket2=["grapes","mango"];
let mixedFruits=[...bucket1,...bucket2]
console.log(mixedFruits);// ['apple', 'banana', 'grapes', 'mango']

let file1=["page1","page2"];
let filecopy={...file1};
console.log(filecopy);// {0: 'page1', 1: 'page2'}

let oldStudents=["Asha","Ravi"];
let newStudents=["Manu","Kiran"];
let allStudents=[...oldStudents,...newStudents];
console.log(allStudents);// ['Asha', 'Ravi', 'Manu', 'Kiran']


let profile={
    Namee:"Radika",
    City:"Bangalore"
};
// let prof={
//     profession:"Developer"
// };
// let updatedProfile={...profile,...prof};
let updatedProfile={...profile,Profession:"Developer"}
console.log(updatedProfile);// {Namee: 'Radika', City: 'Bangalore', Profession: 'Developer'}