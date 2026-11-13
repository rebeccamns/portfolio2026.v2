import "./globals.css";
import "./extras.css";
import "./case-study.css";
import { Bodoni_Moda } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
const bodoniModa = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-editorial", display: "swap" });
export const metadata = { title: "Rebecca Mansjhur — Product Designer", description: "Junior product designer with a software engineering background." };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body className={bodoniModa.variable}>
      <Nav /><main>{children}</main><Footer />
    </body></html>
  );
}
