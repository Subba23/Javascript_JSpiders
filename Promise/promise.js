// Syntax :-
// let pr=new Promise(function(resolve,reject){ });
                    // Or
// let pr=new Promise((resolve,reject)=>{ });

console.log(new Promise(() => {}));

let pr=new Promise((resolve,reject) => {
    resolve("The Problem is Resolved Successfully");
    // reject("The Project is Rejected");
});
console.log(pr);

let loveResult=new Promise((resolve,reject)=>{
    let random=Math.floor(Math.random()*2);
    let res

    if(random==1){
        res=true;
    }    
    else{                      
        res=false;
    }
    setTimeout(()=>{
        if(res){
        resolve("🥰😍😘💌💖💝🥰");
        }
        else{
            reject("😡😤😡😠😤😡");
        }
    },5000)
})
let loveStatus=()=>{
    alert("Your Love Status")
    loveResult.then((res)=>console.log(res))
    loveResult.catch((err)=>console.log(err));
}