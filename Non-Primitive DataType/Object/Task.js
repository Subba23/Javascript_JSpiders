let Marker={
    ink:"Black",
    brand:"Camlin",
    price:25,
};

console.log(Marker);
console.log(Marker.price);
Marker.ink="Blue";
console.log(Marker);
Marker.shape="Cylinder";
console.log(Marker);
delete Marker.brand;
console.log(Marker);