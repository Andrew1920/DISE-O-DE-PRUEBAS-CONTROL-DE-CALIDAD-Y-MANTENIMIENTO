const Generator = require("./combinatorialGenerator");

const generator = new Generator({

    navegador: ["Chrome", "Firefox"],

    sistema: ["Windows", "Linux"],

    usuario: ["Admin", "Invitado"]

});

const tests = generator.generate();

console.table(tests);

console.log("Total:", tests.length);