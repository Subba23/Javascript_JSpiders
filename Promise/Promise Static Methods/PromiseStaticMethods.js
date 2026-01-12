// ********** Promise Static Methods **********
/*
Promise.resolve();
Promise.reject();
Promise.all(); // ✔️
Promise.allSettled();
Promise.race();
Promise.any()
*/



//Promise.resolve();

// console.log(Promise.resolve("Promise is Fulfilled"));
// // Promise {<fulfilled>: 'Promise is Fulfilled', PromiseState:"fulfilled", PromiseResult: "Promise is Fulfilled"}
// Promise.resolve("Hello ").then(res=>console.log(res))// Hello World



//Promise.reject();

// console.log(Promise.reject("Promise is Failed"));
// //Promise {<rejected>: 'Promise is Failed', PromiseState: "rejected", PromiseResult: "Promise is Failed"}
// Promise.reject("Bye").then(res=>console.log(res))// Bye



//Promise.all()

// let p1=Promise.resolve("Promise-1");
// let p2=new Promise((resolve,reject)=>resolve("Promise-2"));
// let p3=new Promise((resolve,reject)=>resolve("Promise-3"));
// let p4=new Promise((resolve,reject)=>resolve("Promise-4"));
// let p5=new Promise((resolve,reject)=>resolve("Promise-5"));

// console.log(Promise.all([p1,p2,p3,p4,p5]))
// Promise.all([p1]).then(res => console.log(res));
// Promise.all([p1,p2,p3,p4,p5]).then(res => console.log(res));
// Promise.all([p1,p2,p3,p4,p5]).then(res => console.log(res[3]));
// Promise.all([p1,p2,p3,p4,p5]).then(res => res.map(data=>console.log(data))).catch(err => console.log(err));

/*
Case-1: 
    O/P:-['Promise-1', 'Promise-2', 'Promise-3', 'Promise-4', 'Promise-5']
        Promise.all() // It executes only when all promises are Fullfilled 
        If any one promise is rejected all fullfilled Promises will be Rejected.

Case-2: ********** Anyone Promise is  Failed **********

let p1=Promise.resolve("Promise-1");
let p2=new Promise((resolve,reject)=>resolve("Promise-2"));
let p3=new Promise((resolve,reject)=>reject("rejected"));
let p4=new Promise((resolve,reject)=>resolve("Promise-4"));
let p5=new Promise((resolve,reject)=>resolve("p5 got rejected"));
console.log(Promise.all([p1,p2,p3,p4,p5]))
Promise.all([p1,p2,p3,p4,p5]).then(res => console.log(res));
Promise.all([p1,p2,p3,p4,p5]).then(res => res.map(data=>console.log(data))).catch(err => console.log(err));

*/


//Promise.allSeteled()

// let pp1=Promise.resolve("Promise-1");
// let pp2=new Promise((resolve,reject)=>resolve("Promise-2"));
// let pp3=new Promise((resolve,reject)=>reject("rejected"));
// let pp4=new Promise((resolve,reject)=>resolve("Promise-4"));
// let pp5=new Promise((resolve,reject)=>reject("rejected"));

// console.log(Promise.allSettled([pp1,pp2,pp3,pp4,pp5]));
/*
    O/p:- 
    {status: 'fulfilled', value: 'Promise-1'}
    {status: 'rejected', reason: 'Promise-3'}
    {status: 'fulfilled', value: 'Promise-4'}
    {status: 'rejected', reason: 'Promise-5'}
    {status: 'fulfilled', value: 'Promise-2'}

    //Note:- If any one Promise is Failed it will still give a Fullfilled Promise
            // Promise State will never be Rejected catch() is not required

*/

// Promise.allSettled([pp1,pp2,pp3,pp4,pp5]).then(res=>{
//     // console.log(res);
//     res.forEach(data => {
//         console.log(data);
//         if(data.status==="fulfilled")
//         {
//             console.log(data.value);
//         }
//         else
//         {
//             console.log(data.reason);
            
//         }
//     })
// })

let products=fetch("https://fakestoreapi.com/products");
let users=fetch("https://fakestoreapi.com/users");
// let carts=fetch("https://fakestoreapi.com/carts");
let carts=fetch();

let allSeteledResponse=Promise.all([products,users,carts]);
console.log(allSeteledResponse);

allSeteledResponse.then(res=>{
    // console.log(res);
    res.forEach((data,index)=>{
        // console.log(data);
        if(data.status=="fulfilled")
        {
            data.value.json().then(res=>{
                console.log(`API ${index+1} response`,res)
            });
        }
        else{
            console.log(data.reason());
        }
    })
})


//Promise.race() & Promise.any()

let p1=new Promise(resolve => {
    setTimeout(()=>resolve("promise-1"),12000)
})
let p2=new Promise(resolve => {
    setTimeout(()=>resolve("promise-2"),8000)
})
let p3=new Promise((_,reject) => {
    setTimeout(()=>reject("failed"),2000)
})

console.log(Promise.race([p1,p2,p3]));// promiseState:rejected,PromiseResult:falied
console.log(Promise.any([p1,p2,p3]));// promiseState:fulfilled,PromiseResult:promise-2