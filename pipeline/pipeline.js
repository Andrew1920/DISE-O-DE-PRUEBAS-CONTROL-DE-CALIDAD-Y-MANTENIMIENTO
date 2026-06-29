const {execSync}=require("child_process");

console.log("================================");

console.log("PIPELINE DE TESTING");

console.log("================================");

console.log("\n1. Jasmine\n");

execSync("npm test",{stdio:"inherit"});

console.log("\n2. Cobertura\n");

execSync("npm run coverage",{stdio:"inherit"});

console.log("\n3. Mutation Testing\n");

execSync("npm run mutation",{stdio:"inherit"});

console.log("\n4. Métricas\n");

execSync("npm run metrics",{stdio:"inherit"});

console.log("\n5. Pruebas Combinatorias\n");

execSync(

"node orchestrator/orchestrator.js",

{

stdio:"inherit"

}

);

console.log("\nPIPELINE COMPLETADO");