const fs = require("fs");

const code = fs.readFileSync("./src/binarySearch.js", "utf8");

const keywords = [
    "if",
    "while",
    "for",
    "case",
    "catch",
    "&&",
    "||",
    "?"
];

let complexity = 1;

keywords.forEach(keyword => {
    const regex = new RegExp("\\" + keyword, "g");
    const matches = code.match(regex);

    if (matches) {
        complexity += matches.length;
    }
});

console.log("================================");
console.log("COMPLEJIDAD CICLOMÁTICA");
console.log("================================");
console.log("Complejidad:", complexity);

if (complexity <= 5)
    console.log("Nivel: Baja");
else if (complexity <= 10)
    console.log("Nivel: Media");
else
    console.log("Nivel: Alta");