"use client"

import useSWR from 'swr';

const fetcher = (...args)=> fetch(...args).then(res => res.json());

export default function UserClient({initialData}) {

    const {data,error,isLoading} = useSWR("https://jsonplaceholder.typicode.com/users",fetcher,{fallbackData: initialData});

    if(isLoading) {
        return <div>Loading...</div>
    }
    if(error) {
        return <div>Error loading data</div>
    }
    
    return (
        <>
        
        <h2> ISR-SWR-Combo</h2>
        <ul>
            {data.map(user=>(
                <li key={user.id}>
                    {user.name}
                </li>
            ))}

        </ul>
        <small> initial data </small>
        </>
    )
}