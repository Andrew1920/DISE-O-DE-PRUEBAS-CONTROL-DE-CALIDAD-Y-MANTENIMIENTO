const Model=require("./predictiveModel");

const predictor=new Model();

const history=[

0.9,

0.8,

0.7,

0.95

];

console.log(

predictor.predict(history)

);