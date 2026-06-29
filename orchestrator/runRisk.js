const Risk = require("./riskPrioritizer");

const prioritizer = new Risk();

const tests = [

    {

        id:1,

        risk:5

    },

    {

        id:2,

        risk:10

    },

    {

        id:3,

        risk:2

    }

];

console.table(

prioritizer.prioritize(tests)

);