/* eslint-disable react-hooks/rules-of-hooks */
"use client"
import { useParams,useRouter } from "next/navigation";
import Link from "next/link"
const page = () => {
  const {slug} = useParams();
  const router = useRouter()
  return (
    <>
    <h3>Dynamic Routing </h3>
    <h2>Flight number : {slug}</h2> 
    {/* <Link href = "/booking/flight">Go Back</Link> */}
    <button onClick={() => router.push(" /booking/flight")}>Go Back</button>
    </>
  )
}

export default page