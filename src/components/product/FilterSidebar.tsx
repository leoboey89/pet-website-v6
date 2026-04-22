"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { filterOptions } from "@/data/products";

interface Filters { lifeStage: string[]; bodySize: string[]; protein: string[]; benefits: string[] }

function Section({ title, zh, children, open: init = true }: { title: string; zh: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(init);
  return (
    <div className="mb-5">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full text-left mb-3">
        <span className="font-bold text-navy text-sm" style={{ fontFamily: "var(--font-fredoka)" }}>{title} <span className="text-muted font-normal text-xs">{zh}</span></span>
        <ChevronDown size={16} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="space-y-3 pl-0.5">{children}</div>}
    </div>
  );
}

export function FilterSidebar({ filters, onChange, count }: { filters: Filters; onChange: (f: Filters) => void; count: number }) {
  const toggle = (k: keyof Filters, v: string) => {
    const c = filters[k];
    onChange({ ...filters, [k]: c.includes(v) ? c.filter((x) => x !== v) : [...c, v] });
  };
  const total = filters.lifeStage.length + filters.bodySize.length + filters.protein.length + filters.benefits.length;

  return (
    <div className="bg-white rounded-[1.5rem] p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-navy text-lg" style={{ fontFamily: "var(--font-fredoka)" }}>Filter</h3>
        {total > 0 && (
          <button onClick={() => onChange({ lifeStage: [], bodySize: [], protein: [], benefits: [] })}
            className="text-xs font-medium text-badge-charity flex items-center gap-1"><X size={12} /> Clear</button>
        )}
      </div>

      <p className="text-xs text-muted mb-5">{count} products</p>

      {([
        { k: "lifeStage" as const, t: "Life Stage", zh: "生命阶段", opts: filterOptions.lifeStage },
        { k: "bodySize" as const, t: "Body Size", zh: "生理体型", opts: filterOptions.bodySize },
        { k: "protein" as const, t: "Protein", zh: "肉类蛋白", opts: filterOptions.protein },
        { k: "benefits" as const, t: "Benefits", zh: "功能诉求", opts: filterOptions.benefits, open: false },
      ] as const).map((s) => (
        <Section key={s.k} title={s.t} zh={s.zh} open={(s as { open?: boolean }).open !== false}>
          {s.opts.map((o) => (
            <label key={o.value} className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="filter-box" checked={filters[s.k].includes(o.value)} onChange={() => toggle(s.k, o.value)} />
              <span className="text-sm text-navy group-hover:text-blue transition-colors">{o.label}</span>
              <span className="text-xs text-muted">{o.labelZh}</span>
            </label>
          ))}
        </Section>
      ))}
    </div>
  );
}
