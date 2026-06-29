const Reliability=require("./reliabilityModel");

const Log=require("./logarithmic");

const Random=require("./stochastic");

const model=new Reliability();

const log=new Log();

const stochastic=new Random();

const modules=[

{

name:"Login",

complexity:15,

coverage:95,

usage:80

},

{

name:"Payments",

complexity:40,

coverage:88,

usage:92

},

{

name:"Reports",

complexity:22,

coverage:90,

usage:60

}

];

console.table(

modules.map(module=>({

Modulo:module.name,

Confiabilidad:model.predict(module),

Logaritmico:log.predict(module.coverage),

Estocastico:stochastic.simulate()

}))

);