const chaiFlavours:string[]=["masala","ginger"]
const price:number[]=[5,10]
const rating:Array<number>=[4.5,5.5]

//array of objects
type Chai={
    name:string;
    price:number
}
const menu:Chai[]=[
    {name:"masala",price:10},
    {name:"ginger",price:15}
]
//readonlyarray
const cities:readonly string[]=["Delhi","Jaipur"]
//cities.push("UP") throws error as array is readonly

//multi dimension arrays
const table:number[][]=[
    [1,2,3],
    [4,5,6]
]

//tuples -same as array
let chaiTuple:[string,number];
chaiTuple=["hello",20];
//chaiTuple=[20,"hi"] will throw error as we need input or updation in same order i.e, string then number

//optional tuple ->boolean is optional to add
let userInfo:[string,number,boolean?]
userInfo=["shivanshu",10]
userInfo=["shivanshu",10,true]

///readonly tuple
const location:readonly [number,number]=[4.5,5.6]

//named tuples
const chaiItems:[name:string,price:number]=["masala",25]

//enums-restrict choices
enum CupSize{
    SMALL,
    MEDIUM,
    LARGE
}
//CupSize. will show you only 3 options i.e, small,medium and large
const size=CupSize.LARGE;

enum Status{
    PENDING=100,
    SERVED, //BY DEFAULT IT WILL TAKE 101 VALUE
    CANCELLED //BY DEFAULT IT WILL TAKE 102 VALUE
}

enum ChaiType{
    MASALA="masala",
    GINGER="ginger"
}
function makechai(type:ChaiType){
    console.log(`Making ${type} chai`)
}
makechai(ChaiType.GINGER); //works and we dont have to specifically pass value from our side
//makechai("masala") will throw error

//this works but aint a standard practice, generally we have single data type in one enum
enum RandomEnum{
    ID=1,
    NAME="shivanshu"
}

//constant enums
const enum Sugar{
    LOW=1,
    MEDIUM=2,
    HIGH=3
}
//cant change value now
const s=Sugar.HIGH;

//this is considered a flaw in tuple cause at the end tuple is nothing but an array so items can be pushed
let t:[string,number]=["hi",2]
t.push("hello")
