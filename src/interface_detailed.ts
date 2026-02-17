interface Chai{ //similar as type
    flavour:string;
    price:number;
    milk?:boolean
}
const masala:Chai={
    flavour:"masala",
    price:30
}

interface Shop{
    readonly id:number;
    name:string
}

const s:Shop={id:1,name:"Caffe"}
//s.id=2 will throw error as id is readonly property

interface DiscountCalculator{
    (price:number):number
}
const d : DiscountCalculator = (p) => p*0.5

interface TeaMachine{
    start():void;
    stop():void
}
//necessary to define declared methods in TeaMachine otherwise will throw error
const machine:TeaMachine={
    start(){
        console.log("start")
    },
    stop(){
        console.log("stop")
    }
}

//index signatures
interface ChaiRatings{
    [flavour:string]:number
}
const ratings:ChaiRatings={
    masala:4.5,
    ginger:4.2
}

//merge feature in interface
interface User{
    name:string
}
interface User{
    age:number
}
const u:User={
    //if you dont initialise any one of them it will throw error cause internally it behave as
    //both User interface got merge
    name:"shivanshu",
    age:22
}

//extend intefaces
interface A{a:string}
interface B{b:string}
//merged
interface C extends A,B{}