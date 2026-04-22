"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";

const nav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products", children: [
    { label: "Dry Food", href: "/products?category=dry-food" },
    { label: "Freeze Dried", href: "/products?category=freeze-dried" },
    { label: "Treats", href: "/products?category=treats" },
    { label: "Supplements", href: "/products?category=supplements" },
  ]},
  { label: "Our Story", href: "#story" },
  { label: "Charity", href: "#charity" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [shopDrop, setShopDrop] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F6F4F1]/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <svg width="36" height="36" viewBox="0 0 40 40" fill="none" className="group-hover:scale-110 transition-transform">
              <circle cx="20" cy="20" r="20" fill="#FFD100" />
              <text x="12" y="28" fontFamily="Fredoka" fontWeight="700" fontSize="22" fill="#002842">N</text>
            </svg>
            <span className="text-xl font-bold text-navy hidden sm:block" style={{ fontFamily: "var(--font-fredoka)" }}>
              Notti
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className="relative" onMouseEnter={() => setShopDrop(true)} onMouseLeave={() => setShopDrop(false)}>
                  <Link href={item.href} className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-navy hover:bg-primary/20 rounded-full transition-colors">
                    {item.label} <ChevronDown size={14} />
                  </Link>
                  {shopDrop && (
                    <div className="absolute top-full left-0 pt-2 anim-fade-up" style={{ animationDuration: "0.2s" }}>
                      <div className="bg-white rounded-2xl shadow-xl py-2 min-w-[200px] border border-border">
                        {item.children.map((c) => (
                          <Link key={c.label} href={c.href} className="block px-5 py-3 text-sm text-navy hover:bg-lavender font-medium transition-colors">{c.label}</Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} href={item.href} className="px-4 py-2 text-sm font-medium text-navy hover:bg-primary/20 rounded-full transition-colors">
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button className="p-2.5 text-navy hover:text-blue transition-colors hidden sm:block"><Search size={20} /></button>
            <button className="p-2.5 text-navy hover:text-blue transition-colors"><Heart size={20} /></button>
            <button className="p-2.5 text-navy hover:text-blue transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-primary text-navy text-[10px] rounded-full flex items-center justify-center font-bold">0</span>
            </button>
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2.5 text-navy ml-1">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <div className="lg:hidden bg-white border-t border-border anim-fade-up" style={{ animationDuration: "0.25s" }}>
          <nav className="px-6 py-5 space-y-2">
            {nav.map((item) => (
              <div key={item.label}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-navy">{item.label}</Link>
                {item.children?.map((c) => (
                  <Link key={c.label} href={c.href} onClick={() => setOpen(false)} className="block py-2 pl-4 text-sm text-muted">{c.label}</Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
