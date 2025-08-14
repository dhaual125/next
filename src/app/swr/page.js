"use client";
import useSWR from "swr";

const fetcher = (...args) => fetch(...args).then(res => res.json());
export default function SWRpage() {
      
    const {data,error,isLoading} = useSWR("https://jsonplaceholder.typicode.com/users",fetcher);

    if(isLoading) {
        return <div>Loading...</div>
    }
    if(error) {
        return <div>Error loading data</div>
    }

    return (
        <>
        
        <h1> SWR Example</h1>
        <ul>  {data.map(user=>(
            <li key ={user.id}>
                <h2>{user.name}</h2>
        

            </li>
        ))}</ul>
      
        
        </>
    )
}