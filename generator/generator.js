function generateTest(object){

Object.keys(object).forEach(key=>{

console.log(

`expect(obj.${key}).toBeDefined();`

);

});

}

module.exports=generateTest;