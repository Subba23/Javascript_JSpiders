//1.While Loop
var i=1;
while(i<=5)
{
    console.log(i);
    i++;
}

//2.Do While Loop
var val=1;
do
{
    console.log(val);
    val++;
}
while(i>=5);

//3.for
for(var i=0;i<=10;i++)
{
    console.log(i);
}

var st="hello"
for(var i=0;i<structuredClone.length;i++)
{
    console.log(i);
    console.log(str[i]);
    console.log(str.charAt(i));
}

//4.array
arr=[10,20,30,40,50]
for(var i=0;i<=arr.length-1;i++)
{
    console.log(i);
    console.log(arr[i]);
}

//5.for in
for(var i in arr)
{
    console.log(i);
}

//6.for of
for(var i of arr)
{
    console.log(i);
}