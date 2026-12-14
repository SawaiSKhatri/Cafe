export const CAFE_INFO = {
  name: "Higher Grounds",
  city: "Karad, Maharashtra",
  country: "India",
  coordinates: "17.2894° N · 74.1817° E",
  elevation: "566 m ASL",
  hoursLabel: "Monday – Sunday",
  hoursTime: "8:00 AM – 10:30 PM",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Higher+Grounds+Karad",
  conceptNote:
    "An independent digital showcase crafted for Higher Grounds, Karad — celebrating specialty Indian coffee, unhurried hospitality, and warm architectural spaces.",
};

export interface OriginStory {
  id: string;
  region: string;
  estate: string;
  altitude: string;
  process: string;
  notes: string;
  summary: string;
}

export const ORIGINS: OriginStory[] = [
  {
    id: "chikmagalur",
    region: "Chikmagalur, Karnataka",
    estate: "High-Shade Arabica Lots",
    altitude: "1,250 – 1,450 m",
    process: "Pulped Sun-Dried",
    notes: "Dark Cacao · Roasted Hazelnut · Molasses",
    summary:
      "Our espresso foundation. Grown under silver oak and pepper vines for slow cherry maturation and syrupy body.",
  },
  {
    id: "bababudangiri",
    region: "Bababudangiri Hills",
    estate: "Single-Origin Filter Selection",
    altitude: "1,500 m+",
    process: "Fully Washed",
    notes: "Orange Blossom · Wildflower Honey · Bergamot",
    summary:
      "Dialed daily for our V60 pour-over bar, highlighting delicate floral aromatics and crisp citrus clarity.",
  },
  {
    id: "kolhapur",
    region: "Kolhapur & Western Ghats",
    estate: "Artisanal Jaggery & Botanicals",
    altitude: "Local Terroir",
    process: "Small-Batch Reduction",
    notes: "Spiced Cane · Coastal Kokum · Green Cardamom",
    summary:
      "We pair estate coffee with Western Maharashtra pantry staples — organic jaggery, Konkan kokum, and whole crushed spices.",
  },
];

export interface DailyRitual {
  time: string;
  title: string;
  pairing: string;
  description: string;
}

export const DAILY_RITUALS: DailyRitual[] = [
  {
    time: "08:00 — 11:30",
    title: "Morning Sunbeams",
    pairing: "Velvet Flat White & Avocado Dukkah Toast",
    description:
      "The espresso machine warms up as daylight filters across travertine tables. Quiet reading, first journals, and crisp sourdough.",
  },
  {
    time: "12:00 — 17:00",
    title: "Unhurried Afternoons",
    pairing: "Yuzu & Kokum Cold Brew Tonic · Herb Pesto Club",
    description:
      "Bright botanical cold brews and slow V60 pours keep creative work sessions and long catch-ups effortless.",
  },
  {
    time: "17:30 — 22:30",
    title: "Golden Hour & Evenings",
    pairing: "Spiced Jaggery Latte & Espresso Basque Cheesecake",
    description:
      "Warm ambient lamps glow against timber walls as friends gather over warm bakes, oolong teapots, and late conversations.",
  },
];

export type GalleryCategory =
  | "All"
  | "The Space"
  | "Pour & Craft"
  | "Plates & Bakes";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  detail: string;
  image: string;
  aspect: "landscape" | "portrait" | "square";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "The Space",
  "Pour & Craft",
  "Plates & Bakes",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "morning-bar",
    title: "First Light at the Espresso Bar",
    category: "The Space",
    caption:
      "Sunbeams across honed travertine, dark walnut joinery, and brushed brass espresso craftsmanship.",
    detail: "08:15 AM · Main Bar Counter",
    image: "/images/hero-interior.jpg",
    aspect: "landscape",
  },
  {
    id: "v60-bloom",
    title: "The Three-Minute Bloom",
    category: "Pour & Craft",
    caption:
      "Hand-poured Bababudangiri Arabica steeped at 93°C in handmade speckled stoneware.",
    detail: "V60 Single-Origin · 1:15 Ratio",
    image: "/images/pour-over-craft.jpg",
    aspect: "portrait",
  },
  {
    id: "cocoa-espresso",
    title: "Dark Cacao & House Espresso",
    category: "Pour & Craft",
    caption:
      "70% single-origin chocolate spun with freshly pulled espresso and crushed roasted cacao nibs.",
    detail: "Cold Bar Signature",
    image: "/images/cocoa-espresso-shake.jpg",
    aspect: "portrait",
  },
  {
    id: "basque-slice",
    title: "Torched Espresso Basque",
    category: "Plates & Bakes",
    caption:
      "Deeply caramelized crust giving way to a velvety espresso-infused custard center beside a demitasse.",
    detail: "Baked Fresh Every Morning",
    image: "/images/basque-cheesecake.jpg",
    aspect: "square",
  },
  {
    id: "sourdough-club",
    title: "36-Hour Fermented Sourdough",
    category: "Plates & Bakes",
    caption:
      "Basil-walnut pesto, charred bell peppers, and aged cheddar pressed crisp to order.",
    detail: "All-Day Kitchen",
    image: "/images/sourdough-pesto-club.jpg",
    aspect: "landscape",
  },
  {
    id: "avocado-dukkah",
    title: "Smashed Avocado & Dukkah",
    category: "Plates & Bakes",
    caption:
      "Whipped feta, toasted coriander-sesame dukkah, and pickled shallots over crisp country toast.",
    detail: "Morning Staple",
    image: "/images/avocado-toast.jpg",
    aspect: "landscape",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const VISIT_FAQS: FaqItem[] = [
  {
    question: "Do I need a reservation for a table?",
    answer:
      "Walk-ins are always welcome throughout the day. If you are planning a group meetup of 6+ guests or a small reading/creative circle, drop us a note via the inquiry form so we can hold a quiet corner.",
  },
  {
    question: "Are vegan and gluten-free options available?",
    answer:
      "Yes. Our V60 pour-overs, cold brew tonics, whole-leaf Nilgiri teas, and seasonal botanical infusions are naturally vegan and gluten-free, and our Dark Espresso Basque Cheesecake is crafted without wheat flour.",
  },
  {
    question: "Where do you source your coffee beans?",
    answer:
      "We roast and brew Indian specialty Arabica sourced primarily from shade-grown estates in Chikmagalur and the Bababudangiri hills, paired with regional ingredients like Kolhapur jaggery and coastal kokum.",
  },
  {
    question: "Can I host a creative pop-up or cupping session?",
    answer:
      "We love collaborating with local artists, writers, and coffee enthusiasts in Karad. Choose 'Collaborations & Events' in the form to share your idea.",
  },
];
