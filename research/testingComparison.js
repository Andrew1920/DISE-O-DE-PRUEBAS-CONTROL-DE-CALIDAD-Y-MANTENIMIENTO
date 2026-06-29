const frameworks = [

{

Framework:"TestCraft",

Development:20,

Maintenance:9,

Defects:88,

ROI:92

},

{

Framework:"Jasmine",

Development:35,

Maintenance:8,

Defects:95,

ROI:85

},

{

Framework:"Selenium",

Development:45,

Maintenance:7,

Defects:98,

ROI:90

}

];

console.table(frameworks);

console.log("\nConclusiones\n");

frameworks.forEach(item=>{

console.log(

`${item.Framework}

Tiempo:${item.Development}h

ROI:${item.ROI}%`

);

});