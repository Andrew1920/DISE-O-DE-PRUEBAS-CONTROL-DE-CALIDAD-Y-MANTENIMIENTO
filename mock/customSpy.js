class CustomSpy{

constructor(){

this.calls=[];

}

invoke(arg){

this.calls.push(arg);

}

}

module.exports=CustomSpy;