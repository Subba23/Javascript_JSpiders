let press=(e)=>{
    if(e.key=="r" || e.key=="R")
    {
        document.body.style.backgroundColor="red";
    }
    else if(e.key=="g" || e.key=="G")
    {
        document.body.style.backgroundColor="green";
    }
    else if(e.key=="b" || e.key=="B")
    {
        document.body.style.backgroundColor="blue";
    }
    else{
        document.body.style.backgroundColor="white";
    }
}

let input=document.getElementsByTagName("span");
let ptext=(e)=>{
    if(e.key=="Enter")
    {
        input[0].innerHTML="Welcome "+e.target.value;
    }
}


let span=document.getElementsByTagName("span");
let ptextlength=(e)=>{
    if(e.key=="Enter")
    {
        input[1].textContent=e.target.value.length;
    }
}