//normal object declaration in js
const chai={
    name:"shivanshu",
    price:10,
    isHot:true
}
//declaring object types in ts
let tea:{
    name:string;
    price:number;
    isHot:boolean
}
tea={
    name:"shivanshu",
    price:25,
    isHot:true
}

// type ke aliast objects
type Tea={
    name:string;
    price:number;
    ingredients:string[]
}
const adrakChai:Tea={
    name:"Ginger Tea",
    price:10,
    ingredients:["milk","sugar","tealeaves","ginger"]
}

//duck typing
type Cup={size:string}
let smallCup={size:"500ml"}
let bigCup={size:"1000ml",material:"steel"}
//this wont give error cause smallCup requirement(i.e, size) is satisfied and add on requirement(material) dont affect smallcup
smallCup=bigCup

type Brew={brewTime:number}
const coffee={brewTime:5,beans:"Arabica"}
const chaiBrew:Brew=coffee


//we need semicolons in type objects and not string
type user={
    username:string;
    password:string
}
const u:user={
    username:"shivanshu",
    password:"123"
}

//data types split out
type Item={name:string,quantity:number}
type Address={street:string,pin:number}

type Order={
    id:number;
    //array cause multiple item objects can be there
    items:Item[];
    address:Address
}
//partial
type Chai={
    name:string;
    price:number;
    isHot:boolean
}
//this partial makes all property of chai optional
const updateChai=(updates:Partial<Chai>)=>{
    console.log("updating chai with ",updates);
}
updateChai({price:25})
updateChai({isHot:true})
updateChai({}) //this is the problem that we can even send empty object

//required
type ChaiOrder={
    name?:string;
    quantity?:number
}
//required makes all the properties compulsory in chaiorder no matter if they are declared optional there
const placeOrder=(order:Required<ChaiOrder>)=>{
    console.log(order);
}

placeOrder({name:"ginger tea",quantity:2})

//pick
type myChai={
    name:string;
    price:number;
    isHot:boolean;
    ingredients:string[]
}
//pick selects datatype but we can pick that we have use of these properties only
type BasicChaiInfo=Pick<myChai,"name"|"price">;
const chaiInfo:BasicChaiInfo={
    name:"Masala Tea",
    price:10
}

//omit
type ChaiNew={
    name:string;
    price:number;
    isHot:boolean;
    secretingredients:string
}
//now we can omit secretingredient properties in any object with datatype as publicChai
type publicChai=Omit<ChaiNew,"secretingredients">;
