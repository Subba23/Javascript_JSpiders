var container=document.getElementById("container");
var generateCircles=function(){
    var circleElement=document.createElement("div");
    container.appendChild(circleElement);
    var circleSize=Math.floor(Math.random()*60)+10
    
    circleElement.style.cssText=`
    height:${circleSize}px;
    width:${circleSize}px;
    border-radius: 50%;
    position:absolute;
    `
    var rValue=Math.floor(Math.random()*256);
    var gValue=Math.floor(Math.random()*256);
    var bValue=Math.floor(Math.random()*256);

    circleElement.style.backgroundColor=`rgb(${rValue},${gValue},${bValue})`;
    circleElement.style.top=Math.random()*70+"%";
    circleElement.style.left=Math.random()*90+"%";
}