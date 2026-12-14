import { Suspense } from "react";
import type { Metadata } from "next";
import MenuCatalog from "@/components/MenuCatalog";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore single-origin Chikmagalur coffee, cold brew tonics, artisanal Nilgiri teas, all-day sourdough plates, and daily bakes at Higher Grounds, Karad.",
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#F6F1E7] text-[#211B17]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
            <p className="font-serif text-3xl text-[#5E5045]">
              Preparing the menu...
            </p>
          </div>
        }
      >
        <MenuCatalog />
      </Suspense>
    </main>
  );
}
