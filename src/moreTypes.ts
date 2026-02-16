let response:any="42";
//forcefully we are making it to believe that response is string through (response as string)
let numericLength:number=(response as string).length

type Book={
    name:string;
};

let bookString='{"name":"who moved my cheese"}';
let bookObject=JSON.parse(bookString) as Book

//now using .bookObject will give me suggestion of name property
console.log(bookObject);

const inputElement=document.getElementById("username") as HTMLInputElement;

let value:any
value="chai"
value=[1,2,3]
value=2.5
//no error but when you will run code then you will see error
value.toUpperCase()

//but for unknown we can do direct uppercase 
let newValue:unknown
newValue="chai"
newValue=[1,2,3]
newValue=2.5
//now this gives error in IDE only
//newValue.toUpperCase()
if(typeof newValue==="string"){
    newValue.toUpperCase();
}

try{

}catch(error){
    if(error instanceof Error){
        console.log(error.message);
    }
    console.log("Error",error);
}

const data:unknown="chai aur code"
const strData:string= data as string //forcefully told that  consider data as string though its type was unknown above

type Role="admin" | "user"

function redirectBasedOnRole(role:Role):void{
    if(role==="admin"){
        console.log("Redirecting to admin dashboard");
        return
    }
    if(role==="user"){
        console.log("Redirecting to user dashboard");
        return
    }
    //hover on this role and you will see role:never means it shouldnt be here cause we have
    //considered all the cases of role above so nothing is left here, if we add one more role as
    //superadmin in above type Role then here in line 60 default role:superadmin when you hover
    role;
}

//these functions never return and run in endless loop using never datatype
function neverReturn():never{
    while(true){}
}