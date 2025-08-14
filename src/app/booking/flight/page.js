import Link from "next/link"

function page() {
  return (
    <>
      <div> Flight Booking</div>
      <Link href="/booking/flight/air India">Air India</Link><br />
      <Link href="/booking/flight/Indigo">Indigo</Link><br />
      <Link href="/booking/flight/Spice Get">Spice Get</Link><br />
    </>
  )
}

export default page 