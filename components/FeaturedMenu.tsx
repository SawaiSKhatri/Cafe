"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import SectionHeading from "@/components/SectionHeading";

export default function FeaturedMenu() {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);

  return (
    <section className="bg-[#FCF9F3] px-6 py-24 text-[#211B17] sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header Row */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="A Taste of Higher Grounds"
            title="Made to be"
            highlight="savored."
            description="Small-batch estate brews, coastal botanical coolers, and freshly plated sourdough comforts prepared to order."
          />

          <Link
            href="/menu"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-[#211B17]/25 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#211B17] uppercase transition-all duration-300 hover:border-[#211B17] hover:bg-[#211B17] hover:text-[#F6F1E7]"
          >
            <span>Explore Full Menu</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* 4-Card Responsive Editorial Showcase */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              <Link
                href={`/menu?category=${encodeURIComponent(item.category)}`}
                className="flex h-full flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EBE3D3]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#16110E]/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                  />
                  {item.tag && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#16110E]/82 px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#C89B62] uppercase backdrop-blur-md">
                      {item.tag}
                    </span>
                  )}
                  <span className="absolute right-3.5 bottom-3.5 rounded-full bg-[#FCF9F3]/92 px-3 py-1 font-mono text-xs font-medium text-[#16110E] shadow-sm backdrop-blur-md">
                    ₹{item.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <p className="text-[10px] font-medium tracking-[0.28em] text-[#A67540] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl leading-snug text-[#211B17] transition-colors group-hover:text-[#A67540]">
                    {item.name}
                  </h3>
                  {item.notes && (
                    <p className="mt-2 text-xs italic text-[#5E5045]">
                      {item.notes}
                    </p>
                  )}
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
