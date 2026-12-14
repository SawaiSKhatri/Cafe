import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Higher Grounds · Karad | Specialty Coffee & Conversation House",
    template: "%s | Higher Grounds · Karad",
  },
  description:
    "An independent specialty café in Karad, Maharashtra. Single-origin Indian Arabica, Kolhapur jaggery pours, botanical cold brews, and all-day sourdough plates.",
  keywords: [
    "Higher Grounds",
    "Karad cafe",
    "specialty coffee Karad",
    "Maharashtra cafe",
    "pour over coffee",
    "Chikmagalur Arabica",
  ],
  openGraph: {
    title: "Higher Grounds · Karad",
    description:
      "Good coffee. Better moments. Small-batch Indian brews, botanical coolers, and unhurried conversations in Karad.",
    type: "website",
    locale: "en_IN",
    siteName: "Higher Grounds",
  },
};

export const viewport: Viewport = {
  themeColor: "#16110E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F6F1E7] text-[#211B17] antialiased selection:bg-[#C89B62] selection:text-[#16110E]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
