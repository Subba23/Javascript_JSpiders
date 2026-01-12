let boil=(callback)=>{
    console.log("1️⃣. Boil the Water");
    callback()
}
let addVeggies=(callback)=>{
    console.log("2️⃣. Add Veggies");
    callback()
}
let addMaggie=(callback)=>{
    console.log("3️⃣. Add Maggie");
    callback()
}
let addMasala=(callback1,callback2)=>{
    console.log("4️⃣. Add Masala");
    callback1();
    callback2()
}
let serve=(callback)=>{
    console.log("5️⃣. Serve the Maggie");
    callback()
}

boil(()=>{
    addVeggies(()=>{
        addMaggie(()=>{
            addMasala(()=>{
                serve(()=>{
                    console.log("Maggie Ready to Serve😁😁");
                })
            })
        })
    })
})