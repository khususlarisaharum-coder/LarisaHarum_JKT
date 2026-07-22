"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const menus = [
  {
    name: "Beranda",
    href: "/",
  },
  {
    name: "Produk",
    href: "/products",
  },
  {
    name: "Tentang",
    href: "/#tentang",
  },
  {
    name: "FAQ",
    href: "/#faq",
  },
  {
    name: "Kontak",
    href: "/#kontak",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity duration-300 hover:opacity-90"
        >
          <Image
            src="/logo.jpeg"
            alt="Logo Larisa Store"
            width={52}
            height={52}
            priority
            className="rounded-full object-cover"
          />

          <div>
            <span className="block text-lg font-bold text-gray-900 md:text-xl">
              Larisa Harum Store
            </span>

            <p className="text-xs text-gray-500 md:text-sm">
              Parfum & Buhur Premium
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {menus.map((menu) => (
            <Link
              key={menu.name}
              href={menu.href}
              className="font-medium text-gray-700 transition duration-300 hover:text-emerald-700"
            >
              {menu.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Button */}
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pesan produk melalui WhatsApp"
          className="hidden rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-lg lg:inline-flex"
        >
          Pesan Sekarang
        </a>

        {/* Mobile Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="rounded-lg p-2 transition hover:bg-gray-100 lg:hidden"
        >
          {isOpen ? (
            <X className="h-7 w-7 text-gray-900" />
          ) : (
            <Menu className="h-7 w-7 text-gray-900" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-gray-200 bg-white lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {menus.map((menu) => (
              <Link
                key={menu.name}
                href={menu.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-4 py-3 font-medium text-gray-700 transition duration-300 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {menu.name}
              </Link>
            ))}

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pesan produk melalui WhatsApp"
              className="mt-4 rounded-xl bg-emerald-600 px-5 py-3 text-center font-semibold text-white transition-all duration-300 hover:bg-emerald-700"
            >
              Pesan Sekarang
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}