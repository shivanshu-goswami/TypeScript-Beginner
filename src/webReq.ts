import axios from "axios"
import type { AxiosResponse } from "axios";

interface Todo{
    userId:number;
    Id:number;
    title:string;
    completed:boolean
}

const fetchData=async()=>{
    try{
        const res:AxiosResponse<Todo>=await axios.get("https://example.com/data");
        console.log(res.data)
    }catch(error:any){
        if(axios.isAxiosError(error)){
            console.log("Axios Error",error.message);
            if(error.response){
                console.log(error.response.status);
            }
        }
    }
};

axios.get("https://example.com/data")
.then(response=>{
    console.log(response.data)
})

//how to include types of some library commands
//npm i some-library [for installing]
//npm i -D @types/some-library
//or make a folder some-library.d.ts and add all type files in this folder if mentioned in those library site online