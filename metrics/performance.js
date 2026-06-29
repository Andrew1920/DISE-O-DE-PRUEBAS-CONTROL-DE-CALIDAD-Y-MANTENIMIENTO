const { performance } = require("perf_hooks");

const binarySearch = require("../src/binarySearch");

const data = [];

for(let i=0;i<100000;i++){

    data.push(i);

}

console.log("================================");
console.log("ANÁLISIS DE RENDIMIENTO");
console.log("================================");

for(let i=1;i<=10;i++){

    const start=performance.now();

    binarySearch(data,90000);

    const end=performance.now();

    console.log(

        "Ejecución",

        i,

        "=",

        (end-start).toFixed(5),

        "ms"

    );

}