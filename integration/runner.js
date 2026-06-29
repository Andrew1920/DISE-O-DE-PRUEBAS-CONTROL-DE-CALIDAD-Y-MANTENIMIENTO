const { exec } = require("child_process");

exec("npx jasmine",(err,stdout)=>{

console.log(stdout);

});