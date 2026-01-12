/*
var message=document.getElementById("msg");
console.log(message);*/

// message.textContent="<u>Hello Everyone!!</u>";
/*
message.innerHTML="<u>Hello Everyone!!</u>";

var dateElement=document.getElementById("date");
console.log(dateElement);
var timeElement=document.getElementById("time");
console.log(timeElement);*/

/*
var date=new Date();
dateElement.innerHTML=`<i>${date.toLocaleDateString()}</i>`;

timeElement.innerHTML=`<u>${date.getFullYear()}</u>`;

dateElement.style.color="Green";
dateElement.style.backgroundColor="wheat";

timeElement.style.cssText=
    `color:orange;
    background-color:yellow;
    padding:20px;
    margin:auto;`;
*/

// document.body.style.backgroundColor="lightblue"

/*
dateElement.className="demo";
dateElement.id="item";*/

/*
var classElement=document.getElementsByClassName("dateandtime");
console.log(classElement);
console.log(classElement[0]);
console.log(classElement[1]);
classElement[0].id="date";
classElement[1].id="time";
*/

/*
var tagElementsSpan=document.getElementsByTagName("span");
console.log(tagElementsSpan[0]);
console.log(tagElementsSpan[1]);
*/

/*
var tagElementsH1=document.getElementsByTagName("h1");
console.log(tagElementsH1[0]);
console.log(tagElementsH1[1]);
tagElementsH1[0].style.color="green";
tagElementsH1[0].style.backgroundColor="wheat";
*/

/*
var querySelectorClass=document.querySelector("h1");
console.log(querySelectorId);
var year=new Date();
querySelectorClass.innerHTML=`${year.getDate()}`

var querySelectorClass=document.querySelector(".time");
console.log(querySelectorId);
querySelectorClass.innerHTML=`${year.getHours()}`
var querySelectorId=document.querySelector("#year");

console.log(querySelectorId);
querySelectorId.innerHTML=`${year.getFullYear()}`;
*/

var querySelectorAllTag=document.querySelectorAll("h1");
console.log(querySelectorAllTag);
var year=new Date();
querySelectorAllTag[0].innerHTML=`${year.getDate()}`
querySelectorAllTag[1].innerHTML=`${year.getTime()}`

var querySelectorAllClass=document.querySelectorAll(".time");
console.log(querySelectorAllClass);
querySelectorAllClass[0].innerHTML=`${year.getHours()}`
querySelectorAllClass[1].innerHTML=`${year.getMinutes()}`
querySelectorAllClass[2].innerHTML=`${year.getMilliseconds()}`

var querySelectorAllId=document.querySelectorAll("#year");
console.log(querySelectorAllId);
querySelectorAllId[0].innerHTML=`${year.getFullYear()}`;







