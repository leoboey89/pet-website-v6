"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Heart, ShoppingBag, Truck, RotateCcw, Shield, Check, ChevronDown, ChevronRight,
  Gift, Tag, Minus, Plus, FlameKindling, Beef, Dna, Leaf,
  FileText, Beaker, UtensilsCrossed, Wheat,
  type LucideIcon,
} from "lucide-react";
import { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

function Accordion({ title, icon: Icon, children, open: init = false }: {
  title: string; icon: LucideIcon; children: React.ReactNode; open?: boolean;
}) {
  const [open, setOpen] = useState(init);
  return (
    <div className={`rounded-2xl mb-3 overflow-hidden transition-all ${open ? "bg-white shadow-sm" : "bg-lavender/30 hover:bg-lavender/50"}`}>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-3 w-full px-5 py-4 text-left">
        <div className={`w-9 h-9 squircle flex items-center justify-center flex-shrink-0 ${open ? "bg-blue/10" : "bg-white"}`}>
          <Icon size={18} className={open ? "text-blue" : "text-muted"} />
        </div>
        <span className={`font-bold flex-1 text-sm ${open ? "text-blue" : "text-navy"}`} style={{ fontFamily: "var(--font-fredoka)" }}>{title}</span>
        <ChevronDown size={18} className={`text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 anim-fade-up" style={{ animationDuration: "0.25s" }}>{children}</div>}
    </div>
  );
}

export function ProductDetailClient({ product, relatedProducts, frequentlyBought }: {
  product: Product; relatedProducts: Product[]; frequentlyBought: Product[];
}) {
  const [img, setImg] = useState(0);
  const [wt, setWt] = useState(0);
  const [flav, setFlav] = useState(0);
  const [mode, setMode] = useState<"sub" | "once">("sub");
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [pwp, setPwp] = useState(true);

  const w = product.weights[wt];
  const price = mode === "sub" ? w.subscribePrice : w.price;

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-blue">Home</Link><ChevronRight size={14} />
          <Link href="/products" className="hover:text-blue">Shop</Link><ChevronRight size={14} />
          <span className="text-navy font-medium">{product.name}</span>
        </nav>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-lavender/30 mb-4">
              <AnimatePresence mode="wait">
                <motion.img key={img} src={product.images[img]} alt={product.name}
                  className="w-full h-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              </AnimatePresence>
              <div className="absolute top-4 left-4 flex gap-2">
                {product.tags.map((t) => (
                  <span key={t} className={`text-xs font-bold uppercase px-3 py-1.5 rounded-full text-white ${t === "best-seller" ? "bg-badge-best" : t === "new" ? "bg-badge-new" : "bg-badge-charity"}`}>
                    {t === "best-seller" ? "Best Seller" : t === "new" ? "New" : "Charity"}
                  </span>
                ))}
              </div>
              <button onClick={() => setLiked(!liked)} className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all ${liked ? "bg-badge-charity text-white" : "bg-white text-navy"}`}>
                <Heart size={20} className={liked ? "fill-white" : ""} />
              </button>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((im, i) => (
                  <button key={i} onClick={() => setImg(i)} className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${i === img ? "border-blue" : "border-transparent hover:border-border"}`}>
                    <img src={im} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Purchase panel */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <p className="text-xs text-muted mb-1">{product.nameZh}</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-2" style={{ fontFamily: "var(--font-fredoka)" }}>{product.name}</h1>
            <p className="text-muted mb-4">{product.subtitle}</p>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-[#FFD100] text-[#FFD100]" : "fill-gray-200 text-gray-200"} />)}</div>
              <span className="text-sm font-bold text-navy">{product.rating}</span>
              <span className="text-sm text-muted">({product.reviews} reviews)</span>
            </div>

            {/* Size pills */}
            <div className="mb-5">
              <p className="text-sm font-bold text-navy mb-2" style={{ fontFamily: "var(--font-fredoka)" }}>Size / 规格</p>
              <div className="flex flex-wrap gap-2">
                {product.weights.map((x, i) => (
                  <button key={x.label} onClick={() => setWt(i)} className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${i === wt ? "bg-navy text-white" : "bg-lavender/50 text-navy hover:bg-lavender"}`}>{x.label}</button>
                ))}
              </div>
            </div>

            {/* Flavor pills */}
            {product.flavors.length > 1 && (
              <div className="mb-5">
                <p className="text-sm font-bold text-navy mb-2" style={{ fontFamily: "var(--font-fredoka)" }}>Flavor / 口味</p>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((f, i) => (
                    <button key={f} onClick={() => setFlav(i)} className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${i === flav ? "bg-navy text-white" : "bg-lavender/50 text-navy hover:bg-lavender"}`}>{f}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Purchase type &mdash;completely different layout from v3 */}
            <div className="mb-5 space-y-2">
              <button onClick={() => setMode("sub")} className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${mode === "sub" ? "border-blue bg-blue/5" : "border-border hover:border-blue/30"}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${mode === "sub" ? "border-blue" : "border-border"}`}>
                  {mode === "sub" && <div className="w-2.5 h-2.5 rounded-full bg-blue" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-navy text-sm">Subscribe & Save</span>
                    <span className="text-[11px] font-bold text-blue bg-blue/10 px-2 py-0.5 rounded-full">-10%</span>
                  </div>
                  <span className="text-xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>{formatPrice(w.subscribePrice, product.currency)}</span>
                  <span className="text-xs text-muted line-through ml-2">{formatPrice(w.price, product.currency)}</span>
                </div>
              </button>

              <button onClick={() => setMode("once")} className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${mode === "once" ? "border-blue bg-blue/5" : "border-border hover:border-blue/30"}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${mode === "once" ? "border-blue" : "border-border"}`}>
                  {mode === "once" && <div className="w-2.5 h-2.5 rounded-full bg-blue" />}
                </div>
                <div>
                  <span className="font-bold text-navy text-sm block">One-time purchase</span>
                  <span className="text-xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>{formatPrice(w.price, product.currency)}</span>
                </div>
              </button>
            </div>

            {/* Charity */}
            <div className="bg-pink/40 rounded-2xl p-4 mb-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 squircle bg-badge-charity/10 flex items-center justify-center flex-shrink-0">
                  <Heart size={18} className="text-badge-charity" />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>You buy. They eat. 公益力量</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    This purchase donates <strong className="text-badge-charity">{product.charityAmount}</strong> of fresh
                    slow-baked food to shelter animals via our partners (SPCA Selangor, PAWS, MDDB, SCAS).
                    Donated in your name &mdash; no exceptions, no fine print.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-3 ml-[52px] text-[11px] text-muted">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-badge-charity rounded-full"></span> 12,450+ meals donated</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-badge-charity rounded-full"></span> 4 shelter partners</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-badge-charity rounded-full"></span> 300+ animals fed monthly</span>
              </div>
            </div>

            {/* Free gift */}
            <div className="flex items-center gap-3 bg-lavender/40 rounded-2xl p-4 mb-3">
              <div className="w-10 h-10 squircle bg-blue/10 flex items-center justify-center flex-shrink-0"><Gift size={18} className="text-blue" /></div>
              <div>
                <p className="text-sm font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>Free Gift 下单礼遇</p>
                <p className="text-xs text-muted">Free <strong className="text-navy">{product.freeGift}</strong> (worth RM {product.freeGiftValue})</p>
              </div>
            </div>

            {/* PWP */}
            <div className="flex items-start gap-3 bg-cream rounded-2xl p-4 mb-6">
              <div className="w-10 h-10 squircle bg-primary/20 flex items-center justify-center flex-shrink-0"><Tag size={18} className="text-primary-dark" /></div>
              <div className="flex-1">
                <p className="text-sm font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>Smart Add-on <span className="text-[10px] font-bold text-primary-dark bg-primary/20 px-2 py-0.5 rounded-full ml-1">PWP</span></p>
                <p className="text-xs text-muted mt-1"><strong className="text-navy">{product.pwpItem}</strong> &mdash;<strong className="text-primary-dark">{formatPrice(product.pwpPrice, product.currency)}</strong> <span className="line-through">{formatPrice(product.pwpOriginalPrice, product.currency)}</span></p>
                <label className="flex items-center gap-2 mt-2 cursor-pointer">
                  <input type="checkbox" checked={pwp} onChange={(e) => setPwp(e.target.checked)} className="filter-box" />
                  <span className="text-xs font-bold text-navy">Add to my order</span>
                </label>
              </div>
            </div>

            {/* Add to cart */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center bg-lavender/40 rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-lavender transition-colors rounded-l-full"><Minus size={16} /></button>
                <span className="w-10 text-center font-bold text-sm text-navy">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-lavender transition-colors rounded-r-full"><Plus size={16} /></button>
              </div>
              <button className="flex-1 flex items-center justify-center gap-2 bg-navy text-white py-4 rounded-full font-bold transition-all hover:bg-navy/90 hover:shadow-xl active:scale-[0.98]" style={{ fontFamily: "var(--font-readex)" }}>
                <ShoppingBag size={18} />
                Add to Cart &mdash;{formatPrice(price * qty + (pwp ? product.pwpPrice : 0), product.currency)}
              </button>
            </div>

            <div className="flex flex-wrap gap-5 text-xs text-muted mb-8">
              <span className="flex items-center gap-1.5"><Truck size={14} className="text-blue" /> Free shipping 150+</span>
              <span className="flex items-center gap-1.5"><RotateCcw size={14} className="text-blue" /> 14-day returns</span>
              <span className="flex items-center gap-1.5"><Shield size={14} className="text-blue" /> Quality guaranteed</span>
            </div>

            {/* Accordions */}
            <Accordion title="Product Description 产品介绍" icon={FileText} open>
              <ul className="space-y-3">
                {product.description.map((d, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted">
                    <div className="w-5 h-5 rounded-full bg-blue/10 flex items-center justify-center flex-shrink-0 mt-0.5"><Check size={12} className="text-blue" /></div>
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Ingredients & Nutrition 成分与营养" icon={Beaker}>
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-2"><Wheat size={14} className="text-blue" /><h4 className="text-sm font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>Ingredients</h4></div>
                  <div className="bg-lavender/30 rounded-xl p-4"><p className="text-sm text-muted leading-relaxed">{product.ingredients}</p></div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2"><Beaker size={14} className="text-blue" /><h4 className="text-sm font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>Guaranteed Analysis</h4></div>
                  <div className="grid grid-cols-2 gap-2">
                    {product.nutrition.map((n) => (
                      <div key={n.label} className="flex justify-between bg-lavender/20 rounded-xl px-4 py-3"><span className="text-xs text-muted">{n.label}</span><span className="text-xs font-bold text-blue">{n.value}</span></div>
                    ))}
                  </div>
                </div>
              </div>
            </Accordion>
            <Accordion title="Feeding Guide 喂养指南" icon={UtensilsCrossed}>
              <div className="rounded-xl overflow-hidden border border-border">
                <table className="w-full text-sm">
                  <thead><tr className="bg-lavender/40"><th className="text-left px-4 py-3 text-xs font-bold text-navy uppercase">Weight</th><th className="text-left px-4 py-3 text-xs font-bold text-navy uppercase">Daily</th></tr></thead>
                  <tbody>{product.feedingGuide.map((r, i) => (
                    <tr key={i} className={`border-t border-border/50 ${i % 2 ? "bg-lavender/10" : ""}`}>
                      <td className="px-4 py-3 text-sm text-navy">{r.weight}</td><td className="px-4 py-3 text-sm font-bold text-blue">{r.daily}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Selling points */}
      <section className="py-16 bg-[#F6F4F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-navy mb-10" style={{ fontFamily: "var(--font-fredoka)" }}>Why pets love Notti</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {([
              { icon: FlameKindling, title: "Slow-Baked", desc: "Low-temperature baking preserves nutrients and natural flavors" },
              { icon: Beef, title: "60%+ Fresh Meat", desc: "Real, traceable protein sources &mdash;never by-products" },
              { icon: Dna, title: "Probiotics", desc: "Prebiotics and probiotics for optimal digestive health" },
              { icon: Leaf, title: "100% Natural", desc: "No artificial colors, flavors, or preservatives" },
            ] as { icon: LucideIcon; title: string; desc: string }[]).map((pt) => (
              <div key={pt.title} className="text-center p-6 bg-white rounded-[1.5rem] product-hover">
                <div className="w-14 h-14 squircle bg-primary/15 flex items-center justify-center mx-auto mb-3"><pt.icon size={26} className="text-primary-dark" /></div>
                <h3 className="font-bold text-navy text-sm mb-1" style={{ fontFamily: "var(--font-fredoka)" }}>{pt.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently bought together */}
      {frequentlyBought.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-2" style={{ fontFamily: "var(--font-fredoka)" }}>Frequently bought together</h2>
            <p className="text-sm text-muted mb-8">经常一起购买</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {frequentlyBought.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-lavender/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-8" style={{ fontFamily: "var(--font-fredoka)" }}>You may also like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
