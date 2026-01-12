"use strict"

console.log(this);// current window object

function x(){
    console.log(this);/* while it is called without using "use strict" 
                        it refers to the current window object.
                        while it is called with using "use strict" 
                        it refers to the current window object.
                        */
}
x();


let obj={
    x:10,
    y:20,
    access:function(){
        console.log(this);//while it is called it will refer to the current object - obj
        
        console.log(this.y);//20
        console.log(this.x);//10        
    }
}
console.log(obj);
obj.access();


var x=10;
let y=20;
let obj1={
    // x:10,
    // y:20,
    access:function(){
        console.log(this.y);//undefined
        console.log(this.x);//undefined
    }
}
console.log(obj1);
obj1.access();