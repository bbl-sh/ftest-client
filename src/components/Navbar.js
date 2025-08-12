"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/interview", label: "Interview" },
    { href: "/code", label: "Code" },
    { href: "/result", label: "Result" },
  ];

  const LinkItem = ({ href, label }) => (
    <Link
      href={href}
      className="group relative inline-flex items-center text-sm font-medium text-gray-700
                 transition-colors hover:text-blue-600"
    >
      {label}
      {/* animated underline */}
      <span
        className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-gradient-to-r from-cyan-500 to-blue-600
                   transition-all duration-300 group-hover:w-full"
      />
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        {/* ── Logo ───────────────────────────── */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="grid h-8 w-8 place-items-center rounded-lg">
            <Image
              src="/interview.svg"
              alt="Logo"
              width={35}
              height={50}
              className="text-white"
            />
          </div>
          <span className="text-lg font-semibold text-gray-800">
            Ease the hire
          </span>
        </Link>

        {/* ── Desktop Nav ────────────────────── */}
        <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <LinkItem key={item.href} {...item} />
          ))}

          {/* divider */}
          <span className="h-6 w-px bg-slate-300/60" />

          <LinkItem href="/login" label="Sign In" />

          <Link
            href="/get-started"
            className="rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2 text-sm font-semibold
                       text-white shadow-md transition hover:brightness-110 focus-visible:outline-none
                       focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Free Trial
          </Link>
        </nav>

        {/* ── Mobile Toggle ─────────────────── */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 hover:text-blue-600 focus:outline-none"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* ── Mobile Menu ─────────────────────── */}
      {open && (
        <div className="md:hidden border-t border-slate-200/60 bg-white/90 backdrop-blur-sm">
          <div className="container mx-auto flex flex-col space-y-5 px-6 py-6">
            {[...navItems, { href: "/login", label: "Sign In" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/get-started"
              className="rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 py-3 text-center text-sm font-semibold
                         text-white shadow-md transition hover:brightness-110"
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
