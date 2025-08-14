// import { usePathname } from "next/navigation";   
import Link from "next/link";

const Navbar = () => {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "10px", backgroundColor: "#000000ff" }}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/booking">Booking</Link>
        <Link href="/booking/flight">Flight Booking</Link>
        <Link href="/booking/bus">Bus Booking</Link>
        <Link href="/wireframe">Wireframe-Blog</Link>
         <Link href="/params">params</Link>
         <Link href="/isr">ISR</Link>
          <Link href="/swr">SWR</Link>
          <Link href="/isr-swr-combo">ISR-SWR-Combo</Link>
        {/* <Link href="/booking/bus">Bus Booking</Link>
        <Link href="/booking/bus">Bus Booking</Link> */}
        
    </div>
  )
}

export default Navbar