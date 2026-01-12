//forEach() map() filter() reduce() sort()

let arr=[10,20,30,40,50]; //5

//forEach()
/* Syntax:- 
            arrayName.forEach(function(storedresultref,index,orrArray){})
                                    (OR)
            arrayName.forEach((storedresultref,index,orrArray)=>{})
                **forEach() Method return undefined             
*/
let forEachMethod=arr.forEach((val,index,orArr)=>val);
console.log(forEachMethod);

//map()
/* Syntax:- 
            arrayName.map(function(storedresultref,index,orrArray){})
                                    (OR)
            arrayName.map((storedresultref,index,orrArray)=>{})
                **map() Method return new Array             
*/
let mapMethod=arr.map((val,index,orArr)=>val);
console.log(mapMethod);

//filter()
/* Syntax:- 
            arrayName.filter(function(storedresultref,index,orrArray){})
                                    (OR)
            arrayName.filter((storedresultref,index,orrArray)=>{})
                **filter() Method return new Array based on the givern condition
*/
let filterMethod1=arr.filter((val,index,orArr)=>val>30);
console.log(filterMethod1);

let filterMethod2=arr.filter((val)=>val>40);
console.log(filterMethod2);

//reduce()
/* Syntax:- 
            arrayName.reduce(function(accumulator,value,index,orrArray){})
                                    (OR)
            arrayName.reduce((accumulator,value,index,orrArray)=>{})
*/
let reduceArr=[10,20,80,90,100]
console.log(reduceArr.reduce((acc,val,index,orArr) => {
    // console.log(acc);//10
    //console.log(val);//20
    // console.log(index);//1

    return acc+val;
}));

//sort()
/* Syntax:- 
            arrayName.sort(function(){})
                                    (OR)
            arrayName.sort(()=>{})
*/

let sortArr=[10,20,80,90,100];
console.log(sortArr.sort());// [10, 100, 20, 80, 90]

    //For Ascending Order
console.log(sortArr.sort((a,b) => a-b));// [10, 20, 80, 90, 100]
    //For Descending Order
console.log(sortArr.sort((a,b) => b-a));// [100, 90, 80, 20, 10]