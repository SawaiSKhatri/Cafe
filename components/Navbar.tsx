"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { CAFE_INFO } from "@/data/cafe";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const darkHeader = isHome;
  const headerClasses = darkHeader
    ? scrolled
      ? "fixed inset-x-0 top-0 bg-[#16110E]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.28)] text-[#F6F1E7]"
      : "fixed inset-x-0 top-0 bg-gradient-to-b from-[#16110E]/75 to-transparent text-[#F6F1E7]"
    : scrolled
      ? "sticky top-0 bg-[#F6F1E7]/94 backdrop-blur-xl border-b border-[#211B17]/12 shadow-[0_8px_30px_rgba(22,17,14,0.06)] text-[#211B17]"
      : "sticky top-0 bg-[#F6F1E7]/85 backdrop-blur-md border-b border-[#211B17]/10 text-[#211B17]";

  return (
    <>
      <header className={`z-40 w-full transition-colors duration-300 ${headerClasses}`}>
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex items-center gap-3.5"
          >
            <BrandMark
              tone={darkHeader ? "gold" : "dark"}
              className="h-9 w-9 transition-transform duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <div className="leading-none">
              <span
                className={`block font-serif text-xl font-medium tracking-[0.06em] sm:text-2xl ${
                  darkHeader ? "text-[#FCF9F3]" : "text-[#211B17]"
                }`}
              >
                HIGHER GROUNDS
              </span>
              <span
                className={`mt-1 block text-[9px] font-medium tracking-[0.34em] uppercase ${
                  darkHeader ? "text-[#C89B62]" : "text-[#8B7B6B]"
                }`}
              >
                KARAD · MAHARASHTRA
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 rounded-full px-2 py-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors duration-300 ${
                    active
                      ? darkHeader
                        ? "font-semibold text-[#FCF9F3]"
                        : "font-semibold text-[#211B17]"
                      : darkHeader
                        ? "text-white/75 hover:text-[#C89B62]"
                        : "text-[#5E5045] hover:text-[#211B17]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute inset-x-4 -bottom-0.5 h-[1.5px] ${
                        darkHeader ? "bg-[#C89B62]" : "bg-[#A67540]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="/contact"
              className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ${
                darkHeader
                  ? "border-[#C89B62]/55 bg-[#C89B62]/15 text-[#FCF9F3] hover:border-[#C89B62] hover:bg-[#C89B62] hover:text-[#16110E]"
                  : "border-[#211B17]/25 bg-[#FCF9F3] text-[#211B17] hover:border-[#211B17] hover:bg-[#211B17] hover:text-[#F6F1E7]"
              }`}
            >
              <span>Visit Us</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
              darkHeader
                ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                : "border-[#211B17]/25 bg-[#FCF9F3] text-[#211B17] hover:bg-[#EBE3D3]"
            }`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      {/* Mobile Full-Viewport Drawer (rendered outside <header> so backdrop-filter never clips fixed positioning) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#16110E] px-5 pt-4 pb-8 text-[#F6F1E7] sm:px-8 md:hidden"
          >
            <div>
              {/* Drawer Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="flex items-center gap-3.5"
                >
                  <BrandMark tone="gold" className="h-9 w-9" />
                  <div className="leading-none">
                    <span className="block font-serif text-xl font-medium tracking-[0.06em] text-[#FCF9F3]">
                      HIGHER GROUNDS
                    </span>
                    <span className="mt-1 block text-[9px] font-medium tracking-[0.34em] text-[#C89B62] uppercase">
                      KARAD · MAHARASHTRA
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#C89B62] hover:bg-[#C89B62] hover:text-[#16110E]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="mt-6 space-y-1">
                <p className="mb-3 text-[10px] tracking-[0.35em] text-[#C89B62] uppercase">
                  Navigation
                </p>
                {NAV_LINKS.map((link, index) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className={`flex items-center justify-between border-b border-white/10 py-4 transition-colors ${
                        active
                          ? "text-[#C89B62]"
                          : "text-[#F6F1E7] hover:text-[#C89B62]"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/40">
                          0{index + 1}
                        </span>
                        <span className="font-serif text-3xl tracking-tight">
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight size={18} className="opacity-70" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 space-y-5 border-t border-white/10 pt-6">
              <div className="flex items-start gap-3 text-xs text-white/70">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#C89B62]" />
                <div>
                  <p className="font-medium text-[#F6F1E7]">
                    {CAFE_INFO.city}, {CAFE_INFO.country}
                  </p>
                  <p className="mt-1 text-white/60">
                    {CAFE_INFO.hoursLabel} · {CAFE_INFO.hoursTime}
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C89B62] px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#16110E] uppercase transition-colors hover:bg-[#F6F1E7]"
              >
                <span>Plan Your Visit</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
