class RiskPrioritizer {

    prioritize(testCases) {

        return testCases.sort((a, b) => {

            return b.risk - a.risk;

        });

    }

}

module.exports = RiskPrioritizer;