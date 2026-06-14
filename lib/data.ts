export type Product = {
  id: string;
  name: string;
  price: number;
  rating: number;
  notes: string[];
  image: string;
  badge?: string;
  description: string;
};

export type Collection = {
  id: string;
  name: string;
  image: string;
  count: number;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  image: string;
  review: string;
  rating: number;
};

export type JournalPost = {
  id: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  date: string;
};

export const siteImages = {
  amberEssence: "/images/amber-essence.png",
  valentinoCharcoal: "/images/valentino-charcoal.png",
  purpleMist: "/images/purple-mist.png",
  aquaSilk: "/images/aqua-silk.png",
  chanelRed: "/images/chanel-red.png",
  sauvageBlue: "/images/sauvage-blue.png",
  clubNuit: "/images/club-nuit.png",
  valentinoPink: "/images/valentino-pink.png",
  smokeBottle: "/images/smoke-bottle.png",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Best Sellers", href: "#best-sellers" },
  { label: "About", href: "#about" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export const metrics = [
  { value: 50000, suffix: "+", label: "Happy Customers" },
  { value: 120, suffix: "+", label: "Luxury Brands" },
  { value: 25, suffix: "", label: "Countries Served" },
  { value: 15, suffix: "+", label: "Award-Winning Formulations" },
];

export const collections: Collection[] = [
  {
    id: "signature",
    name: "Signature Collection",
    image: siteImages.aquaSilk,
    count: 24,
  },
  {
    id: "amber",
    name: "Amber Collection",
    image: siteImages.valentinoCharcoal,
    count: 18,
  },
  {
    id: "noir",
    name: "Noir Collection",
    image: siteImages.clubNuit,
    count: 12,
  },
  {
    id: "floral",
    name: "Floral Collection",
    image: siteImages.valentinoPink,
    count: 16,
  },
  {
    id: "oud",
    name: "Oud Collection",
    image: siteImages.chanelRed,
    count: 10,
  },
  {
    id: "limited",
    name: "Limited Edition",
    image: siteImages.purpleMist,
    count: 6,
  },
];

export const products: Product[] = [
  {
    id: "amber-noir",
    name: "Amber Noir",
    price: 285,
    rating: 4.9,
    notes: ["Bergamot", "Rose", "Amber", "Musk"],
    image: siteImages.valentinoCharcoal,
    badge: "BEST SELLER",
    description:
      "A dark, seductive blend of amber and noir florals for evening elegance.",
  },
  {
    id: "golden-essence",
    name: "Golden Essence",
    price: 320,
    rating: 4.8,
    notes: ["Saffron", "Jasmine", "Vanilla", "Sandalwood"],
    image: siteImages.sauvageBlue,
    badge: "NEW ARRIVAL",
    description:
      "Radiant golden notes woven with rare saffron and creamy sandalwood.",
  },
  {
    id: "velvet-bloom",
    name: "Velvet Bloom",
    price: 265,
    rating: 4.7,
    notes: ["Peony", "Rose", "Iris", "Musk"],
    image: siteImages.valentinoPink,
    description:
      "Soft floral petals layered with velvety musk for timeless femininity.",
  },
  {
    id: "midnight-oud",
    name: "Midnight Oud",
    price: 395,
    rating: 5.0,
    notes: ["Oud", "Leather", "Incense", "Amber"],
    image: siteImages.valentinoCharcoal,
    badge: "LIMITED EDITION",
    description:
      "Deep oud and leather accords crafted for the most discerning connoisseurs.",
  },
  {
    id: "royal-saffron",
    name: "Royal Saffron",
    price: 340,
    rating: 4.9,
    notes: ["Saffron", "Rose", "Oud", "Amber"],
    image: siteImages.chanelRed,
    badge: "EXCLUSIVE",
    description:
      "Regal saffron and rose harmonized with precious oud and warm amber.",
  },
  {
    id: "pure-elixir",
    name: "Pure Elixir",
    price: 275,
    rating: 4.8,
    notes: ["Bergamot", "Jasmine", "Vanilla", "Musk"],
    image: siteImages.purpleMist,
    description:
      "A luminous elixir of citrus brightness melting into creamy vanilla warmth.",
  },
];

export const fragranceNotes = {
  top: [
    { name: "Bergamot", description: "Bright citrus opening with elegant sparkle" },
  ],
  middle: [
    { name: "Rose", description: "Velvety petals with refined floral depth" },
    { name: "Jasmine", description: "Luminous white florals with sensual warmth" },
  ],
  base: [
    { name: "Vanilla", description: "Creamy sweetness with luxurious comfort" },
    { name: "Amber", description: "Warm resinous glow that lingers beautifully" },
    { name: "Musk", description: "Soft skin-like trail with intimate allure" },
    { name: "Sandalwood", description: "Creamy woodiness with meditative depth" },
    { name: "Oud", description: "Rare, complex wood with smoky richness" },
  ],
};

export const whyChoose = [
  {
    icon: "Clock",
    title: "Long Lasting",
    description: "Up to 12 hours of refined sillage on skin and fabric.",
  },
  {
    icon: "Gem",
    title: "Premium Ingredients",
    description: "Rare extracts sourced from the world's finest perfumeries.",
  },
  {
    icon: "Heart",
    title: "Cruelty Free",
    description: "Never tested on animals. Ethically crafted with care.",
  },
  {
    icon: "Leaf",
    title: "Sustainable Packaging",
    description: "Recyclable glass vessels and responsibly sourced materials.",
  },
  {
    icon: "Globe",
    title: "Worldwide Shipping",
    description: "Complimentary delivery to over 25 countries worldwide.",
  },
  {
    icon: "Award",
    title: "Luxury Craftsmanship",
    description: "Authentic bottles sourced directly from the world's finest houses.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Isabella Laurent",
    role: "Fashion Editor, Paris",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    review:
      "Amberia has become my signature. The depth and longevity are unmatched — truly haute parfumerie.",
    rating: 5,
  },
  {
    id: "2",
    name: "James Whitmore",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    review:
      "Midnight Oud is extraordinary. It evolves on the skin like a story unfolding — sophisticated and bold.",
    rating: 5,
  },
  {
    id: "3",
    name: "Sophia Chen",
    role: "Luxury Lifestyle Blogger",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    review:
      "From packaging to the final dry-down, every detail feels intentional. This is perfumery as art.",
    rating: 5,
  },
  {
    id: "4",
    name: "Alexander Reed",
    role: "Architect, London",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    review:
      "Golden Essence is perfection. Subtle yet commanding — exactly what luxury should feel like.",
    rating: 5,
  },
];

export const journalPosts: JournalPost[] = [
  {
    id: "1",
    title: "The Art of Layering Fragrances",
    category: "Perfume Guides",
    image: siteImages.sauvageBlue,
    excerpt:
      "Discover how to combine scents for a signature that is uniquely yours.",
    date: "May 28, 2026",
  },
  {
    id: "2",
    title: "Understanding Fragrance Families",
    category: "Fragrance Layering",
    image: siteImages.clubNuit,
    excerpt:
      "From floral to oriental — navigate the olfactory spectrum with confidence.",
    date: "May 15, 2026",
  },
  {
    id: "3",
    title: "Luxury Rituals: The Perfect Application",
    category: "Luxury Lifestyle",
    image: siteImages.aquaSilk,
    excerpt:
      "Elevate your daily routine with time-honored perfumery techniques.",
    date: "April 30, 2026",
  },
  {
    id: "4",
    title: "Scent Trends for 2026",
    category: "Scent Trends",
    image: siteImages.valentinoCharcoal,
    excerpt:
      "The notes defining modern luxury — amber, oud, and beyond.",
    date: "April 12, 2026",
  },
];

export const instagramImages = [
  siteImages.amberEssence,
  siteImages.valentinoCharcoal,
  siteImages.purpleMist,
  siteImages.aquaSilk,
  siteImages.chanelRed,
  siteImages.sauvageBlue,
  siteImages.clubNuit,
  siteImages.valentinoPink,
];

export const finderQuestions = [
  {
    id: "family",
    question: "Preferred Scent Family",
    options: ["Floral", "Oriental", "Woody", "Fresh", "Amber"],
  },
  {
    id: "occasion",
    question: "Occasion",
    options: ["Daily Wear", "Evening Events", "Special Occasions", "Office"],
  },
  {
    id: "gender",
    question: "Gender Preference",
    options: ["Feminine", "Masculine", "Unisex"],
  },
  {
    id: "strength",
    question: "Strength Preference",
    options: ["Light & Subtle", "Moderate", "Bold & Intense"],
  },
];

export const footerLinks = {
  shop: [
    { label: "All Fragrances", href: "#" },
    { label: "Best Sellers", href: "#best-sellers" },
    { label: "Collections", href: "#collections" },
    { label: "Gift Sets", href: "#" },
  ],
  company: [
    { label: "Our Story", href: "#about" },
    { label: "Craftsmanship", href: "#about" },
    { label: "Journal", href: "#journal" },
    { label: "Careers", href: "#" },
  ],
  support: [
    { label: "Contact Us", href: "#contact" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "FAQ", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};
