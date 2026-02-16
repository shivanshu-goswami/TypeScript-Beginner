function getChai(kind: string | number){
    if(typeof kind=="string"){
         //here it is guranteed that kind is string
        return `Making ${kind} chai...`;
    }
    //here it is sure that kind wasn't string otherwise would have got returned above and 
    // suggestion of function in below line will be of number and this narrowing of type is known as typeNarrowing
    return `Chai oder: ${kind}`;
}

function serveChai(msg?:string){
    if(msg){
        return `Serving ${msg}`;
    }
    return `Serving default masala chai`;
}

function orderChai(size: "small" | "medium" | "large" | number){
    if(size=="small"){
        return `small cutting chai...`;
    }
    if(size=="medium" || size=="large"){
        return `make extra chai`;
    }
    return `chai order #${size}`;
}


class kulhadChai{
    serve(){
        return `Serving kulhad chai`;
    }
}

class Cutting{
    serve(){
        return `Serving cutting chai`;
    }
}

function serve(chai: kulhadChai | Cutting){
    if(chai instanceof kulhadChai){
        return chai.serve();
    }
}

//defining our custom types
type ChaiOrder={
    type:string
    sugar:number
}

function isChaiOrder(obj:any):obj is ChaiOrder{
    return(
    obj==="object" && obj!=null &&
    typeof obj.type==="string" &&
    typeof obj.sugar==="number"
    )
}

function serveOrder(item:ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai: ${item}`;
}

//our custom types defining
type MasalaChai={type:"masala";spicelevel:number};
type GingerChai={type:"ginger";amount:number};
type ElaichiChai={type:"elaichi";aroma:number};

type Chai= MasalaChai | GingerChai | ElaichiChai;

function MakeChai(order:Chai){
    switch(order.type){
        case "masala":
            return `Masala chai`;
            break;
        case "elaichi":
            return `elaichi chai`;
            break;
        case "ginger":
            return `ginger chai`;
            break;
    }
}

function brew(order: MasalaChai | GingerChai){
    if("spicelevel" in order){
        //it confirms that is is masalachai as spicelevel is only in masala chai
    }
}

//unknwon means: jab value andar aarhi hai inside function, that time its type and value is unknow
//but as soon as it leaves function i.e, returned value or you try to access or assign its properties then 
// its datatype must be informed first


//function isStringArray(arr:unknown):arr is string[]{
    
//}