var divTag=document.createElement("div");
document.body.appendChild(divTag);

var sectionTag=document.createElement("section");
document.body.appendChild(sectionTag);

//to create an Element inside a div tag
var divTags=document.createElement("div");
document.getElementById("root").appendChild(divTags);

//adding an image
var imageTag=document.createElement("img");
document.body.appendChild(imageTag);
imageTag.src="https://th.bing.com/th/id/OIP.o8yCog14XSFTiQp4FzvGhAHaEO?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
imageTag.alt="World"

//adding anchor Tag
var anchorTag=document.createElement("a");
document.getElementById("root").appendChild(anchorTag);
anchorTag.innerHTML=`Hello!! Facebook`
anchorTag.href="https://www.facebook.com/"
anchorTag.target="_blank"