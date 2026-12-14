export type MenuCategory =
  | "Signature Coffee"
  | "Cold Brews & Iced"
  | "Artisanal Tea"
  | "All-Day Plates"
  | "Bakes & Desserts";

export type DietaryTag = "Veg" | "Vegan" | "Gluten-Free";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  notes?: string;
  brewSpec?: string;
  dietary?: DietaryTag[];
  featured?: boolean;
  tag?: string;
  image: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Signature Coffee",
  "Cold Brews & Iced",
  "Artisanal Tea",
  "All-Day Plates",
  "Bakes & Desserts",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "pour-over-bababudangiri",
    name: "V60 Single-Origin Pour Over",
    category: "Signature Coffee",
    price: 220,
    description:
      "Hand-brewed washed Arabica from Bababudangiri estates, brewed to order for clarity and bright citrus acidity.",
    notes: "Orange Blossom · Honey · Cocoa Nib",
    brewSpec: "93°C · 1:15 Ratio · 2m 45s",
    dietary: ["Vegan", "Gluten-Free"],
    featured: true,
    tag: "Single Origin",
    image: "/images/pour-over-craft.jpg",
  },
  {
    id: "dark-cocoa-shake",
    name: "Single-Origin Cocoa & Espresso Shake",
    category: "Cold Brews & Iced",
    price: 240,
    description:
      "Velvety 70% dark chocolate blended with house espresso, artisanal vanilla bean ice cream, and toasted cacao nibs.",
    notes: "Rich Cacao · Roasted Coffee · Creamy",
    brewSpec: "House Espresso · Cacao Nib",
    dietary: ["Veg", "Gluten-Free"],
    featured: true,
    tag: "Crowd Favorite",
    image: "/images/cocoa-espresso-shake.jpg",
  },
  {
    id: "artisan-sourdough-sandwich",
    name: "Herb Pesto & Grilled Sourdough Club",
    category: "All-Day Plates",
    price: 310,
    description:
      "Toasted country sourdough layered with basil-walnut pesto, charred bell peppers, aged cheddar, and dressed greens.",
    notes: "Herbaceous · Crisp · Savory",
    brewSpec: "36h Fermented Sourdough",
    dietary: ["Veg"],
    featured: true,
    tag: "Chef's Pick",
    image: "/images/sourdough-pesto-club.jpg",
  },
  {
    id: "burnt-basque-cheesecake",
    name: "Dark Espresso Basque Cheesecake",
    category: "Bakes & Desserts",
    price: 260,
    description:
      "Caramelized crustless cheesecake infused with house espresso, finished with a dusting of raw cacao.",
    notes: "Torched Caramel · Custard · Espresso",
    brewSpec: "Baked Fresh Daily",
    dietary: ["Veg", "Gluten-Free"],
    featured: true,
    tag: "House Bake",
    image: "/images/basque-cheesecake.jpg",
  },
  {
    id: "iced-signature-latte",
    name: "Spiced Jaggery Iced Latte",
    category: "Cold Brews & Iced",
    price: 210,
    description:
      "Double ristretto pulled from medium-dark Chikmagalur Arabica, chilled farm milk, and organic Kolhapur jaggery reduction.",
    notes: "Caramel · Warm Spice · Roasted Hazelnut",
    brewSpec: "Double Ristretto · Chilled",
    dietary: ["Veg", "Gluten-Free"],
    tag: "House Signature",
    image: "/images/cocoa-espresso-shake.jpg",
  },
  {
    id: "classic-flat-white",
    name: "Velvet Flat White",
    category: "Signature Coffee",
    price: 180,
    description:
      "Rich double espresso folded into silky steamed farm milk with a thin, glossy micro-foam finish.",
    notes: "Dark Chocolate · Toasted Almond",
    brewSpec: "18g Dose · 36g Yield · 60°C Milk",
    dietary: ["Veg", "Gluten-Free"],
    image: "/images/hero-interior.jpg",
  },
  {
    id: "karad-cortado",
    name: "Classic Cortado",
    category: "Signature Coffee",
    price: 170,
    description:
      "Equal parts bold house espresso and warm textured milk for a balanced, unhurried sip.",
    notes: "Nutty · Bold · Smooth",
    brewSpec: "1:1 Espresso to Milk · 120ml",
    dietary: ["Veg", "Gluten-Free"],
    image: "/images/pour-over-craft.jpg",
  },
  {
    id: "espresso-tasting-flight",
    name: "Estate Espresso & Macchiato Flight",
    category: "Signature Coffee",
    price: 260,
    description:
      "Side-by-side tasting of our seasonal Chikmagalur espresso served neat alongside a warm milk-kissed macchiato.",
    notes: "Molasses · Fig · Roasted Almond",
    brewSpec: "9 Bar · 28s Extraction",
    dietary: ["Veg", "Gluten-Free"],
    tag: "Barista Flight",
    image: "/images/hero-interior.jpg",
  },
  {
    id: "cold-brew-tonic",
    name: "Yuzu & Kokum Cold Brew Tonic",
    category: "Cold Brews & Iced",
    price: 240,
    description:
      "18-hour steeped cold brew layered over botanical tonic water and a subtle coastal kokum reduction.",
    notes: "Crisp Citrus · Tart · Effervescent",
    brewSpec: "18h Cold Steep · Coastal Kokum",
    dietary: ["Vegan", "Gluten-Free"],
    tag: "Seasonal",
    image: "/images/pour-over-craft.jpg",
  },
  {
    id: "cinnamon-cold-foam-brew",
    name: "Cinnamon Cream Cold Brew",
    category: "Cold Brews & Iced",
    price: 220,
    description:
      "Slow-steeped coarse-ground Arabica crowned with lightly salted jaggery cold foam and Ceylon cinnamon.",
    notes: "Velvety · Brown Sugar · Spiced",
    brewSpec: "18h Steep · Salted Cold Foam",
    dietary: ["Veg", "Gluten-Free"],
    image: "/images/cocoa-espresso-shake.jpg",
  },
  {
    id: "nilgiri-oolong",
    name: "Smoked Nilgiri Oolong",
    category: "Artisanal Tea",
    price: 170,
    description:
      "Whole-leaf high-elevation Nilgiri oolong steeped at 85°C and served in a warmed stoneware pot.",
    notes: "Orchid · Stone Fruit · Crisp Finish",
    brewSpec: "85°C · 3m Steep · 2nd Infusion",
    dietary: ["Vegan", "Gluten-Free"],
    tag: "Whole Leaf",
    image: "/images/hero-interior.jpg",
  },
  {
    id: "cardamom-ginger-chai",
    name: "Cardamom & Crushed Ginger Steep",
    category: "Artisanal Tea",
    price: 150,
    description:
      "Assam orthodox black tea simmered with green cardamom pods, fresh ginger root, and raw cane sugar.",
    notes: "Aromatic · Comforting · Spiced",
    brewSpec: "Small-Batch Simmer · Whole Spice",
    dietary: ["Veg", "Gluten-Free"],
    image: "/images/pour-over-craft.jpg",
  },
  {
    id: "hibiscus-mint-tisane",
    name: "Sahyadri Hibiscus & Mint Tisane",
    category: "Artisanal Tea",
    price: 165,
    description:
      "Caffeine-free botanical infusion of sun-dried hibiscus petals, garden mint, and wildflower honey.",
    notes: "Ruby Floral · Cooling · Bright",
    brewSpec: "96°C · Caffeine-Free",
    dietary: ["Veg", "Gluten-Free"],
    image: "/images/hero-interior.jpg",
  },
  {
    id: "avocado-dukkah-sourdough",
    name: "Smashed Avocado & Dukkah Toast",
    category: "All-Day Plates",
    price: 320,
    description:
      "Country sourdough topped with whipped feta, ripe avocado, toasted sesame-coriander dukkah, and pickled shallots.",
    notes: "Creamy · Nutty Crunch · Bright Acidity",
    brewSpec: "House-Roasted Dukkah",
    dietary: ["Veg"],
    tag: "Morning Staple",
    image: "/images/avocado-toast.jpg",
  },
  {
    id: "caramelized-onion-melt",
    name: "Smoked Cheddar & Onion Melt",
    category: "All-Day Plates",
    price: 290,
    description:
      "Slow-caramelized red onions, grainy mustard aioli, and aged cheddar pressed crisp on thick sourdough.",
    notes: "Sweet Onion · Tangy · Melted",
    brewSpec: "Pressed to Order",
    dietary: ["Veg"],
    image: "/images/sourdough-pesto-club.jpg",
  },
  {
    id: "brown-butter-cookie",
    name: "Sea Salt & Brown Butter Cookie",
    category: "Bakes & Desserts",
    price: 140,
    description:
      "Baked warm to order with 70% dark chocolate chunks, nutty browned butter, and flaky sea salt.",
    notes: "Toasted Butter · Dark Cocoa · Sea Salt",
    brewSpec: "Served Warm",
    dietary: ["Veg"],
    image: "/images/basque-cheesecake.jpg",
  },
];
