const Spy=require("../mock/customSpy");

describe("Custom Spy",()=>{

it("Cuenta llamadas",()=>{

const spy=new Spy();

spy.invoke("GET");

spy.invoke("POST");

expect(spy.calls.length).toBe(2);

});

});