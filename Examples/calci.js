let input=document.querySelector("input");
let multi=document.getElementById("multi");

let emptyField=()=>input.value="";

let getValue=(e)=>{
    //console.log(e);
    //console.log(e.target);
    //console.log(e.target.innerHTML);
    input.value+=e.target.innerHTML;
};

let result=()=>{
    input.value=eval(input.value);
}

let back=()=>input.value=input.value.slice(0,length-1);