"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "UK EAL", href: "#" },
  { label: "International EAL", href: "#" },
  { label: "Adult English", href: "#" },
  { label: "Free Resources", href: "#", hasDropdown: true },
  { label: "Success Stories", href: "#" },
  { label: "About Us", href: "#", hasDropdown: true },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-fa-border bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="https://flashacademy.com/app/uploads/2025/09/cropped-favicon-32x32.png"
            alt="FlashAcademy"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="text-lg font-bold tracking-tight text-fa-navy">
            FlashAcademy<sup className="text-[9px]">®</sup>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-fa-charcoal transition-colors hover:bg-gray-50 hover:text-fa-navy"
            >
              {link.label}
              {link.hasDropdown && <ChevronDown className="h-3.5 w-3.5 text-gray-400" />}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="#"
            className="rounded-full border border-fa-border px-4 py-2 text-sm font-medium text-fa-charcoal transition-colors hover:bg-gray-50"
          >
            Log In
          </Link>
          <Link
            href="#"
            className="rounded-full bg-fa-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-fa-navy/80"
          >
            See how it works
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-fa-charcoal lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-fa-border bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-fa-charcoal hover:bg-gray-50"
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-fa-border" />
            <Link href="#" className="rounded-full px-3 py-2.5 text-sm font-medium text-fa-charcoal hover:bg-gray-50">
              Log In
            </Link>
            <Link href="#" className="rounded-full bg-fa-navy px-3 py-2.5 text-center text-sm font-medium text-white">
              See how it works
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
