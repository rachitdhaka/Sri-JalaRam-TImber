"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu as MenuIcon, X as XIcon } from "lucide-react";
import about from "../About/page";
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/Gallery" },
    { name: "About Us", path: "/About" },
    { name: "Contact Us", path: "/Contact" },
  ];

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-3" : "bg-white/90 py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <span className="text-xl md:text-2xl font-bold text-[#8B4513]">
            Sri Jalaram Timber
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`text-sm font-medium transition-colors hover:text-[#8B4513] ${
                pathname === link.path ? "text-[#8B4513]" : "text-gray-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/Download"
            className="px-4 py-2 rounded-md bg-[#8B4513] text-white text-sm font-medium transition-colors hover:bg-[#6b350f]"
          >
            Download Catalogue
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 hover:text-[#8B4513] focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white p-4 shadow-lg">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#8B4513] ${
                  pathname === link.path ? "text-[#8B4513]" : "text-gray-700"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/download"
              className="px-4 py-2 rounded-md bg-[#8B4513] text-white text-sm font-medium transition-colors hover:bg-[#6b350f] inline-block"
              onClick={() => setIsMenuOpen(false)}
            >
              Download Catalogue
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
