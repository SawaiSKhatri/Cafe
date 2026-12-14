import type { Metadata } from "next";
import StoryContent from "@/components/StoryContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the ethos behind Higher Grounds in Karad — single-origin Chikmagalur coffee, Western Ghats ingredients, and warm neighborhood hospitality.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <StoryContent />
    </main>
  );
}
