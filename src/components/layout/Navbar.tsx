
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Logo from "@/components/layout/Logo";


const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
             className="text-sm font-medium text-gray-600 transition-all duration-300 ease-out hover:-translate-y-1 hover:text-blue-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="/login" variant="secondary">
            Login
          </Button>

          <Button href="/signup">
            Get Started
          </Button>
        </div>

        <div className="md:hidden">
          <Button
            variant="secondary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="!h-10 !w-10 !p-0"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </Button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
              <Button
                href="/login"
                variant="secondary"
                className="w-full"
              >
                Login
              </Button>

              <Button
                href="/signup"
                className="w-full"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
