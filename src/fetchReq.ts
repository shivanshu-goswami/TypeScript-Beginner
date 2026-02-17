interface Todo{
    userId:number;
    Id:number;
    title:string;
    completed:boolean
}

const fetchData=async()=>{
    try{
        const res=await fetch("https://example.com/data");
        if(!res.ok){
            throw new Error(`HTTP Error ${res.status}`)
        }
        const data : Todo= await res.json();
    }catch(error:any){
       
    }
};