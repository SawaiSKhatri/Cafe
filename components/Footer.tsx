import Link from "next/link";
import { ArrowUpRight, Clock, Compass, MapPin } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { CAFE_INFO } from "@/data/cafe";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact & Visit", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#16110E] text-[#F6F1E7]">
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[#C89B62]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-12 sm:px-8 lg:px-12">
        {/* Editorial Top Invitation */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.35em] text-[#C89B62] uppercase">
              Karad · Maharashtra · India
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] font-normal sm:text-5xl md:text-6xl">
              Pull up a chair.{" "}
              <span className="italic text-[#C89B62]">
                Let the cup linger.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F6F1E7] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#16110E] uppercase transition-colors hover:bg-[#C89B62]"
            >
              Explore Menu
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F6F1E7] uppercase transition-colors hover:border-[#C89B62] hover:text-[#C89B62]"
            >
              Visit &amp; Inquiry
            </Link>
          </div>
        </div>

        {/* Multi-column Info Grid */}
        <div className="grid gap-12 border-b border-white/12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <BrandMark tone="gold" className="h-10 w-10" />
              <div>
                <p className="font-serif text-2xl tracking-[0.06em] text-[#FCF9F3]">
                  HIGHER GROUNDS
                </p>
                <p className="font-mono text-[10px] tracking-[0.25em] text-[#C89B62] uppercase">
                  {CAFE_INFO.coordinates}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              {CAFE_INFO.conceptNote}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-[11px] font-medium tracking-[0.3em] text-[#C89B62] uppercase">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C89B62]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-4">
            <h3 className="text-[11px] font-medium tracking-[0.3em] text-[#C89B62] uppercase">
              Visit &amp; Hours
            </h3>

            <div className="flex items-start gap-3 text-sm text-white/80">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#C89B62]" />
              <div>
                <p>{CAFE_INFO.city}, {CAFE_INFO.country}</p>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 border-b border-[#C89B62]/50 pb-0.5 text-xs tracking-[0.18em] text-[#C89B62] uppercase transition-colors hover:border-[#C89B62] hover:text-white"
                >
                  Open in Google Maps
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-white/80">
              <Clock size={16} className="mt-0.5 shrink-0 text-[#C89B62]" />
              <div>
                <p>{CAFE_INFO.hoursLabel}</p>
                <p className="font-mono text-xs text-white/60">
                  {CAFE_INFO.hoursTime}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs text-white/50">
              <Compass size={15} className="mt-0.5 shrink-0 text-[#C89B62]/70" />
              <p>Official contact details &amp; seasonal hours subject to confirmation.</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 Higher Grounds · Karad. Independent Website Concept.</p>
          <p className="font-mono text-[11px] tracking-wider text-white/40">
            SMALL-BATCH BREWS · ALL-DAY PLATES
          </p>
        </div>
      </div>
    </footer>
  );
}
