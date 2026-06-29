class CombinatorialGenerator {

    constructor(parameters) {
        this.parameters = parameters;
    }

    generate() {

        const keys = Object.keys(this.parameters);

        const result = [];

        const build = (index, current) => {

            if (index === keys.length) {

                result.push({ ...current });

                return;

            }

            const key = keys[index];

            for (const value of this.parameters[key]) {

                current[key] = value;

                build(index + 1, current);

            }

        };

        build(0, {});

        return result;

    }

}

module.exports = CombinatorialGenerator;