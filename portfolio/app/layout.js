import "./globals.css";
import "./extras.css";
import "./case-study.css";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
const bodoniModa = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-editorial", display: "swap" });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });
export const metadata = { title: "Rebecca Mansjhur — Product Designer", description: "Junior product designer with a software engineering background." };
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodoniModa.variable} ${instrumentSans.variable}`}><body className={`${bodoniModa.variable} ${instrumentSans.variable}`}>
      <noscript><style>{`.reveal, .fade-late, .line > span { opacity: 1; transform: none; animation: none; }`}</style></noscript>
      <Nav /><main>{children}</main><Footer />
    </body></html>
  );
}
