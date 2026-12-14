"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Coffee, Clock, MapPin } from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      aria-label="Welcome hero"
      className="relative flex min-h-[760px] items-center overflow-hidden bg-[#16110E] lg:min-h-screen"
    >
      {/* Background Editorial Photography */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-interior.jpg"
          alt="Warm sunlit interior of Higher Grounds specialty café"
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Layered Vignettes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#16110E]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#16110E]/90 via-[#16110E]/45 to-[#16110E]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#16110E] via-[#16110E]/60 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-24 sm:px-8 lg:px-12 lg:pt-36 lg:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8"
          >
            {/* Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="mb-7 flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="h-[1px] w-9 bg-[#C89B62]/80"
              />
              <p className="text-[11px] font-medium tracking-[0.36em] text-[#C89B62] uppercase">
                Specialty Coffee &amp; Conversation House · Karad
              </p>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl leading-[0.98] font-normal tracking-tight text-[#FCF9F3] sm:text-7xl md:text-8xl lg:text-[7.25rem]"
            >
              Good coffee.
              <br />
              <span className="italic text-[#C89B62]">Better</span> moments.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="mt-7 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8"
            >
              A thoughtfully crafted neighborhood sanctuary in Karad where
              small-batch Indian Arabica, Kolhapur jaggery pours, and unhurried
              conversations come together.
            </motion.p>

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/menu"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F6F1E7] px-7 py-4 text-xs font-semibold tracking-[0.2em] text-[#16110E] uppercase transition-all duration-300 hover:bg-[#C89B62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B62]"
              >
                <span>Explore Menu</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center rounded-full border border-white/35 bg-white/[0.06] px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#FCF9F3] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#C89B62] hover:bg-[#C89B62]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                Our Story
              </Link>
            </motion.div>
          </motion.div>

          {/* Architectural Right Brew Spec Card (Desktop) */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Daily bar highlights"
            className="hidden lg:col-span-4 lg:block"
          >
            <div className="rounded-2xl border border-white/15 bg-[#16110E]/72 p-6 text-[#F6F1E7] shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#C89B62] uppercase">
                  On The Pour Bar
                </span>
                <Coffee size={15} className="text-[#C89B62]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <p className="font-serif text-2xl text-[#FCF9F3]">
                  Bababudangiri Washed V60
                </p>
                <p className="mt-1.5 text-xs leading-6 text-white/65">
                  Orange blossom, wildflower honey &amp; dark cacao nib finish.
                </p>
                <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#C89B62]">
                  <span>93°C</span>
                  <span className="text-white/30">·</span>
                  <span>1:15 RATIO</span>
                  <span className="text-white/30">·</span>
                  <span>1,500m</span>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-xs text-white/75">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/55">
                    <Clock size={13} className="text-[#C89B62]" />
                    Daily Hours
                  </span>
                  <span className="font-mono text-[11px] text-[#FCF9F3]">
                    {CAFE_INFO.hoursTime}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/55">
                    <MapPin size={13} className="text-[#C89B62]" />
                    Location
                  </span>
                  <span className="text-[#FCF9F3]">{CAFE_INFO.city}</span>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        <a
          href="#experience"
          className="group inline-flex items-center gap-3 text-white/75 transition-colors hover:text-[#C89B62]"
        >
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 group-hover:border-[#C89B62]"
          >
            <ArrowDown size={13} />
          </motion.span>
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase">
            Scroll to explore
          </span>
        </a>

        <p className="hidden font-mono text-[11px] tracking-[0.24em] text-white/55 sm:block">
          {CAFE_INFO.coordinates}
        </p>
      </div>
    </section>
  );
}
