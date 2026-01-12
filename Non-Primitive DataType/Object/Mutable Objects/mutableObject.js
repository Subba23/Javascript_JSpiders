let car={
    brand:"BMW",
    color:["White","Gray","Black","Silver","Red"],
    capacity:7,
    availability:true,
    wheels:4,
    "Y-O-M":2024
};

//Retriving
console.log(car);

//["..."] Notation
//console.log(car.Y-O-M);//This throws as Error so in we have to use [".."] also sometimes;
console.log(car["Y-O-M"]);

//Accessing
console.log(car.brand);//BMW
console.log(car["brand"]);//BMW

//Adding
car.price="20 Lakhs"
console.log(car);

//Updating
car.availability=false;
console.log(car);

//Deleting
delete car.wheels;
delete car["wheels"];
console.log(car);


//Must Know
/*
    Keys must be Unique.
    If the Keys are Unique the Value will be updated 
*/
let obj={
    x:10,
    y:20,
    z:30,
    x:90
}
console.log(obj);// {x: 90, y: 20, z: 30}

//Evaluate an Expression as Key we must use []
let x="username"

// let demo={
//     x:"subba"
// }//{x: 'subba'}
// console.log(demo);

let demo={
    [x]:"subba"
}//{username: 'subba'}
console.log(demo)