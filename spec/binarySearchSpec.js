const binarySearch = require("../src/binarySearch");
const { performance } = require("perf_hooks");

describe("Binary Search", () => {

    // ============================
    // PRUEBAS BÁSICAS
    // ============================

    it("Busca correctamente un número", () => {
        expect(binarySearch([1, 2, 3, 4, 5], 4)).toBe(3);
    });

    it("Encuentra el primer elemento", () => {
        expect(binarySearch([1, 2, 3, 4, 5], 1)).toBe(0);
    });

    it("Encuentra el último elemento", () => {
        expect(binarySearch([1, 2, 3, 4, 5], 5)).toBe(4);
    });

    it("Devuelve -1 cuando el elemento no existe", () => {
        expect(binarySearch([1, 2, 3, 4, 5], 10)).toBe(-1);
    });

    it("Funciona correctamente con un arreglo vacío", () => {
        expect(binarySearch([], 5)).toBe(-1);
    });

    it("Funciona correctamente con un solo elemento", () => {
        expect(binarySearch([8], 8)).toBe(0);
    });

    // ============================
    // CONTRACT TESTING
    // ============================

    it("Cumple el contrato: devuelve un índice válido", () => {

        const array = [10, 20, 30, 40, 50];

        const index = binarySearch(array, 30);

        expect(index).toBeGreaterThanOrEqual(0);
        expect(array[index]).toBe(30);

    });

    // ============================
    // PROPERTY-BASED TESTING
    // ============================

    it("Busca correctamente valores generados automáticamente", () => {

        for (let i = 0; i < 100; i++) {

            const array = [];

            for (let j = 0; j < 20; j++) {
                array.push(j);
            }

            const randomValue = Math.floor(Math.random() * 20);

            expect(binarySearch(array, randomValue))
                .toBe(array.indexOf(randomValue));

        }

    });

    // ============================
    // ANÁLISIS DE RENDIMIENTO
    // ============================

    it("Mide el tiempo de ejecución", () => {

        const data = [];

        for (let i = 0; i < 100000; i++) {
            data.push(i);
        }

        const inicio = performance.now();

        binarySearch(data, 90000);

        const fin = performance.now();

        console.log(`Tiempo de búsqueda: ${(fin - inicio).toFixed(5)} ms`);

        expect(fin).toBeGreaterThan(inicio);

    });

});