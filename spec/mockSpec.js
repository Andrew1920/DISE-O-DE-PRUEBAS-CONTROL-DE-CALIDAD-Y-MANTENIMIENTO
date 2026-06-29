const UserService=require("../mock/UserService");

describe("Mock Test",()=>{

it("Debe usar spy",()=>{

const service=new UserService();

spyOn(service,"login").and.returnValue("Mock Login");

expect(service.login()).toBe("Mock Login");

});

});