//number DataType
var num=10;
console.log(typeof num);//We can directly use the Reference Variable to Check the Type of Data
console.log(typeof 2);//We can directly use the Data to Check the Type of Data

//string DataType
var str="Hello World";
console.log(typeof str);
console.log(typeof "HI");
console.log(typeof '',typeof "",typeof ``);

// We use `Back Tick` (``) it is also known as Template String
// It was Introduced in ES-6

//It is used to print Multiple Lines of String. We can use Single an Double Quotes in 
// between the Back Tick ( `` );

console.log(`My Hobbies are : 
            1. Reading
            2. Scolding
            3. Sleeping`);

var a=10;
var b=20;
console.log("The Addition of "+ a +" and "+ b +" is ", a+b);
console.log("The Addition of ", a ," and ", b ," is ", a+b);

console.log(`The Addition of ${a} and ${b} is ${a+b}`);//String Interpolation


//boolean DataType
var bool=true;
console.log(typeof bool);
console.log(typeof true,typeof false);
//true is 1, false is 0


//undefined
var x;
console.log(typeof x);//typeof undefined is Undefined

//null
var obj=null;
var obj1={};//same as null Keyword
console.log(obj);
console.log(typeof obj);//typeof null is Empty Object/Object 

//bigInt
console.log(2**158);//3.6537540933272573e+47
var num=2**158;
console.log(num);//3.6537540933272573e+47
console.log(56789080765435678987675435679876546789887654356789);//5.678908076543568e+49

//to get The complete number after e+47 we use n in the Last
console.log(56789080765435678987675435679876546789887654356789n);//56789080765435678987675435679876546789887654356789n

//symbol
//Symbol is a Contructor
var fname=Symbol("Subba");
var lname=Symbol("Subba");
console.log(fname == lname);
//The above code returns false, as it compares with the References

var fname="Subba";
var lname="Subba";
console.log(fname == lname);
//The above code returns true, as it compares with the values