//Shallow Copy And Deep Copy


//Shallow Copy 
let data={
    name:"SubbaReddy",
    age:21,
    salary:10000000,
    education:{
        ssc:66,
        inter:87,
        btech:86
    },
    skills:["Java","Python","HTML","CSS","SQL"]
}
// let copy={...data};//Shallow Copy
// console.log("Original Data",data);
// data.education.btech=98
// data.skills[0]="PL/SQL"
// data.salary=3000;
// console.log("Copied Data",copy);



//Deep Copy

let copyy=JSON.parse(JSON.stringify(data));//Deep Copy
data.education.btech=98
data.skills[0]="PL/SQL"
console.log(copyy);



let rules={
    name:"arun",
    age:undefined,
    details:function(){

    },
    exception:Infinity,
    specialnumber:NaN,
}

console.log(JSON.stringify(rules));
