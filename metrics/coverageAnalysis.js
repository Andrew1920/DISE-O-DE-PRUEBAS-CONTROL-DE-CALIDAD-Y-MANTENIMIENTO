const coverage = [50,60,70,80,90,100];

const defects = [42,31,20,12,5,1];

console.log("================================");
console.log("COBERTURA VS DEFECTOS");
console.log("================================");

console.table(

coverage.map((value,index)=>({

Cobertura:value+"%",

Defectos:defects[index]

}))

);

const averageCoverage =

coverage.reduce((a,b)=>a+b)/coverage.length;

const averageDefects =

defects.reduce((a,b)=>a+b)/defects.length;

console.log("Cobertura promedio:",averageCoverage+"%");

console.log("Defectos promedio:",averageDefects);