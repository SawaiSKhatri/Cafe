"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "dark" | "light";
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-[1px] w-7 ${
            isDark ? "bg-[#C89B62]/80" : "bg-[#A67540]/70"
          }`}
        />
        <span
          className={`text-[11px] font-medium tracking-[0.34em] uppercase ${
            isDark ? "text-[#C89B62]" : "text-[#A67540]"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-serif text-4xl leading-[1.08] font-normal tracking-tight sm:text-5xl md:text-6xl ${
          isDark ? "text-[#FCF9F3]" : "text-[#211B17]"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span
            className={`italic ${
              isDark ? "text-[#C89B62]" : "text-[#A67540]"
            }`}
          >
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-5 text-sm leading-7 md:text-base md:leading-8 ${
            isDark ? "text-white/70" : "text-[#5E5045]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
