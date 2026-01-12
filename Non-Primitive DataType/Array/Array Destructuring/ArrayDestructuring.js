let brands=["zudio","hm","zara","levis","styleunion","addidas","puma"]

let [brand1,,brand3,,brand6]=brands;
console.log(brand1,brand3,brand6);

let val=[10,30,20,50,40,60,[80,90]];
let [v1,,v2,,v3,,[,v4]]=val;
console.log(v1,v2,v3,v4); 

let date="2025-12-19";
let[year,month,day]=date.split("-");
console.log(year);//2025
console.log(month);//12
console.log(day);//19

let response=["Ram","ram@gmail.com","India"];
let [name,gmail,country]=response
console.log(name,gmail,country);

let months=["Jan","Feb","Mar","Apr","May","Jun","July",
            "Aug","Sep","Oct","Nov","Dec"];
let Dates=new Date().getMonth()
let [monthName]=[months[Dates]];
console.log(monthName);//Dec

let days=["Sun","Mon","Tue","Wed","Ther","Fri","Sat"];
let dayy=new Date().getDay()
let dayname=days[dayy]
console.log(dayname);