"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mountain, Sparkles, Sprout } from "lucide-react";
import { ORIGINS } from "@/data/cafe";

export default function OriginCraft() {
  const [activeId, setActiveId] = useState(ORIGINS[0].id);
  const activeOrigin = ORIGINS.find((o) => o.id === activeId) ?? ORIGINS[0];

  return (
    <section
      aria-label="Coffee origins and craft"
      className="relative overflow-hidden bg-[#16110E] px-6 py-24 text-[#F6F1E7] sm:px-8 md:py-32 lg:px-12"
    >
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#C89B62]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Intro & Interactive Selector */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#C89B62]" />
              <span className="text-[11px] font-medium tracking-[0.34em] text-[#C89B62] uppercase">
                Sourcing &amp; Terroir
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-[1.08] font-normal sm:text-5xl">
              Rooted in Indian{" "}
              <span className="italic text-[#C89B62]">estates.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/70 sm:text-base">
              We celebrate Indian specialty coffee alongside Western Maharashtra
              ingredients — pairing high-altitude Arabica with Kolhapur
              jaggery and coastal botanicals.
            </p>

            {/* Origin Selector Buttons */}
            <div
              role="tablist"
              aria-label="Coffee and ingredient origins"
              className="mt-9 space-y-2.5"
            >
              {ORIGINS.map((origin, idx) => {
                const isActive = origin.id === activeId;
                return (
                  <button
                    key={origin.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(origin.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#C89B62] bg-[#C89B62]/14 text-[#FCF9F3]"
                        : "border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-[#FCF9F3]"
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs text-[#C89B62]">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-serif text-xl">{origin.region}</p>
                        <p className="text-[11px] tracking-wider text-white/50">
                          {origin.estate}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive ? "bg-[#C89B62]" : "bg-white/20"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Animated Detail Panel */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeOrigin.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#1F1814] p-7 sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.3em] text-[#C89B62] uppercase">
                        Selected Origin Profile
                      </p>
                      <h3 className="mt-2 font-serif text-3xl text-[#FCF9F3] sm:text-4xl">
                        {activeOrigin.region}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#C89B62]/40 bg-[#C89B62]/10 px-4 py-1.5 font-mono text-xs text-[#C89B62]">
                      {activeOrigin.altitude}
                    </span>
                  </div>

                  <p className="mt-7 text-base leading-8 text-white/80">
                    {activeOrigin.summary}
                  </p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/10 bg-[#16110E]/70 p-4">
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-[#C89B62] uppercase">
                        <Mountain size={13} aria-hidden="true" />
                        <span>Elevation</span>
                      </div>
                      <p className="mt-2 font-mono text-sm text-[#FCF9F3]">
                        {activeOrigin.altitude}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#16110E]/70 p-4">
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-[#C89B62] uppercase">
                        <Sprout size={13} aria-hidden="true" />
                        <span>Process</span>
                      </div>
                      <p className="mt-2 text-sm text-[#FCF9F3]">
                        {activeOrigin.process}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#16110E]/70 p-4 sm:col-span-1">
                      <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-[#C89B62] uppercase">
                        <Sparkles size={13} aria-hidden="true" />
                        <span>Lot Type</span>
                      </div>
                      <p className="mt-2 text-sm text-[#FCF9F3]">
                        {activeOrigin.estate}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] text-white/45 uppercase">
                      Cupping Notes
                    </p>
                    <p className="mt-1 font-serif text-xl italic text-[#C89B62]">
                      {activeOrigin.notes}
                    </p>
                  </div>

                  <Link
                    href="/menu"
                    className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#F6F1E7] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#16110E] uppercase transition-colors hover:bg-[#C89B62]"
                  >
                    <span>Taste on Menu</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
