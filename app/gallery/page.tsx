import type { Metadata } from "next";
import GalleryShowcase from "@/components/GalleryShowcase";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the atmosphere, pour-over craft, and freshly plated food inside Higher Grounds in Karad, Maharashtra.",
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#F6F1E7] text-[#211B17]">
      <GalleryShowcase />
    </main>
  );
}
