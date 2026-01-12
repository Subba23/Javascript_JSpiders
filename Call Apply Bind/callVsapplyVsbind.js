let fullname=function(age,salary){
        console.log(this.firstname+" "+this.lastname+age+salary);
}

let employee={
    "firstname":"SubbaReddy",
    "lastname":"Venkat",
}

let employee1={
    "firstname":"Subba",
    "lastname":"Reddy",
}
let employee2={
    "firstname":"Nanditha",
    "lastname":"Mam",
}

//call()

fullname.call(employee,10,3400);
fullname.call(employee1,14,34000);
fullname.call(employee2,20,3400000);

//apply
fullname.apply(employee,[10,3400]);
fullname.apply(employee1,[14,34000]);
fullname.apply(employee2,[20,3400000]);

//bind
let res=fullname.bind(employee,10,3400);
let res1=fullname.bind(employee1,14,34000);
let res2=fullname.bind(employee2,20,3400000);
res();
res1();
res2();

res();
res1();
res2();