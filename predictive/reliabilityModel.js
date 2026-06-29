class ReliabilityModel{

predict(data){

const complexity=data.complexity;

const coverage=data.coverage;

const usage=data.usage;

const probability=

(

coverage*0.5+

usage*0.3+

(100-complexity)*0.2

);

return probability.toFixed(2);

}

}

module.exports=ReliabilityModel;