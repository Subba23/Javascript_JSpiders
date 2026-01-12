console.log(Date); //function()
console.log(Date()); //date and time modify ✔️
console.log(new Date()); //date and time modify ✔️
console.log(typeof Date()); //string
console.log(typeof new Date()); //object
console.log();

var date=new Date();
//3-Methods
console.log(date.toLocaleString());
console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());

console.log(date);
console.log(date.getDay());//0-6 if we want 1-7 we need to use console.log(date.getDay()+1);
console.log(date.getMonth());//0-11 if we want 1-12 we need to use console.log(date.getMonth()+1);
console.log(date.getDate());//Current Date
console.log(date.getFullYear());
console.log(date.getHours());//0-23
console.log(date.getMinutes());//0-59
console.log(date.getSeconds());//0-59

var dateModify=new Date(2004,6,8,10,10);
console.log(dateModify);