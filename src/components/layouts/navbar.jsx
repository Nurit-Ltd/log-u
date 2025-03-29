"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/data/nav.links";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = "/"; 

  return (
    <nav className="py-3 z-50 w-full fixed top-0 left-0 backdrop-blur-2xl transition-transform duration-300 border-b border-[#081834]">
      <div className="container_fluid flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="logo">
          <Image src="/logo.svg" alt="logo" width={48} height={48} />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-4 xl:gap-x-8 uppercase">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "nav_links relative group overflow-hidden h-7", 
                  pathname === href ? "text-primary" : "text-foreground"
                )}
              >
                <div className=" absolute top-0 transition-transform duration-300 group-hover:translate-y-8">
                  {label}
                </div>
                <div className=" absolute -top-6 transition-transform duration-300 group-hover:translate-y-6">
                  {label}
                </div>
              </Link>
            ))}
          </ul>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden">
            <ul className="flex flex-col items-center gap-4 py-4 uppercase">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-gray-800"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
