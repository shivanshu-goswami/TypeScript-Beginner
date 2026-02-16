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

type TeaRecipe={
    water:number;
    milk:number
}

class MasalaChai implements TeaRecipe{
    water=100;
    milk=50;
}