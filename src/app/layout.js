import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Easethehire",
  description: "Enterprise-grade recruitment platform",
  icons: {
    icon: "/interview.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
