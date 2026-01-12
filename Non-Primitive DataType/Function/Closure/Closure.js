// var a=100;
// function parent(){
//     var a=10;
//     function child(){
//         console.log(a);// 10
//     }
//     child();
// }
// console.log(a);// 100
// parent();
// //o/p:- 10
// //      100



// function parent(){
//     function child(){
//         var a=10;
//         console.log(a);//10
//     }
//     child();
// }
// console.log(a);// Error
// parent();
// //o/p:- 10
// //      error


// let a=10;
// function outer(){
//     function inner(){
//         console.log(a);//100
//     }
//     inner();
// }
// outer();


// function outer(){
//     function inner(){
//         var a =100;
//         function sub(){
//             console.log(a);//100
//         }
//         sub();
//     }
//     inner();
//     }
//     outer();

// let a =10
// function outer(){
//     function inner(){
//         let a =100;
//         function sub(){
//             console.log(a);//100
//         }
//         sub();
//     }
//     console.log(a); //10
//     inner();
// }
// outer();



// function outer(){
//     function inner(){
//         let a =100;
//         function sub(){
//             console.log(a);//100
//         }
//         sub();
//     }
//     inner();
//     console.log(a);// Referrence Error
// }
// outer();

// console.log("Start");
// function outer(){
//     let a =900
//     function inner(){
//         let a =100;
//         function sub(){
//             console.log(a);//100
//         }
//         sub();
//     }
//     inner();
// }   
// outer();
// console.log("End");

// console.log("Start");
// function outer(){
//     let a = 10;
//     function inner(){
//         console.log(a);
//     }
//     inner();
// }
// outer();
// console.log("End");


// console.log("Start");
// function outer(){
//     let a = 10;
//     function inner(){
//     }
//     inner();
// }
// outer();
// console.log("End");


// console.log("Start");
// function outer(){
//     let a = 10;
//     function inner(){
//         function sub(){
//             console.log(a);
//         }
//         sub();
//     }
//     inner();
// }
// outer();
// console.log("End");


// console.log("Start");
// function outer(){    
//     function inner(){
//         function sub(){
//             let a = 10;
//             console.log(a);
//         }
//         sub();
//     }
//     inner();
// }
// outer();
// console.log("End");


// console.log("Start");
// function outer(){ 
//     let a = 10;   
//     function inner(){
//         let x=100;
//         console.log(a);//10
//         function sub(){
//             console.log(x);//100
//             console.log(a);//10
//         }
//         sub();
//     }
//     inner();
// }
// outer();
// console.log("End");

/*
function outer(){
    function inner(){

    }
    return inner;
}
outer();
console.log(outer);
console.log(outer());

//      (or)

function outer(){
    return function inner(){

    }
}
outer();
console.log(outer);//whole
console.log(outer());*/


// function outer(){
//     return function inner(){
//         console.log("Hii");
//     }
// }
// outer();
// console.log(outer);//whole
// console.log(outer());
// outer()();



function outer(){
    let count=0;
    return function inner(){
        count=count+1;
        console.log(count);
    }
}
let res=outer();
res();
res();
res();
/* 
Note:-
        outer() returned inner 
        count will be destroyed ✖️
        but still inner remembers count because of closure
        inner forms a closure with count
*/