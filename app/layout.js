import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Montserrat } from "next/font/google";
import ToastLoc from "@/components/toastloc/ToastLoc";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.className}>
      <body>
        <Navbar />
        <ToastLoc />
        {children}
        <Footer />
      </body>
    </html>
  );
}
