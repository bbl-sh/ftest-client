"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

// To use this component, pass a user object as a prop.
// If the user object exists, it shows Dashboard/Logout.
// If it's null or undefined, it shows Sign In/Free Trial.
// Example: <Navbar user={{ username: "Alex" }} /> or <Navbar user={null} />
export default function Navbar({ user }) {
  const [open, setOpen] = useState(false);

  // Updated navItems to match the Svelte component
  const navItems = [
    { href: "/tests", label: "Tests" },
    { href: "/interview", label: "Interview" },
    { href: "/result", label: "Result" },
  ];

  // Placeholder function for logout logic
  const handleLogout = () => {
    // In a real app, you'd handle logout logic here
    console.log("Logging out...");
    // For example, redirecting with Next.js router
    // router.push('/logout');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg">
      <nav
        className="flex items-center justify-between px-6 py-4 lg:px-8"
        aria-label="Global"
      >
        {/* ── Logo ─────────────────────────────────── */}
        <div className="flex items-center">
          <Link
            href="/"
            className="group flex items-center gap-3 transition-all duration-300 hover:scale-105"
          >
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 p-1 shadow-sm">
              <Image
                src="/interview.svg"
                alt="Logo"
                width={35}
                height={50}
                className="transition-all duration-300 group-hover:scale-110"
              />
            </div>
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 bg-clip-text text-xl font-bold text-transparent">
              Ease the hire
            </span>
          </Link>
        </div>

        {/* ── Desktop Nav Links ────────────────────── */}
        <div className="hidden items-center gap-3 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex min-h-[44px] items-center rounded-xl border border-gray-200/60 bg-white/60 px-5 py-2.5 text-sm font-semibold text-gray-700 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-gray-300/60 hover:bg-gray-50/80 hover:text-gray-900 hover:shadow-sm"
            >
              <span className="relative z-10 transition-all duration-300 group-hover:text-blue-700">
                {item.label}
              </span>
            </Link>
          ))}
        </div>

        {/* ── Auth Section (Desktop) ───────────────── */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard"
            className="flex min-h-[44px] items-center rounded-xl border border-gray-200/60 bg-white/60 px-5 py-2.5 text-sm font-semibold text-gray-700 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-gray-300/60 hover:bg-gray-50/80 hover:text-gray-900 hover:shadow-sm"
          >
            user
          </Link>
          <button
            onClick={handleLogout}
            className="group relative flex min-h-[44px] items-center justify-center overflow-hidden rounded-xl bg-blue-900 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">Logout</span>
          </button>
        </div>

        {/* ── Mobile Toggle ────────────────────────── */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-gray-600 transition-all duration-200 hover:bg-gray-100/80 hover:text-gray-900 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* ── Mobile Menu ────────────────────────────── */}
      {open && (
        <div className="border-t border-gray-200/60 bg-white/90 shadow-sm backdrop-blur-lg md:hidden">
          <div className="container mx-auto flex flex-col space-y-4 px-6 py-6">
            {[...navItems, { href: "/login", label: "Sign In" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-lg border border-gray-200/60 bg-white/60 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-sm transition-all duration-200 hover:border-gray-300/60 hover:bg-blue-50/70 hover:text-blue-700 hover:shadow-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
                {/* Mobile hover indicator */}
                <div className="absolute top-1/2 left-2 h-0 w-1 -translate-y-1/2 rounded-r-full bg-blue-600 transition-all duration-200 group-hover:h-4"></div>
              </Link>
            ))}

            <Link
              href="/get-started"
              className="mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-center text-sm font-semibold text-white shadow-md transition-all duration-300 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg"
              onClick={() => setOpen(false)}
            >
              Free Trial
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
