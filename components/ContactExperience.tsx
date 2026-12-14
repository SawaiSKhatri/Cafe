"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  Sparkles,
} from "lucide-react";
import { CAFE_INFO, VISIT_FAQS } from "@/data/cafe";

const TOPICS = [
  "General Visit",
  "Group Table (6+)",
  "Menu & Dietary",
  "Collaborations & Events",
  "Feedback",
] as const;

export default function ContactExperience() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [guestCount, setGuestCount] = useState("6 Guests");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.coordinates);
      setCopiedCoords(true);
      setTimeout(() => setCopiedCoords(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure contexts; fail silently
    }
  };

  const showGroupField =
    topic === "Group Table (6+)" || topic === "Collaborations & Events";

  return (
    <div className="mx-auto max-w-7xl px-6 pt-12 pb-28 sm:px-8 lg:px-12 lg:pt-16">
      {/* Header */}
      <div className="border-b border-[#211B17]/15 pb-12">
        <div className="mb-4 flex items-center gap-3">
          <span aria-hidden="true" className="h-[1px] w-8 bg-[#A67540]" />
          <p className="text-[11px] font-medium tracking-[0.35em] text-[#A67540] uppercase">
            Higher Grounds · Karad
          </p>
        </div>

        <h1 className="font-serif text-5xl leading-[1.02] font-normal tracking-tight text-[#211B17] sm:text-7xl md:text-8xl">
          Say <span className="italic text-[#A67540]">Hello.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5E5045] sm:text-base sm:leading-8">
          Planning a slow morning coffee, holding a table for friends, or
          proposing a creative gathering in Karad? Drop us a note below.
        </p>
      </div>

      {/* Main Two-Column Grid */}
      <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Visit & Hours */}
        <div className="space-y-6 lg:col-span-5">
          {/* Location Card */}
          <div className="rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.28em] text-[#A67540] uppercase">
                <MapPin size={14} aria-hidden="true" />
                <span>Location</span>
              </div>
              <button
                type="button"
                onClick={handleCopyCoords}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#211B17]/15 bg-[#F6F1E7] px-3 py-1 font-mono text-[10px] text-[#5E5045] transition-colors hover:border-[#211B17] hover:text-[#211B17]"
              >
                {copiedCoords ? (
                  <>
                    <Check size={11} className="text-[#2F3A2F]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    <span>{CAFE_INFO.coordinates}</span>
                  </>
                )}
              </button>
            </div>

            <h2 className="mt-4 font-serif text-3xl text-[#211B17]">
              {CAFE_INFO.city}, {CAFE_INFO.country}
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#5E5045]">
              An independent neighborhood specialty coffee &amp; conversation
              concept rooted in local warmth.
            </p>

            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#16110E] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Hours Card */}
          <div className="rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] p-7">
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.28em] text-[#A67540] uppercase">
              <Clock size={14} aria-hidden="true" />
              <span>Opening Hours</span>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-baseline justify-between border-b border-[#211B17]/10 pb-3">
                <span className="font-medium text-[#211B17]">
                  {CAFE_INFO.hoursLabel}
                </span>
                <span className="font-mono text-xs text-[#A67540]">
                  {CAFE_INFO.hoursTime}
                </span>
              </div>
              <div className="flex items-baseline justify-between text-xs text-[#5E5045]">
                <span>Morning Espresso &amp; Toast</span>
                <span className="font-mono">08:00 – 11:30</span>
              </div>
              <div className="flex items-baseline justify-between text-xs text-[#5E5045]">
                <span>All-Day Plates &amp; Cold Brew</span>
                <span className="font-mono">11:30 – 22:00</span>
              </div>
            </div>

            <p className="mt-5 text-[11px] leading-5 text-[#8B7B6B]">
              Concept showcase · Official street address and seasonal hours
              subject to confirmation.
            </p>
          </div>

          {/* Community & Workshops */}
          <div className="rounded-2xl bg-[#16110E] p-7 text-[#F6F1E7]">
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.28em] text-[#C89B62] uppercase">
              <Sparkles size={14} aria-hidden="true" />
              <span>Slow Gatherings</span>
            </div>
            <h3 className="mt-3 font-serif text-2xl text-[#FCF9F3]">
              Cupping mornings &amp; creative circles.
            </h3>
            <p className="mt-2.5 text-xs leading-6 text-white/70">
              Hosting a book club, design critique, or weekend pour-over tasting
              in Karad? Select &ldquo;Collaborations &amp; Events&rdquo; in the
              note form to share your concept.
            </p>
          </div>
        </div>

        {/* Right: Interactive Concierge Form */}
        <div className="rounded-3xl border border-[#211B17]/12 bg-[#FCF9F3] p-7 shadow-[0_16px_50px_rgba(22,17,14,0.04)] sm:p-10 lg:col-span-7">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full flex-col items-center justify-center py-12 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2F3A2F]/10 text-[#2F3A2F]">
                <CheckCircle2 size={34} aria-hidden="true" />
              </div>
              <p className="mt-6 font-mono text-[10px] tracking-[0.3em] text-[#A67540] uppercase">
                Inquiry Recorded
              </p>
              <h2 className="mt-2 font-serif text-4xl text-[#211B17]">
                Thank you, {name}.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#5E5045]">
                Your note regarding{" "}
                <span className="font-semibold text-[#211B17]">{topic}</span>
                {showGroupField ? ` (${guestCount})` : ""} has been logged in
                this concept preview. We look forward to welcoming you at Higher
                Grounds.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="mt-8 rounded-full bg-[#16110E] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
              >
                Send Another Note
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] text-[#A67540] uppercase">
                  Send a Note
                </p>
                <h2 className="mt-1.5 font-serif text-3xl text-[#211B17] sm:text-4xl">
                  Start a conversation.
                </h2>
              </div>

              {/* Interactive Topic Pills */}
              <div>
                <span className="block text-[11px] font-medium tracking-[0.22em] text-[#5E5045] uppercase">
                  Topic
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                          active
                            ? "bg-[#16110E] text-[#FCF9F3]"
                            : "border border-[#211B17]/18 bg-[#F6F1E7] text-[#5E5045] hover:border-[#211B17]/40 hover:text-[#211B17]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium tracking-[0.22em] text-[#5E5045] uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Deshmukh"
                    className="mt-2 w-full rounded-xl border border-[#211B17]/18 bg-[#F6F1E7]/70 px-4 py-3 text-sm text-[#211B17] placeholder:text-[#8B7B6B]/70 focus:border-[#A67540] focus:bg-[#FCF9F3] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium tracking-[0.22em] text-[#5E5045] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.com"
                    className="mt-2 w-full rounded-xl border border-[#211B17]/18 bg-[#F6F1E7]/70 px-4 py-3 text-sm text-[#211B17] placeholder:text-[#8B7B6B]/70 focus:border-[#A67540] focus:bg-[#FCF9F3] focus:outline-none"
                  />
                </div>
              </div>

              {showGroupField && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                >
                  <label
                    htmlFor="contact-guests"
                    className="block text-[11px] font-medium tracking-[0.22em] text-[#5E5045] uppercase"
                  >
                    Estimated Party Size
                  </label>
                  <select
                    id="contact-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#211B17]/18 bg-[#F6F1E7]/70 px-4 py-3 text-sm text-[#211B17] focus:border-[#A67540] focus:bg-[#FCF9F3] focus:outline-none"
                  >
                    <option value="6 Guests">6 Guests</option>
                    <option value="8–10 Guests">8–10 Guests</option>
                    <option value="12–16 Guests">12–16 Guests</option>
                    <option value="Private Pop-Up (16+)">
                      Private Pop-Up (16+)
                    </option>
                  </select>
                </motion.div>
              )}

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium tracking-[0.22em] text-[#5E5045] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a note, preferred time, dietary question, or event idea..."
                  className="mt-2 w-full rounded-xl border border-[#211B17]/18 bg-[#F6F1E7]/70 px-4 py-3 text-sm text-[#211B17] placeholder:text-[#8B7B6B]/70 focus:border-[#A67540] focus:bg-[#FCF9F3] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#8B7B6B]">
                  Concept preview form · Instant confirmation
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#16110E] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
                >
                  <span>Send Message</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="mt-24 border-t border-[#211B17]/15 pt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.34em] text-[#A67540] uppercase">
              Good To Know
            </p>
            <h2 className="mt-3 font-serif text-4xl text-[#211B17]">
              Common <span className="italic text-[#A67540]">Questions</span>
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#5E5045]">
              Everything you might wonder before stepping into Higher Grounds
              for the first time.
            </p>
          </div>

          <div className="divide-y divide-[#211B17]/12 rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] px-6 sm:px-8 lg:col-span-8">
            {VISIT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl text-[#211B17] sm:text-2xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 text-[#A67540] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm leading-7 text-[#5E5045]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
