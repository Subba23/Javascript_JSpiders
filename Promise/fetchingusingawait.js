let api=fetch("https://api.github.com/user").then(res => res.json())
                .then(data => console.log(data))
                .catch(err => console.log(err));

//***************************************************************************

// let asyncApii=async ()=>{
//     try{
//         let api=fetch("https://api.github.com/user");
//         let res=await api;
//         console.log(res);
//         let jsonFormatData=res.join();
//         console.log(jsonFormatData);
//         let data=await jsonFormatData;
//         console.log(data);        
//     }
//     catch(err)
//     {
//         console.log(err);
//     }
//     finally{
//         console.log("********************");
        
//     }
// }

//                (OR)

let asyncApii=async ()=>{
    try{
        let api=fetch("https://api.github.com/user");
        let jsonFormatData=await api.join();
        console.log(jsonFormatData);       
    }
    catch(err)
    {
        console.log(err);
    }
    finally{
        console.log("********************");
        
    }
}
