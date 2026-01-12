console.log(typeof window);//Object
console.log(window);//holds in-built methods and properties

//print()
console.log(window.print);
console.log(print);

//prompt()
console.log(window.prompt);
console.log(prompt)
//prompt("Enter You Name : ");

 var ename=prompt("Enter your Name");
console.log(ename);
console.log(typeof ename);


//addition of 2-Numbers
// var num1=prompt("Enter the First Number : ");
// var num2=prompt("Enter the Second Number : ");
// var num3=num1+num2;
// console.log(num3);

//confirm()
console.log(confirm)
var res=confirm("Do you want to allow Locaton")
console.log(res);

//alert()
console.log("Your Transactioin is Success")