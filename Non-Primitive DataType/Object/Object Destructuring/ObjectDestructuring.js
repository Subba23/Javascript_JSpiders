let obj={
    ename:"Subba",
    eage:21,
    esalary:1000000,
    eskills:["java","python","sql","c","html","css"],
    eEdu:{
        ssc:66.3,
        inter:87.0,
        masters:{
            interviews:9,
            college:"Malla Reddy"
        }
    }
}

let {ename,esalary,eskills:[s1,,s2,s3,s4,],eEdu:{inter},eEdu:{masters:{interviews,college}}}=obj;
console.log(ename,esalary,s1,s2,s3,s4,inter,interviews,college);

let arrObj=[{name:"Mala", age:21},{name:"Deepa",age:21}]
let [,{name}]=arrObj;
console.log(name)