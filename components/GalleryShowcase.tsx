"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/cafe";

const MATERIALS = [
  {
    name: "Honed Travertine",
    swatch: "#E7DFD1",
    note: "Espresso bar & sunlit communal counter",
  },
  {
    name: "Smoked Teak & Walnut",
    swatch: "#3D2B1F",
    note: "Joinery, tabletops & slatted screens",
  },
  {
    name: "Burnished Brass",
    swatch: "#C89B62",
    note: "Kettleware, signage & warm accents",
  },
  {
    name: "Sahyadri Moss",
    swatch: "#2F3A2F",
    note: "Indoor botanicals & ceramic glazes",
  },
];

export default function GalleryShowcase() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, handleNext, handlePrev]);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-12 pb-28 sm:px-8 lg:px-12 lg:pt-16">
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-8 border-b border-[#211B17]/15 pb-12 lg:flex-row lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#A67540]" />
            <p className="text-[11px] font-medium tracking-[0.35em] text-[#A67540] uppercase">
              Higher Grounds · Karad
            </p>
          </div>

          <h1 className="font-serif text-5xl leading-[1.02] font-normal tracking-tight text-[#211B17] sm:text-7xl md:text-8xl">
            The <span className="italic text-[#A67540]">Gallery.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5E5045] sm:text-base sm:leading-8">
            A visual journal of morning sunbeams across travertine, slow V60
            blooms, and freshly plated sourdough comforts. Select any frame to
            inspect it up close.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-all ${
                  isActive
                    ? "bg-[#16110E] text-[#FCF9F3]"
                    : "border border-[#211B17]/18 bg-[#FCF9F3] text-[#5E5045] hover:border-[#211B17]/45 hover:text-[#211B17]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Bento Grid */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => {
            const spanClass =
              item.aspect === "landscape"
                ? "lg:col-span-7 aspect-[16/10]"
                : item.aspect === "portrait"
                  ? "lg:col-span-5 aspect-[4/5] lg:aspect-[16/11]"
                  : "lg:col-span-5 aspect-[4/3]";

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-2xl border border-[#211B17]/10 bg-[#EBE3D3] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67540]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#16110E]/85 via-[#16110E]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {/* Top Pill & Expand Cue */}
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                    <span className="rounded-full bg-[#16110E]/75 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#C89B62] uppercase backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FCF9F3]/90 text-[#16110E] opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <Expand size={14} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Caption */}
                  <div className="absolute inset-x-5 bottom-5 text-[#FCF9F3]">
                    <p className="font-mono text-[10px] tracking-[0.22em] text-white/70 uppercase">
                      {item.detail}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl sm:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 max-w-lg text-xs leading-6 text-white/80">
                      {item.caption}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Materiality & Palette Strip */}
      <section className="mt-20 rounded-3xl border border-[#211B17]/12 bg-[#FCF9F3] p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#211B17]/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium tracking-[0.32em] text-[#A67540] uppercase">
              Material Palette
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#211B17] sm:text-4xl">
              The textures of{" "}
              <span className="italic text-[#A67540]">Higher Grounds.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#16110E] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
          >
            <span>Experience in Karad</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIALS.map((mat) => (
            <div key={mat.name} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="h-12 w-12 shrink-0 rounded-xl border border-[#211B17]/15 shadow-inner"
                style={{ backgroundColor: mat.swatch }}
              />
              <div>
                <h3 className="font-serif text-xl text-[#211B17]">{mat.name}</h3>
                <p className="mt-0.5 text-xs leading-5 text-[#5E5045]">
                  {mat.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#16110E]/94 p-4 backdrop-blur-md sm:p-8"
          >
            <div className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1F1814] text-[#F6F1E7] shadow-2xl lg:grid lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#16110E]/80 text-white transition-colors hover:bg-[#C89B62] hover:text-[#16110E]"
              >
                <X size={18} />
              </button>

              {/* Image Canvas */}
              <div className="relative aspect-[4/3] w-full bg-[#16110E] lg:col-span-8 lg:aspect-auto lg:min-h-[540px]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  quality={90}
                  className="object-cover"
                />
              </div>

              {/* Metadata & Controls */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#C89B62]/40 bg-[#C89B62]/10 px-3 py-1 text-[10px] tracking-[0.22em] text-[#C89B62] uppercase">
                      {activeItem.category}
                    </span>
                    <span className="font-mono text-xs text-white/50">
                      0{activeIndex + 1} / 0{visibleItems.length}
                    </span>
                  </div>

                  <h2 className="mt-6 font-serif text-3xl leading-tight text-[#FCF9F3]">
                    {activeItem.title}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-white/75">
                    {activeItem.caption}
                  </p>

                  <p className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-[#C89B62]">
                    {activeItem.detail}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors hover:border-[#C89B62] hover:text-[#C89B62]"
                  >
                    <ArrowLeft size={14} />
                    <span>Prev</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs tracking-[0.16em] uppercase transition-colors hover:border-[#C89B62] hover:text-[#C89B62]"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
