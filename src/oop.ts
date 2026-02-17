class Chai{
    flavour:string;
    price:number

    constructor(flavour:string,price:number){
        this.flavour=flavour;
        this.price=price
    }
    //this holds the reference of current object so it will give you masalaChai with its values here
    //  constructor(flavour:string){
    //     this.flavour=flavour;
    //     console.log(this);
    // }
}

const masalaChai=new Chai("masala",20);
masalaChai.flavour="ginger"

//access modifier
class myChai{
    public flavour:string="masala"
    //accessible only within class
    private secretIngredient:string="Cardamom"
    //getter and setter
    reveal(){
        return this.secretIngredient;
    }
}

class shop{
     //accessible inside class and derived class
    protected shopName="ChaiCorner"
}
class Branch extends shop{ //object of branch will have access of this shopname
    getName(){
        return this.shopName;
    }
}

class Wallet{
    //this is another way of declaring private
    #balance=100

    getBalance(){
        return this.#balance;
    }
}
const w=new Wallet()

class Cup{
    readonly capacity:number=250
    //readonly value so once assigned(here in constructor) cant be changed
    constructor(capacity:number){
        this.capacity=capacity;
    }
}
//getters and setter
class ModernChai{
    private _sugar=2

    get sugar(){
        return this._sugar;
    }
    set sugar(value:number){
        if(value>5) throw new Error("too sweet");
        this._sugar=value
    }
}
const c= new ModernChai()
c.sugar=3 //note this is not variable _sugar, this is sugar set method called and '3' value is passed

//static 
class EkChai{
    static shopName="Caffee"

    constructor(public flavour:string){}
}
console.log(EkChai.shopName); //this is how static members are accessed through class name

//abstraction
abstract class Drink{
    abstract make():void
}
class MyChai extends Drink{
    make(){
        console.log("Brewing Chai");
    }
}

//composition : used in place of inheritence sometimes
class Heater{
    heat(){}
}
class ChaiMaker{
    constructor(private heater:Heater){}
    //now we can use heater throughout this class and through 'this.' method can access its properties and functions
    make(){
        this.heater.heat
    }
}