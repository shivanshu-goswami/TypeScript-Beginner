// generics and interfaces both are templates but generics make code more usable
function wrapInArray<T>(item:T):T[]{
    return [item];
}
wrapInArray("hi")
wrapInArray(42)
wrapInArray({flavour:"ginger"})

function pair<A,B>(a:A,b:B):[A,B]{
    return [a,b];
    //return [b,a] will throw error
}
//can pass any data type cause made it generic above
pair("masala",20)
pair(15,{flavour:"ginger"})

//generics with interface
interface Box<T>{
    content:T
}
const numBox:Box<number>={
     content:10
}
const stirngBox:Box<string>={
    content:"10"
}

interface APIPromise<T>{
    status:number;
    data:T
}
const res:APIPromise<{flavour:string}>={
    status:200,
    data:{flavour :"masala"}
}