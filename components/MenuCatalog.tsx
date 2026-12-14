"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Coffee,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import MenuCard from "@/components/MenuCard";

interface TrayEntry {
  item: MenuItem;
  quantity: number;
}

function isValidCategory(value: string | null): value is MenuCategory {
  return !!value && (MENU_CATEGORIES as string[]).includes(value);
}

export default function MenuCatalog() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | "All">(
    isValidCategory(initialParam) ? initialParam : "All"
  );
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag | "All">(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [tray, setTray] = useState<Record<string, TrayEntry>>({});
  const [trayOpen, setTrayOpen] = useState(false);

  const addToTray = (item: MenuItem) => {
    setTray((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  const updateTrayQty = (id: string, delta: number) => {
    setTray((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: nextQty },
      };
    });
  };

  const trayEntries = Object.values(tray);
  const trayCount = trayEntries.reduce((sum, entry) => sum + entry.quantity, 0);
  const trayTotal = trayEntries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesDietary =
        selectedDietary === "All" ||
        (item.dietary && item.dietary.includes(selectedDietary));

      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.notes && item.notes.toLowerCase().includes(q)) ||
        (item.brewSpec && item.brewSpec.toLowerCase().includes(q));

      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [selectedCategory, selectedDietary, searchQuery]);

  const activeCategories =
    selectedCategory === "All" ? MENU_CATEGORIES : [selectedCategory];

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-12 sm:px-8 lg:px-12 lg:pt-16">
      {/* Editorial Hero Header */}
      <div className="flex flex-col justify-between gap-8 border-b border-[#211B17]/15 pb-12 lg:flex-row lg:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#A67540]" />
            <p className="text-[11px] font-medium tracking-[0.35em] text-[#A67540] uppercase">
              Higher Grounds · Karad
            </p>
          </div>

          <h1 className="font-serif text-5xl leading-[1.02] font-normal tracking-tight text-[#211B17] sm:text-7xl md:text-8xl">
            Our <span className="italic text-[#A67540]">Menu.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5E5045] sm:text-base sm:leading-8">
            Single-origin Chikmagalur &amp; Bababudangiri coffee, coastal
            botanical coolers, whole-leaf Nilgiri teas, and 36-hour fermented
            sourdough plates crafted fresh to order.
          </p>
        </div>

        <div className="flex items-center gap-4 self-start rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] px-5 py-4 lg:self-auto">
          <Coffee size={20} className="shrink-0 text-[#A67540]" />
          <div>
            <p className="font-mono text-xs font-medium text-[#211B17]">
              {MENU_ITEMS.length} Curated Offerings
            </p>
            <p className="text-[11px] text-[#5E5045]">
              All prices in INR · Prepared fresh
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Console */}
      <div className="mt-10 space-y-5 rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] p-5 shadow-[0_8px_30px_rgba(22,17,14,0.03)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-2"
          >
            {(["All", ...MENU_CATEGORIES] as const).map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All"
                  ? MENU_ITEMS.length
                  : MENU_ITEMS.filter((i) => i.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-all ${
                    isActive
                      ? "bg-[#16110E] text-[#FCF9F3] shadow-sm"
                      : "border border-[#211B17]/15 bg-[#F6F1E7] text-[#5E5045] hover:border-[#211B17]/40 hover:text-[#211B17]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-[#C89B62]" : "text-[#8B7B6B]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#8B7B6B]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brews, notes, plates..."
              aria-label="Search menu"
              className="w-full rounded-full border border-[#211B17]/18 bg-[#F6F1E7] py-2.5 pr-9 pl-10 text-xs text-[#211B17] placeholder:text-[#8B7B6B] focus:border-[#A67540] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#8B7B6B] hover:text-[#211B17]"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Dietary Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#211B17]/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-medium tracking-[0.25em] text-[#8B7B6B] uppercase">
              Dietary:
            </span>
            {(["All", "Veg", "Vegan", "Gluten-Free"] as const).map((tag) => {
              const isActive = selectedDietary === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedDietary(tag)}
                  className={`rounded-full px-3.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? "bg-[#A67540] text-[#FCF9F3]"
                      : "bg-[#F6F1E7] text-[#5E5045] hover:bg-[#EBE3D3] hover:text-[#211B17]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[11px] text-[#8B7B6B]">
            Showing {filteredItems.length} of {MENU_ITEMS.length} items
          </p>
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-14 rounded-2xl border border-[#211B17]/12 bg-[#FCF9F3] px-6 py-20 text-center">
          <p className="font-serif text-3xl text-[#211B17]">
            No offerings match your current filter.
          </p>
          <p className="mt-2 text-sm text-[#5E5045]">
            Try clearing your search or switching dietary filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedDietary("All");
              setSearchQuery("");
            }}
            className="mt-6 rounded-full bg-[#16110E] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-14 space-y-16">
          {activeCategories.map((category) => {
            const itemsInCategory = filteredItems.filter(
              (item) => item.category === category
            );
            if (itemsInCategory.length === 0) return null;

            return (
              <section key={category} aria-label={category}>
                <div className="mb-7 flex items-baseline justify-between border-b border-[#211B17]/15 pb-3">
                  <h2 className="font-serif text-3xl text-[#211B17] md:text-4xl">
                    {category}
                  </h2>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#A67540] uppercase">
                    {itemsInCategory.length}{" "}
                    {itemsInCategory.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <AnimatePresence mode="popLayout">
                    {itemsInCategory.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        quantity={tray[item.id]?.quantity ?? 0}
                        onAdd={addToTray}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Floating Tasting List Pill */}
      <AnimatePresence>
        {trayCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
          >
            <button
              type="button"
              onClick={() => setTrayOpen(true)}
              className="flex items-center gap-4 rounded-full border border-[#C89B62]/40 bg-[#16110E] px-6 py-3.5 text-[#FCF9F3] shadow-[0_20px_50px_rgba(0,0,0,0.35)] transition-transform hover:scale-[1.02]"
            >
              <ShoppingBag size={16} className="text-[#C89B62]" />
              <span className="text-xs font-medium tracking-[0.18em] uppercase">
                Tasting List ({trayCount})
              </span>
              <span className="h-4 w-[1px] bg-white/20" />
              <span className="font-mono text-xs font-semibold text-[#C89B62]">
                ₹{trayTotal}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tasting List Slide-Over Drawer */}
      <AnimatePresence>
        {trayOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTrayOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              aria-label="Your tasting list"
              className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col justify-between bg-[#FCF9F3] p-6 text-[#211B17] shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#211B17]/12 pb-5">
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-[#A67540] uppercase">
                    Table Shortlist
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-[#211B17]">
                    Your Tasting List
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setTrayOpen(false)}
                  aria-label="Close tasting list"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#211B17]/20 hover:bg-[#211B17] hover:text-[#FCF9F3]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="my-6 flex-1 space-y-4 overflow-y-auto pr-1">
                {trayEntries.length === 0 ? (
                  <p className="py-12 text-center text-sm text-[#5E5045]">
                    Your tasting list is empty.
                  </p>
                ) : (
                  trayEntries.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-[#211B17]/10 bg-[#F6F1E7] p-4"
                    >
                      <div>
                        <p className="font-serif text-xl text-[#211B17]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#A67540]">
                          ₹{item.price} × {quantity} = ₹{item.price * quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateTrayQty(item.id, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#211B17]/20 bg-[#FCF9F3] hover:bg-[#211B17] hover:text-[#FCF9F3]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-5 text-center font-mono text-xs">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateTrayQty(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#211B17]/20 bg-[#FCF9F3] hover:bg-[#211B17] hover:text-[#FCF9F3]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-4 border-t border-[#211B17]/12 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#5E5045] uppercase">
                    Estimated Total
                  </span>
                  <span className="font-mono text-xl font-semibold text-[#211B17]">
                    ₹{trayTotal}
                  </span>
                </div>

                <p className="text-xs leading-5 text-[#5E5045]">
                  Save your favorites before visiting our espresso bar in Karad,
                  or mention them when planning a group meetup.
                </p>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTray({});
                      setTrayOpen(false);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#211B17]/20 px-4 py-3 text-xs font-medium tracking-[0.14em] text-[#5E5045] uppercase hover:border-[#211B17] hover:text-[#211B17]"
                  >
                    <Trash2 size={13} />
                    <span>Clear</span>
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setTrayOpen(false)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#16110E] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#FCF9F3] uppercase transition-colors hover:bg-[#A67540]"
                  >
                    <span>Plan a Visit</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
