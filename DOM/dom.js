console.log(window);//document is present in the window Object
console.log(window.document);//Explicetly accessing the document
console.log(document);//Implicitly accessing the document 

console.log(document.head);
console.log(document.title);
console.log(document.body);

document.title="Document Object Model";// Dynamically Updates the Tittle as we are assigning a New Value
console.log(document.title);

document.title=new Date().toLocaleTimeString();
console.log(document.title);

document.title=`Current Time is ${new Date().toLocaleTimeString()}`
console.log(document.title);
