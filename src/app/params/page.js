"use client"

import { usePathname, useSearchParams,useRouter } from "next/navigation"

export default function page () {

    const  pathname = usePathname();
    const searchParams = new useSearchParams();

    const name = searchParams.get("name") || "Guest";
    const color = searchParams.get("color") || "blue";
    const router = useRouter();

    function updatedQueryParams(key,value) {
        const params = new URLSearchParams(searchParams.toString());
        console.log(params,"inside-fun");
        console.log(key, value);
        params.set(key,value);

        //push the new URL without refreshing the page
        router.push(`${pathname}?${params.toString()}`);
    }

    return (
        <>

        <h1>{pathname}</h1>
        <br/>
        <p style={{color}}> Hello {name}</p>

        <div>
            <button onClick={() => updatedQueryParams("name","dhaual") }>set name to dhaual</button><br/>
              <button onClick={() => updatedQueryParams("name","dhraval") }>set name to dhraval</button><br/>
                <button onClick={() => updatedQueryParams("color","brown") } >set name to brown</button><br/>
                  <button onClick={() => updatedQueryParams("color","skyblue") }>set name to skyblue</button><br/>  
        </div>
        </>
    )
}