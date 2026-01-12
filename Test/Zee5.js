let footerInfo={
    footerAbout:["Channels",
                "ABout Us",
                "Help Center",
                "Privacy Policy",
                "Terms of Use",
                "Preferences",
                "Do not Sell or Sharemy Personal information"
                ],
    footerContent:[
                {
      title: "Premium Movies",
      items: [
        "Bhagwat Chapter One Raakshas",
        "Saali Mohabbat",
        "Game Changer",
        "Tehran",
        "Sankranthiki Vasthunam",
        "Logout",
        "Mrs",
        "Aankhon Ki Gustaakhiyan",
        "The Kerala Story",
        "Article 370",
        "Akshardham: Operation Vajra Shakti",
        "Bandaa",
        "RRR"
      ]
    },
    {
      title: "Popular LIVE TV Channels",
      items: [
        "Zee News",
        "Zee TV HD",
        "&TV HD",
        "Zee Marathi HD"
      ]
    },
    {
      title: "Popular Web Series",
      items: [
        "Ayyana Mane",
        "Murshid",
        "Gyaarah Gyaarah",
        "Manorathangal",
        "Andhar Maya",
        "Seruppugal Jaakirathai",
        "Aindham Vedham",
        "The Broken News",
        "Black Widows",
        "Duranga 2",
        "Mithya",
        "Taj",
        "Sunflower",
        "Tripling",
        "Pitchers"
      ]
    },
    {
      title: "Bollywood Top Celebrities",
      items: [
        "R Madhavan",
        "Vikrant Massey",
        "Deepika Padukone",
        "Salman Khan",
        "Manoj Bajpayee",
        "Pankaj Tripathi",
        "Vicky Kaushal",
        "Sunny Deol",
        "Neil Nitin Mukesh",
        "Kirti Kulhari",
        "Amitabh Bachchan",
        "Kangana Ranaut",
        "Rashmi Desai"
      ]
    },
    {
      title: "Games & News",
      items:[
        "Blog",
        "Web Stories",
        "ILT20 2025",
        "Abu Dhabi Knight Riders",
        "Desert Vipers",
        "Dubai Capitals",
        "Gulf Gaints",
        "Mi Emirates",
        "Sharjah Warriors"
      ]
    }
  ]
};

let footerAbout=document.getElementById("footerAbout");
let footerContent=document.getElementById("footerContent");
console.log("FooterInfo",footerInfo);
console.log("FooterAbout",footerInfo.footerAbout);
console.log("FooterContent",footerInfo.footerContent);



footerInfo.footerAbout.map(about => console.log(about))
footerInfo.footerAbout.map(about => footerAbout.innerHTML+=`<li>${about}</li>`)

footerInfo.footerContent.map(content => {
  console.log(content);
  console.log(content.title);
  console.log((content.items));
})
// footerInfo.footerContent.map(content => footerContent.innerHTML+=`<h3>${content.title}</h3>`)
footerInfo.footerContent.map(content => footerContent.innerHTML+=`
  <div>
  <h3>${content.title}</h3>
  <ul>${content.items.map(item=>`<li>${item}</li>`).join("")}</ul>
  </div>`);
