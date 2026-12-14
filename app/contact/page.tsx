import type { Metadata } from "next";
import ContactExperience from "@/components/ContactExperience";

export const metadata: Metadata = {
  title: "Contact & Visit",
  description:
    "Visit Higher Grounds in Karad, Maharashtra. Check opening hours, get directions, reserve a group table, or send us a note.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F6F1E7] text-[#211B17]">
      <ContactExperience />
    </main>
  );
}
