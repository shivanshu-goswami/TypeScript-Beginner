function makeChai(type:string,cups:number){
    console.log(`Making ${cups} cups of ${type}`);
}
makeChai("masala",5);

//this defines what type should be of return and if violated then it will throw error
function getPrice():number{
    return 10;
}

//tells nothing to be returned otherwise will throw error
function logChai():void{
    console.log("hi");
}
//tells type is optional and if it came then it will be of type string
//if multiple parameters in function them place these optional value at the end
function order(type?:string){

}
//2nd way of declaring optional, if given ok otherwise will pick default value
//if multiple parameters in function them place these optional value at the end
function orderChai(type:string="masala"){

}

//it takes parameter as type object but return type is defined as number so can only return numeric value
function createChai(order:{
    type:string;
    sugar:number;
    size: "medium"|"large"
}):number{
    return 4
}