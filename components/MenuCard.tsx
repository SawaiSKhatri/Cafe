"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import type { MenuItem } from "@/data/menu";

interface MenuCardProps {
  item: MenuItem;
  quantity?: number;
  onAdd?: (item: MenuItem) => void;
}

export default function MenuCard({
  item,
  quantity = 0,
  onAdd,
}: MenuCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] transition-all duration-300 hover:border-[#A67540]/60 hover:shadow-[0_18px_45px_rgba(22,17,14,0.07)] sm:flex-row"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#EBE3D3] sm:aspect-auto sm:w-40 md:w-44">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, 180px"
          quality={85}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-[#16110E]/85 px-2.5 py-1 text-[9px] font-medium tracking-[0.2em] text-[#C89B62] uppercase backdrop-blur-sm">
            {item.tag}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-medium tracking-[0.26em] text-[#A67540] uppercase">
                {item.category}
              </p>
              <h3 className="mt-1 font-serif text-2xl leading-snug text-[#211B17] transition-colors group-hover:text-[#A67540]">
                {item.name}
              </h3>
            </div>

            <span className="shrink-0 font-mono text-sm font-medium text-[#211B17]">
              ₹{item.price}
            </span>
          </div>

          <p className="mt-2.5 text-xs leading-6 text-[#5E5045] sm:text-sm">
            {item.description}
          </p>
        </div>

        {/* Footer Metadata & Action */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#211B17]/10 pt-3.5">
          <div className="space-y-1">
            {item.notes && (
              <p className="text-[11px] italic text-[#8B7B6B]">{item.notes}</p>
            )}
            {item.dietary && item.dietary.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {item.dietary.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[#211B17]/15 bg-[#F6F1E7] px-2 py-0.5 text-[9px] font-medium tracking-[0.16em] text-[#5E5045] uppercase"
                  >
                    {badge}
                  </span>
                ))}
                {item.brewSpec && (
                  <span className="rounded-full bg-[#EBE3D3]/70 px-2 py-0.5 font-mono text-[9px] text-[#5E5045]">
                    {item.brewSpec}
                  </span>
                )}
              </div>
            )}
          </div>

          {onAdd && (
            <button
              type="button"
              onClick={() => onAdd(item)}
              aria-label={`Add ${item.name} to tasting list`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase transition-all ${
                quantity > 0
                  ? "bg-[#2F3A2F] text-[#FCF9F3] hover:bg-[#16110E]"
                  : "border border-[#211B17]/20 bg-[#F6F1E7] text-[#211B17] hover:border-[#211B17] hover:bg-[#211B17] hover:text-[#FCF9F3]"
              }`}
            >
              {quantity > 0 ? (
                <>
                  <Check size={12} aria-hidden="true" />
                  <span>Added ({quantity})</span>
                </>
              ) : (
                <>
                  <Plus size={12} aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
