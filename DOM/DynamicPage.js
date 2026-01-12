var time=new Date(0,0,0,23).getHours();
var idElement=document.getElementById("time");
console.log(time);
if(time>=0 && time<12)
{
    idElement.textContent="Morning";
}
else if(time>=12 && time<14)
{
    idElement.textContent="Afternoon";
}
else if(time>=14 && time<18)
{
    idElement.textContent="Evening";
}
else if(time>=18 && time<24)
{
    idElement.textContent="Night";
}