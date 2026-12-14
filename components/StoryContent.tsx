"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Coffee, Flame, HeartHandshake } from "lucide-react";
import { ORIGINS } from "@/data/cafe";

const CHAPTERS = [
  {
    icon: Coffee,
    eyebrow: "Chapter I · Extraction",
    title: "Small-batch clarity in every pour.",
    body: "We work with shade-grown Arabica lots from Chikmagalur and the Bababudangiri hills. Every morning begins with dialing in water temperature, grind particle distribution, and extraction time so each cup tastes balanced, sweet, and expressive.",
    image: "/images/pour-over-craft.jpg",
    alt: "Hand-poured V60 filter coffee blooming on a brass scale",
  },
  {
    icon: Flame,
    eyebrow: "Chapter II · The Kitchen",
    title: "36-hour sourdough & regional pantry.",
    body: "Great coffee deserves thoughtful food beside it. Our kitchen pairs naturally leavened country sourdough, walnut-basil pesto, and espresso-infused Basque cheesecake with Western Maharashtra staples like organic Kolhapur jaggery and coastal kokum.",
    image: "/images/basque-cheesecake.jpg",
    alt: "Dark Espresso Burnt Basque Cheesecake plated beside espresso",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Chapter III · Hospitality",
    title: "Designed for unhurried Karad afternoons.",
    body: "Warm limewashed walls, solid timber joinery, and sunlit corners invite you to stay without checking the clock — whether you are reading alone at 8:30 AM or sharing stories across a table at dusk.",
    image: "/images/hero-interior.jpg",
    alt: "Sunlit warm café interior at Higher Grounds",
  },
];

const STATS = [
  { value: "1,500m", label: "Peak Estate Altitude" },
  { value: "18 hrs", label: "Cold Brew Steep" },
  { value: "36 hrs", label: "Sourdough Ferment" },
  { value: "93°C", label: "Filter Brew Dial" },
];

export default function StoryContent() {
  return (
    <div className="bg-[#F6F1E7] text-[#211B17]">
      {/* Opening Editorial Spread */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-20 sm:px-8 lg:px-12 lg:pt-16 lg:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-[#A67540]" />
              <p className="text-[11px] font-medium tracking-[0.35em] text-[#A67540] uppercase">
                Higher Grounds · Karad
              </p>
            </div>

            <h1 className="font-serif text-5xl leading-[1.02] font-normal tracking-tight sm:text-7xl md:text-8xl">
              Our <span className="italic text-[#A67540]">Story.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#5E5045] sm:text-lg">
              Born from a simple belief: Karad deserves a coffee house that
              treats hospitality as an art form — where Indian single-origin
              craft meets warm architectural calm.
            </p>

            {/* Telemetry Stats Bar */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#211B17]/15 pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-2xl font-medium text-[#211B17] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.16em] text-[#8B7B6B] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EBE3D3] shadow-[0_24px_60px_rgba(22,17,14,0.12)]">
              <Image
                src="/images/sourdough-pesto-club.jpg"
                alt="Freshly prepared sourdough club and artisanal café plates"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                quality={85}
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dark Roast Manifesto Quote */}
      <section className="bg-[#16110E] px-6 py-24 text-[#F6F1E7] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-[11px] tracking-[0.35em] text-[#C89B62] uppercase">
            The Philosophy
          </p>
          <blockquote className="mt-6 font-serif text-3xl leading-[1.2] font-normal italic sm:text-5xl md:text-6xl">
            &ldquo;Make room for a good moment — unhurried mornings, honest
            ingredients, and cups worth lingering over.&rdquo;
          </blockquote>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/65">
            Every decision in the room — from the weight of the stoneware to the
            sweetness of Kolhapur cane jaggery — is tuned for warmth and
            presence.
          </p>
        </div>
      </section>

      {/* Three Craft Chapters */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="space-y-16">
          {CHAPTERS.map((chapter, idx) => {
            const Icon = chapter.icon;
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={chapter.eyebrow}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-10 rounded-3xl border border-[#211B17]/12 bg-[#FCF9F3] p-6 sm:p-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EBE3D3] lg:col-span-6 ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={chapter.image}
                    alt={chapter.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F6F1E7] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.25em] text-[#A67540] uppercase">
                    <Icon size={13} aria-hidden="true" />
                    <span>{chapter.eyebrow}</span>
                  </div>
                  <h2 className="mt-5 font-serif text-3xl leading-tight text-[#211B17] sm:text-4xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#5E5045] sm:text-base sm:leading-8">
                    {chapter.body}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Provenance Strip */}
      <section className="border-t border-[#211B17]/12 bg-[#FCF9F3] px-6 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.34em] text-[#A67540] uppercase">
                From Estate To Cup
              </p>
              <h2 className="mt-3 font-serif text-4xl text-[#211B17] sm:text-5xl">
                Our Sourcing <span className="italic text-[#A67540]">Partners</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 rounded-full bg-[#16110E] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
              >
                <span>View Menu</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#211B17]/25 px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#211B17] uppercase transition-colors hover:border-[#211B17]"
              >
                Visit Karad
              </Link>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ORIGINS.map((origin) => (
              <div
                key={origin.id}
                className="rounded-2xl border border-[#211B17]/12 bg-[#F6F1E7] p-7"
              >
                <p className="font-mono text-[10px] tracking-[0.25em] text-[#A67540] uppercase">
                  {origin.altitude} · {origin.process}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-[#211B17]">
                  {origin.region}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#5E5045]">
                  {origin.summary}
                </p>
                <p className="mt-5 border-t border-[#211B17]/10 pt-3 font-serif text-base italic text-[#A67540]">
                  {origin.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
