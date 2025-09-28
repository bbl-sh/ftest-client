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
    <html lang="en" className="h-full">
      <body className="h-full bg-white antialiased">
        <div className="min-h-screen flex flex-col bg-white">
          <Navbar />
          {/* if fixed, add padding-top on main below */}
          <main className="flex-1 pt-24 bg-white">{children}</main>
          {/* optional footer to keep bottom white even on very short pages */}
          <footer className="bg-white" />
        </div>
      </body>
    </html>
  );
}
