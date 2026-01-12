let studentDetails={
    studentName:"G SubbaReddy Venkat",
    studentDOB:'08/07/2004',
    studentEmail:"gsubbareddyvenkat@gmail.com",
    studentPhNo:9100304466,
    studentEducation:{
        CBSE:6.63,
        Inter:8.70,
        Graduation:8.63,
        Masters:{
            CGPA:9.5,
            Interviews:2
        },
    },
    studentGraduationYear:2025
};
console.log(studentDetails);
console.log(studentDetails.studentEducation);
console.log(studentDetails.studentGraduationYear);//2025
console.log(studentDetails.studentEducation.Masters);//{CGPA: 9.5, Interviews: 2}
console.log(studentDetails.studentEducation.Masters.CGPA);//9.5


let empDetails={
    empName:"GSR Venkat",
    empDOB:'08/07/2004',
    empEmail:"gsubbareddyvenkat@gmail.com",
    empPhNo:9100304466,
    empEducation:{
        CBSE:6.63,
        Inter:8.70,
        Graduation:8.63,
    },
    empGraduationYear:2025,
    empAdress:{
        hNo:"10-148/45,Sainagar,Balanagar",
        Plotno:111,
        City:"Hyderabad",
        State:"Telangana",
        PinCode:500042,
        NearTo:"Sri Venkatswara Swamy temple"
        },
    empSkills:{
        Languages:["Java","Python","Oracle SQL","Oracle PLSQL","HTML","CSS","JavaScript"],
        Technologies:["AWS","Power BI","Eclipse","Jupiter","Salesforce"]
    },
    empTimeStamp:function(){
        console.log("09-23-12 AM");
    }
};
console.log(empDetails);
console.log(empDetails.empName);//GSR Venkat
console.log(empDetails.empSkills.Languages[0]);//Java
console.log(empDetails.empSkills.Technologies[4]);//Salesforce
console.log(empDetails.empTimeStamp());//09-23-12 AM


let employees=[
    {
    empName:"G SubbaReddy Venkat",
    empDOB:'08/07/2004',
    empEmail:"gsubbareddyvenkat@gmail.com",
    empPhNo:9100304466,
    empEducation:{
        CBSE:6.63,
        Inter:8.70,
        Graduation:8.63,
    },
    empGraduationYear:2025,
    empAdress:{
        hNo:"10-148/45,Sainagar,Balanagar",
        Plotno:111,
        City:"Hyderabad",
        State:"Telangana",
        PinCode:500042,
        NearTo:"Sri Venkatswara Swamy temple"
        },
    empSkills:{
        Languages:["Java","Python","Oracle SQL","Oracle PLSQL","HTML","CSS","JavaScript"],
        Technologies:["AWS","Power BI","Eclipse","Jupiter","Salesforce"]
    }
},
{
    empName:"Srivatsava",
    empDOB:'21/09/2004',
    empEmail:"srivatsava@gmail.com",
    empPhNo:6300242295,
    empEducation:{
        CBSE:9.63,
        Inter:9.70,
        Graduation:8.23,
    },
    empGraduationYear:2025,
    empAdress:{
        hNo:"10,Srinagar",
        Plotno:111,
        City:"Hyderabad",
        State:"Telangana",
        PinCode:500042,
        NearTo:"Sri Venkatswara Swamy temple"
        },
    empSkills:{
        Languages:["Java","Python","Oracle SQL","Oracle PLSQL","HTML","CSS","JavaScript"],
        Technologies:["AWS","Power BI","Eclipse","Jupiter","Salesforce"]
    }
},
{
    empName:"Sai Suman",
    empDOB:'02/10/2005',
    empEmail:"saisuman@gmail.com",
    empPhNo:9100304466,
    empEducation:{
        CBSE:8.63,
        Inter:8.70,
        Graduation:7.63,
    },
    empGraduationYear:2026,
    empAdress:{
        hNo:"Kalyanagar,Balanagar",
        Plotno:111,
        City:"Hyderabad",
        State:"Telangana",
        PinCode:500042,
        NearTo:"Sri Venkatswara Swamy temple"
        },
    empSkills:{
        Languages:["Java","Python","Oracle SQL","Oracle PLSQL","HTML","CSS","JavaScript"],
        Technologies:["AWS","Power BI","Eclipse","Jupiter","Salesforce"]
    }
}
];
console.log(employees);// (3) [{…}, {…}, {…}]
console.log(employees[0]);//{empName: 'G SubbaReddy Venkat', empDOB: '08/07/2004', empEmail: 'gsubbareddyvenkat@gmail.com', empPhNo: 9100304466, empEducation: {…}, …}
console.log(employees[1].empName);//Srivatsava

for(let emp of employees)
{
    console.log(emp.empName);
    /*
        G SubbaReddy Venkat
        Srivatsava
        Sai Suman
    */
}