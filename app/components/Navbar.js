"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/websites", label: "Websites" },
    { href: "/contact", label: "Contact" },
    { href: "/error", label: "Shop" },
  ];

  return (
    <nav className="flex justify-between items-center py-6 px-6 md:px-10 bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50 relative">
      {/* Logo */}
      <a href="/" className="text-3xl font-extrabold tracking-tight text-purple-600">
        LizaSoka
      </a>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
        {navLinks.map(({ href, label }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <a
                href={href}
                className={`transition ${
                  isActive ? "text-purple-600 font-semibold" : "hover:text-purple-600"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? (
          <XMarkIcon className="w-8 h-8 text-gray-700" />
        ) : (
          <Bars3Icon className="w-8 h-8 text-gray-700" />
        )}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="absolute top-full left-0 w-full bg-white/90 backdrop-blur-md shadow-md flex flex-col space-y-4 p-6 md:hidden">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`block transition text-lg ${
                    isActive ? "text-purple-600 font-semibold" : "text-gray-700 hover:text-purple-600"
                  }`}
                  onClick={() => setMenuOpen(false)} // schließt Menü nach Klick
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}
