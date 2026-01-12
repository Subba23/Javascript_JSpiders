// let api=fetch("https://api.github.com/users");
// console.log(api);

// let jsonFormatData=api.then(res=>{
//     // console.log(res)
//     return res.json();
//     });
// console.log(jsonFormatData);

// jsonFormatData.then(res=>console.log(res))

// jsonFormatData.then(data=>{
//     data.map((val,index)=>console.log(val))
//     // data.map((val,index)=>console.log(val.login))
// })

// let imageContainer=document.getElementById("imageContainer");
// // jsonFormatData.then(data=>{
// //     data.map((val,index)=>{
// //         let img=document.createElement("img");
// //         document.body.appendChild(img);
// //         img.src+=val.avatar_url;
// //     })
// // })

// jsonFormatData.then(data=>{
//         data.map((val,index)=>imageContainer.innerHTML+=`<img src=${val.avatar_url} alt=${val.login}>`)
// })


let mens=fetch("https://fakestoreapi.com/products")
// console.log(mens);

// let jsonFormatData=mens.then(res=>{
//     // console.log(res)
//     return res.json();    
// });
// console.log(jsonFormatData);

// jsonFormatData.then(mensData=>{
//    mensData.map((val,index)=> console.log(val.category))
// })

// let imageContainer=document.getElementById("imageContainer");
// jsonFormatData.then(mensData=>{
//    mensData.filter((val,index)=>val.category==="men's clothing")
//             .map((val)=>imageContainer.innerHTML+=`<img src=${val.image} alt=${val.title}>`)
// })


mens.then(res => res.json()).then(products => {
    console.log(products);

    let imageContainer=document.getElementById("imageContainer");

    products.filter(products=>products.category==="men's clothing")
        .map(male => imageContainer.innerHTML+=`<img src=${male.image} alt=${male.title}>`)  
});

mens.catch(err => console.log(err));
