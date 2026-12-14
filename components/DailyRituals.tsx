"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DAILY_RITUALS } from "@/data/cafe";
import SectionHeading from "@/components/SectionHeading";

export default function DailyRituals() {
  return (
    <section className="bg-[#F6F1E7] px-6 py-24 text-[#211B17] sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Through The Day"
            title="A pace for every"
            highlight="hour."
            description="From 8:00 AM espresso dial-ins to late-evening basque cheesecake conversations, Higher Grounds shifts naturally with the light."
          />

          <Link
            href="/gallery"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#211B17] pb-2 text-xs font-semibold tracking-[0.2em] text-[#211B17] uppercase transition-colors hover:border-[#A67540] hover:text-[#A67540]"
          >
            <span>Explore The Gallery</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* 3 Ritual Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {DAILY_RITUALS.map((ritual, idx) => (
            <motion.div
              key={ritual.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] p-7 transition-all duration-300 hover:border-[#A67540]/50 hover:shadow-[0_18px_45px_rgba(22,17,14,0.06)]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#EBE3D3] px-3 py-1 font-mono text-[11px] font-medium text-[#5E5045]">
                  {ritual.time}
                </span>
                <h3 className="mt-5 font-serif text-3xl text-[#211B17]">
                  {ritual.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#5E5045]">
                  {ritual.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#211B17]/10 pt-4">
                <p className="text-[10px] tracking-[0.25em] text-[#A67540] uppercase">
                  Recommended Pairing
                </p>
                <p className="mt-1 font-serif text-lg italic text-[#211B17]">
                  {ritual.pairing}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Atmosphere Trio Strip */}
        <div className="mt-12 grid gap-6 md:grid-cols-12">
          <Link
            href="/gallery"
            className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EBE3D3] md:col-span-6 md:aspect-auto md:min-h-[320px]"
          >
            <Image
              src="/images/sourdough-pesto-club.jpg"
              alt="All-day fermented sourdough club with basil-walnut pesto"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={85}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16110E]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#FCF9F3]">
              <div>
                <p className="text-[10px] tracking-[0.28em] text-[#C89B62] uppercase">
                  All-Day Kitchen
                </p>
                <p className="mt-1 font-serif text-2xl">
                  36-Hour Country Sourdough
                </p>
              </div>
              <ArrowUpRight size={18} className="shrink-0 opacity-80" />
            </div>
          </Link>

          <Link
            href="/gallery"
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EBE3D3] md:col-span-3 md:aspect-auto md:min-h-[320px]"
          >
            <Image
              src="/images/cocoa-espresso-shake.jpg"
              alt="Single-origin cocoa and espresso cold shake"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              quality={85}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16110E]/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-[#FCF9F3]">
              <p className="text-[10px] tracking-[0.28em] text-[#C89B62] uppercase">
                Cold Bar
              </p>
              <p className="mt-1 font-serif text-xl">Single-Origin Cacao</p>
            </div>
          </Link>

          <Link
            href="/gallery"
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EBE3D3] md:col-span-3 md:aspect-auto md:min-h-[320px]"
          >
            <Image
              src="/images/avocado-toast.jpg"
              alt="Smashed avocado and dukkah sourdough toast"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              quality={85}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16110E]/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-[#FCF9F3]">
              <p className="text-[10px] tracking-[0.28em] text-[#C89B62] uppercase">
                Morning Plates
              </p>
              <p className="mt-1 font-serif text-xl">Avocado &amp; Dukkah</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
