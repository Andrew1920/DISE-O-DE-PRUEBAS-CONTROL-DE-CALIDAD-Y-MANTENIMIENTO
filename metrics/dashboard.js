const { execSync } = require("child_process");

console.log("======================================");
console.log("HYBRID JASMINE QUALITY DASHBOARD");
console.log("======================================");

console.log("\n1. Ejecutando pruebas...\n");

execSync("npm test",{stdio:"inherit"});

console.log("\n2. Ejecutando cobertura...\n");

execSync("npm run coverage",{stdio:"inherit"});

console.log("\n3. Ejecutando mutation testing...\n");

execSync("npm run mutation",{stdio:"inherit"});

console.log("\n4. Complejidad ciclomática\n");

execSync("node metrics/cyclomatic.js",{stdio:"inherit"});

console.log("\n5. Tiempo de ejecución\n");

execSync("node metrics/performance.js",{stdio:"inherit"});

console.log("\n6. Flaky Tests\n");

execSync("node metrics/flakyDetector.js",{stdio:"inherit"});

console.log("\n7. Cobertura vs Defectos\n");

execSync("node metrics/coverageAnalysis.js",{stdio:"inherit"});

console.log("\n======================================");
console.log("PROYECTO FINALIZADO");
console.log("======================================");