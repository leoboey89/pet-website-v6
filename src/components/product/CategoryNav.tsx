"use client";

import { Snowflake, Cookie, Pill, Wheat } from "lucide-react";

const icons: Record<string, React.ElementType> = { kibble: Wheat, snowflake: Snowflake, bone: Cookie, pill: Pill };

interface Props {
  categories: { id: string; label: string; labelZh: string; icon: string }[];
  active: string | null;
  onChange: (c: string | null) => void;
}

export function CategoryNav({ categories, active, onChange }: Props) {
  return (
    <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap">
      {categories.map((c) => {
        const Icon = icons[c.icon] || Wheat;
        const on = active === c.id;
        return (
          <button key={c.id} onClick={() => onChange(on ? null : c.id)} className="flex flex-col items-center gap-2 group transition-transform hover:-translate-y-1">
            {/* Squircle icon -- Petmania style */}
            <div className={`w-[72px] h-[72px] squircle flex items-center justify-center transition-all ${on ? "bg-primary text-navy shadow-lg" : "bg-lavender text-navy group-hover:bg-primary/30"}`}>
              <Icon size={30} strokeWidth={1.5} />
            </div>
            <span className={`text-sm font-bold ${on ? "text-navy" : "text-muted"}`} style={{ fontFamily: "var(--font-fredoka)" }}>{c.label}</span>
            <span className="text-[10px] text-muted -mt-1">{c.labelZh}</span>
          </button>
        );
      })}
    </div>
  );
}
