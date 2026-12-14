"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    title: "Estate-Direct Arabica",
    text: "Shade-grown lots from Chikmagalur and Bababudangiri roasted for clarity and syrupy sweetness.",
  },
  {
    number: "02",
    title: "Western Ghats Pantry",
    text: "Organic Kolhapur jaggery, coastal kokum, and crushed green cardamom woven into modern espresso.",
  },
  {
    number: "03",
    title: "Unhurried Architecture",
    text: "Warm limewash, teak tables, and daylight designed for conversations that never feel rushed.",
  },
];

export default function Intro() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F6F1E7] px-6 py-24 text-[#211B17] sm:px-8 md:py-32 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-20">
        {/* Editorial Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#A67540]" />
            <p className="text-[11px] font-medium tracking-[0.34em] text-[#A67540] uppercase">
              The Experience
            </p>
          </div>

          <h2 className="font-serif text-4xl leading-[1.06] font-normal tracking-tight sm:text-5xl md:text-6xl">
            More than coffee.
            <br />
            <span className="italic text-[#A67540]">It&apos;s a ritual.</span>
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-7 text-[#5E5045] sm:text-base sm:leading-8">
            Some cafés are built for a quick caffeine stop. Higher Grounds is
            imagined as part of your daily rhythm in Karad — a quiet room where
            every pour, every warm plate, and every conversation is given the
            time it deserves.
          </p>

          {/* 3 Tactile Pillars */}
          <div className="mt-10 divide-y divide-[#211B17]/12 border-y border-[#211B17]/12">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <span className="font-mono text-xs text-[#A67540] sm:col-span-2">
                  {pillar.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-xl font-medium text-[#211B17]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-[#5E5045] sm:text-sm">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 border-b border-[#211B17] pb-2 text-xs font-semibold tracking-[0.2em] text-[#211B17] uppercase transition-colors hover:border-[#A67540] hover:text-[#A67540]"
            >
              <span>Read Our Story</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>

        {/* Right Framed Visual Composition */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EBE3D3] shadow-[0_24px_70px_rgba(22,17,14,0.12)]">
            <Image
              src="/images/pour-over-craft.jpg"
              alt="Artisan barista hand-pouring a single-origin V60 brew at Higher Grounds"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>

          {/* Overlapping Dark Architectural Note Card */}
          <div className="mt-5 rounded-xl bg-[#16110E] p-6 text-[#F6F1E7] shadow-xl sm:absolute sm:-bottom-7 sm:-left-7 sm:mt-0 sm:max-w-xs sm:p-7">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#C89B62] uppercase">
              Slow Craft · 93°C
            </p>
            <p className="mt-2 font-serif text-3xl leading-tight italic text-[#FCF9F3]">
              Slow down. Enjoy the pour.
            </p>
            <p className="mt-2.5 text-xs leading-6 text-white/65">
              Every filter cup is brewed fresh to order on a precision brass
              scale.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
