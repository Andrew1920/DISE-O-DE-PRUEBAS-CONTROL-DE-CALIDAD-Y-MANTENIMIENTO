let passed = 0;
let failed = 0;

console.log("================================");
console.log("FLAKY TEST DETECTOR");
console.log("================================");

for(let i=1;i<=100;i++){

    if(Math.random()<0.95){

        passed++;

    }

    else{

        failed++;

    }

}

console.log("Pruebas exitosas:",passed);

console.log("Pruebas fallidas:",failed);

const flaky=((failed/100)*100).toFixed(2);

console.log("Flaky Rate:",flaky,"%");

if(flaky<5)

console.log("Estado: Estable");

else

console.log("Estado: Inestable");