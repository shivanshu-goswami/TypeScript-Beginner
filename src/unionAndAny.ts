let subs: number|string ="1M";
let apiRequestStatus:'pending'|'success'|'error'='pending';
//apiRequestStatus='done' will throw error cause only these 3 values defined above can be assigned

let airlineSeat:'aisle'|'window'|'middle'='aisle'
airlineSeat='aisle'

const orders=['12','20','28','42']
let currentOrder:string|undefined; //if not given these annotaion then it will pick 'any' by default so try to avoid 'any' annotation
for(let order of orders){
    if(order==="28"){
        currentOrder=order;
        break;
    }
    currentOrder="11";
}
console.log(currentOrder); //if flow doesnt enter loop then "current order is used before assigned" error will pop up so avoid it by giving "undefined" annotation during declaration