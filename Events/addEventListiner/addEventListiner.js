// reference.addEventListiner("eventName",() => {})
//                  or
// reference.addEventListiner("eventName",() => {})

let btnProceed=document.getElementById("proceed");
btnProceed.addEventListener("mouseleave",()=> {
    alert("button was successfully clicked");
})