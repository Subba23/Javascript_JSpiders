console.log(window);
console.log(localStorage);
console.log(sessionStorage);

//Local Storage
let localData=localStorage.setItem("empId",9807);
console.log(localStorage.getItem("empId"));
localStorage.setItem("empAge",21);
localStorage.setItem("empDesig","ASE");
localStorage.removeItem("empAge");
localStorage.clear();

//Session Storage
let sessionData=sessionStorage.setItem("empId",5687);
console.log(sessionStorage.getItem("empId"));
sessionStorage.setItem("empAge",20);
sessionStorage.setItem("empDesig","SD");
sessionStorage.removeItem("empAge");
sessionStorage.clear();