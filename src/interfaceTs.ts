type chaiOrder={
    type:string;
    sugar:number;
    strong:boolean
}

//we can write it as makeChai(order:{type:string; sugar:number; strong:boolean}) but since we are
//using it in more than one function we can define it seperately and can pass it below just by using names
function makeChai(order:chaiOrder){
    console.log(order);
}

function serveChai(order:chaiOrder){
    console.log(order);
}

//instead of type you can write interface too and remove '=' sign and it will work
type TeaRecipe={
    water:number;
    milk:number
}

class MasalaChai implements TeaRecipe{
    water=100;
    milk=50;
}
//these hardcoded values cant be directly implemented in class
//type CupSize= "small" | "large";

//so make them this way to do so
interface CupSize{
    size:"small" | "large"
}
class Chai implements CupSize{
    size:"small"|"large"="large"
}

//same issue with this also, declaring type in this way cant be implemented
// type response={ok:true}|{ok:false}
// class myRes implements response{
//     ok:boolean=true;
// }


//union as seen before and such type are known as "literal" types
type TeaType="masala"|"lemon"|"ginger"
function orderChai(t:TeaType){
    console.log(t);
}

//intersection so now masalaChai will have both properties
type baseChai={teaLeaves:number}
type Extra={masala:number}

type masalaChai=baseChai & Extra

//now here if you dont initialise both tealeaves and masala, it will throw error
const cup:masalaChai={
    teaLeaves:2,
    masala:10
}


type User={
    username:string
    //optional value so if not initialised then also ok
    bio?:string
}
const u1:User={
    username:"shivanshu"
}

const u2:User={
    username:"shivanshu",
    bio:"hello"
}

//readonly
type Config={
    readonly appName:string
    version:number
}

const obj:Config={
    appName:"freeFire",
    version:2
}
//now this will give error cause in type we have defined appName as readonly so once initialised its
//value cant be changed
//obj.appName="pubg"