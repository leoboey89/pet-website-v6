import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-white/70">
      {/* Sign up banner */}
      <div className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>
              Sign <span className="highlight-word">up!</span>
            </h3>
            <p className="text-navy/60 text-sm mt-1">15% off your first order + exclusive updates.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input type="email" placeholder="Your email" className="flex-1 md:w-64 px-5 py-3 rounded-full bg-white text-navy placeholder-navy/30 text-sm focus:outline-none focus:ring-2 focus:ring-navy" />
            <button className="px-7 py-3 bg-navy text-white font-bold rounded-full text-sm hover:bg-navy/90 transition-colors">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="20" fill="#FFD100" />
                <text x="12" y="28" fontFamily="Fredoka" fontWeight="700" fontSize="22" fill="#002842">N</text>
              </svg>
              <span className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-fredoka)" }}>Notti</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-4">Premium slow-baked nutrition for your furry family.</p>
            <div className="space-y-2 text-sm text-white/30">
              <div className="flex items-center gap-2"><MapPin size={14} /><span>Kuala Lumpur, Malaysia</span></div>
              <div className="flex items-center gap-2"><Phone size={14} /><span>+60 12-345 6789</span></div>
              <div className="flex items-center gap-2"><Mail size={14} /><span>hello@nottipet.com</span></div>
            </div>
          </div>
          {[
            { title: "Shop", links: [{ l: "Dry Food", h: "/products" }, { l: "Freeze Dried", h: "/products" }, { l: "Treats", h: "/products" }, { l: "Supplements", h: "/products" }] },
            { title: "Company", links: [{ l: "Our Story", h: "#" }, { l: "Charity", h: "#" }, { l: "Blog", h: "#" }, { l: "Careers", h: "#" }] },
            { title: "Help", links: [{ l: "FAQ", h: "#" }, { l: "Shipping", h: "#" }, { l: "Returns", h: "#" }, { l: "Contact", h: "#" }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-fredoka)" }}>{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((lnk) => (
                  <li key={lnk.l}><Link href={lnk.h} className="text-sm text-white/40 hover:text-primary transition-colors">{lnk.l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/25">
        &copy; 2026 Notti Pet Food. All rights reserved.
      </div>
    </footer>
  );
}
