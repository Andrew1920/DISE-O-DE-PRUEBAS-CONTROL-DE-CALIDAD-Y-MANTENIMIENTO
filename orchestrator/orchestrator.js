const Generator=require("./combinatorialGenerator");

const Risk=require("./riskPrioritizer");

const Model=require("./predictiveModel");

const generator=new Generator({

Browser:["Chrome","Firefox"],

OS:["Windows","Linux"],

Role:["Admin","Guest"]

});

const cases=generator.generate();

const prioritized=cases.map((test,index)=>{

return{

id:index+1,

risk:Math.floor(Math.random()*10)+1,

...test

};

});

const risk=new Risk();

const ordered=risk.prioritize(prioritized);

const predictor=new Model();

console.table(ordered);

console.log(

"Predicción:",

predictor.predict([

0.9,

0.8,

0.75

])

);