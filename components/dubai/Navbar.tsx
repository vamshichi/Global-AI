"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { useRegistrationModal } from "./RegistrationModalProvider";
// import { Button } from "../ui/button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Why Dubai", href: "#why-dubai" },
  { name: "Our Mission", href: "#mission" },
  { name: "Who Attends", href: "#who-attends" },
  { name: "Speakers", href: "#speakers" },
  { name: "Sponsors", href: "#sponsors" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
   const { openRegistration } = useRegistrationModal();

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#071426]/95 backdrop-blur-md border-b border-white/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link href="#home" className="text-xl font-bold tracking-wide text-white">
          <Image src="/dubai/dubai-logo.png" alt="AI GRCS Summit Dubai 2027" width={100} height={30} />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/80 transition hover:text-[#D6B36A]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openRegistration("sponsor")}
          className="hidden lg:inline-flex rounded-md bg-[#D6B36A] px-5 py-3 text-sm font-semibold text-[#071426] transition hover:bg-white"
        >
          Become a Sponsor
        </button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white text-2xl"
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#071426] px-6 py-5">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-white/80 hover:text-[#D6B36A]"
              >
                {link.name}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                openRegistration("sponsor");
                setMenuOpen(false);
              }}
              className="rounded-md bg-[#D6B36A] px-5 py-3 text-center font-semibold text-[#071426]"
            >
              Become a Sponsor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}