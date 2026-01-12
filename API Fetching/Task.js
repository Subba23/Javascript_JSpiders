let tableHead=document.getElementById("tableHead");
let tbody=document.getElementById("tbody");
let tableHeadData=["id","name","username","email","address","geo"];

let tableData=fetch("https://jsonplaceholder.typicode.com/users");
console.log(tableData);

let tableApi=tableData.then(res=>{
    // console.log(res);
    return res.json();
})
console.log(tableApi);

tableApi.then(data=>{
    data.map((val)=>console.log(val))
})

tableHeadData.map((val)=>{
    tableHead.innerHTML+=`<th>${val}</th>`
})


tableApi.then(user=>{
    user.map((val)=>{tbody.innerHTML+=`<tr>
          <td>${val.id}</td>
          <td>${val.name}</td>
          <td>${val.username}</td>
          <td>${val.email}</td>
          <td>${val.address.street}, ${val.address.city}</td>
          <td>${val.address.geo.lat}, ${val.address.geo.lng}</td>
        </tr>`;
    });
  })
tableApi.catch(err => console.error(err));

let team=document.getElementById("team");
tableApi.then(uses=>{
    uses.map((val)=>{
        team.innerHTML+=`<div>
        <h4>${val.name}</h4>
        <p>${val.company.name}</p>
        <a href=${val.email}>${val.email}</a>
        </div>`
    })
})