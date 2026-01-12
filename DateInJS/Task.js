var input=prompt("Enter the Time");
var date=new Date();
var time=date.getHours();

if(input==time>=5 && input==time<12)
{
    console.log("Good Morning");
}
else if(input==time>=12 && input==time<16)
{
    console.log("Good Afternoon");
}
else if(input==time>=16 && input==time<19)
{
    console.log("Good Evening");
}
else if(input==time>=19 && input==time<24)
{
    console.log("Good Night");
}