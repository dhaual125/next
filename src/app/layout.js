import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";
import Navbar from "@/components/Navbar";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* <Navbar/> */}
        {/* <ThemeToggle/> */}
        {children}
      </body>
    </html>
  );
}
