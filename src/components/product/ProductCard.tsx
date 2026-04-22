"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useState } from "react";
import { Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";

const tagColors: Record<string, string> = {
  "best-seller": "bg-badge-best",
  new: "bg-badge-new",
  charity: "bg-badge-charity",
};
const tagText: Record<string, string> = {
  "best-seller": "Best Seller",
  new: "New",
  charity: "Charity",
};

export function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-[1.5rem] overflow-hidden product-hover group">
      {/* Image -- no border, clean Petmania style */}
      <Link href={`/products/${product.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-lavender/30">
        <img src={product.images[0]} alt={product.name} loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-1.5">
            {product.tags.map((t) => (
              <span key={t} className={`${tagColors[t]} text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full`}>
                {tagText[t]}
              </span>
            ))}
          </div>
        )}

        {/* Wishlist */}
        <button onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${liked ? "bg-badge-charity text-white" : "bg-white/80 text-navy hover:bg-white"}`}>
          <Heart size={16} className={liked ? "fill-white" : ""} />
        </button>
      </Link>

      {/* Info */}
      <div className="p-5">
        <div className="flex gap-0.5 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={13} className={i < Math.floor(product.rating) ? "fill-[#FFD100] text-[#FFD100]" : "fill-gray-200 text-gray-200"} />
          ))}
          <span className="text-xs text-muted ml-1.5">({product.reviews})</span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-navy text-[15px] leading-snug mb-1 group-hover:text-blue transition-colors line-clamp-2" style={{ fontFamily: "var(--font-fredoka)" }}>
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-muted mb-3 line-clamp-2">{product.subtitle}</p>

        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-navy" style={{ fontFamily: "var(--font-fredoka)" }}>
            {formatPrice(product.price, product.currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
