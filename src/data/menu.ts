export type MenuCategory =
  | "Hot Chai"
  | "Cold Brew & Shakes"
  | "Buns & Toast"
  | "Crispy Snacks"
  | "Chai Combos";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  tagline: string;
  description: string;
  spiceLevel: "Mild" | "Balanced" | "Kadak" | "Sweet";
  prepNote: string;
  image: string;
  bestseller?: boolean;
  tags: string[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Hot Chai",
  "Cold Brew & Shakes",
  "Buns & Toast",
  "Crispy Snacks",
  "Chai Combos",
];

export const MENU_ITEMS: MenuItem[] = [
  // Hot Chai
  {
    id: "kulhad-masala-chai",
    name: "Signature Kulhad Masala Chai",
    category: "Hot Chai",
    price: 45,
    tagline: "Assam CTC · Crushed Green Cardamom · Clay Finish",
    description:
      "Slow-simmered single-estate Assam leaves brewed with freshly pounded ginger, green elaichi, black pepper, and cinnamon, poured piping hot into a baked terracotta kulhad.",
    spiceLevel: "Kadak",
    prepNote: "Simmered 8 mins · Zero premix",
    image: "/images/chai-pour.jpg",
    bestseller: true,
    tags: ["House Favorite", "Pure Veg"],
  },
  {
    id: "adrak-cutting-chai",
    name: "Adrak Cutting Chai",
    category: "Hot Chai",
    price: 30,
    tagline: "Fresh Grated Ginger · Bold CTC · Brass Kettle Brew",
    description:
      "Unapologetically strong street-style cutting chai crushed with fresh farm ginger and boiled twice for that unmistakable kadak kick.",
    spiceLevel: "Kadak",
    prepNote: "Double-boiled · Fresh ginger",
    image: "/images/chai-pour.jpg",
    bestseller: true,
    tags: ["Classic", "Pure Veg"],
  },
  {
    id: "irani-dum-chai",
    name: "Irani Mawa Dum Chai",
    category: "Hot Chai",
    price: 55,
    tagline: "Slow-Reduced Milk · Silky Decoction · Touch of Nutmeg",
    description:
      "Rich velvety chai where tea decoction and slow-simmered sweetened milk meet at the last pour for a creamy, lingering finish.",
    spiceLevel: "Mild",
    prepNote: "Slow dum decoction",
    image: "/images/chai-pour.jpg",
    tags: ["Creamy", "Pure Veg"],
  },
  {
    id: "kesar-elaichi-chai",
    name: "Kesar Elaichi Royal Chai",
    category: "Hot Chai",
    price: 65,
    tagline: "Kashmiri Saffron · Roasted Pistachio · Cardamom",
    description:
      "Fragrant saffron strands steeped into creamy whole-milk chai, crowned with crushed cardamom and slivered pistachios.",
    spiceLevel: "Balanced",
    prepNote: "Steeped with saffron",
    image: "/images/chai-pour.jpg",
    tags: ["Aromatic", "Pure Veg"],
  },

  // Cold Brew & Shakes
  {
    id: "spiced-iced-chai",
    name: "Spiced Iced Chai Latte",
    category: "Cold Brew & Shakes",
    price: 110,
    tagline: "Cold-Steeped Masala · Cinnamon Foam · Over Clear Ice",
    description:
      "Our house spice blend cold-infused for 12 hours, layered over chilled milk and topped with velvety cardamom foam.",
    spiceLevel: "Balanced",
    prepNote: "12-hour cold steep",
    image: "/images/iced-chai.jpg",
    bestseller: true,
    tags: ["Chilled", "Pure Veg"],
  },
  {
    id: "chai-espresso-thandai",
    name: "Dirty Chai Cold Shake",
    category: "Cold Brew & Shakes",
    price: 135,
    tagline: "Kadak Chai Shot · Arabica Espresso · Jaggery Drizzle",
    description:
      "Chilled spiced chai shaken frothy with a bold espresso shot and unrefined palm jaggery.",
    spiceLevel: "Kadak",
    prepNote: "Shaken to order",
    image: "/images/iced-chai.jpg",
    tags: ["Caffeine Kick", "Pure Veg"],
  },
  {
    id: "rose-gulkand-cooler",
    name: "Rose & Gulkand Milk Shake",
    category: "Cold Brew & Shakes",
    price: 120,
    tagline: "Damask Rose · Sun-Cooked Gulkand · Chia Seeds",
    description:
      "Cooling rose-petal preserve blended with chilled milk and a hint of crushed cardamom—a breezy afternoon refresher.",
    spiceLevel: "Sweet",
    prepNote: "Chilled blend",
    image: "/images/iced-chai.jpg",
    tags: ["Refreshing", "Pure Veg"],
  },

  // Buns & Toast
  {
    id: "classic-bun-maska",
    name: "Warm Irani Bun Maska",
    category: "Buns & Toast",
    price: 60,
    tagline: "Pillow-Soft Brioche Bun · Whipped White Butter · Sugar Dust",
    description:
      "Lightly toasted sweet milk bun split open and loaded generously with whipped salted butter—made for dipping straight into hot chai.",
    spiceLevel: "Sweet",
    prepNote: "Toasted fresh on tawa",
    image: "/images/bun-maska.jpg",
    bestseller: true,
    tags: ["Best with Chai", "Pure Veg"],
  },
  {
    id: "bun-maska-jam",
    name: "Bun Maska & Berry Jam",
    category: "Buns & Toast",
    price: 70,
    tagline: "Melting Butter · Tart Mixed-Fruit Preserve",
    description:
      "Classic nostalgic café pairing of warm buttered bun layered with chunky house berry jam.",
    spiceLevel: "Sweet",
    prepNote: "Served warm",
    image: "/images/bun-maska.jpg",
    tags: ["Sweet", "Pure Veg"],
  },
  {
    id: "chilli-cheese-toast",
    name: "Bombay Masala Cheese Toast",
    category: "Buns & Toast",
    price: 115,
    tagline: "Sharp Cheddar · Green Chilli · Fresh Coriander · Garlic Butter",
    description:
      "Crisp golden sourdough toast bubbling with spiced cheese, diced capsicum, and our house green chutney drizzle.",
    spiceLevel: "Kadak",
    prepNote: "Oven-broiled",
    image: "/images/bun-maska.jpg",
    tags: ["Cheesy", "Pure Veg"],
  },

  // Crispy Snacks
  {
    id: "punjabi-samosa-duo",
    name: "Flaky Punjabi Samosa (2 pcs)",
    category: "Crispy Snacks",
    price: 65,
    tagline: "Ajwain Pastry · Roasted Coriander Potato · Mint & Tamarind",
    description:
      "Hand-folded crisp pastry filled with spiced crushed potatoes, green peas, and roasted whole coriander seeds. Served with twin chutneys.",
    spiceLevel: "Balanced",
    prepNote: "Fried in small batches",
    image: "/images/samosa.jpg",
    bestseller: true,
    tags: ["Crispy", "Pure Veg"],
  },
  {
    id: "mumbai-vada-pav",
    name: "Thecha Vada Pav",
    category: "Crispy Snacks",
    price: 55,
    tagline: "Crisp Batata Vada · Dry Garlic Peanut Chutney · Fried Chilli",
    description:
      "Fluffy pav smeared with fiery roasted peanut-garlic chutney and mint-coriander spread around a piping hot turmeric potato vada.",
    spiceLevel: "Kadak",
    prepNote: "Street-style hot",
    image: "/images/snacks-spread.jpg",
    tags: ["Spicy", "Pure Veg"],
  },
  {
    id: "kanda-bhajiya-basket",
    name: "Crisp Kanda Bhajiya Basket",
    category: "Crispy Snacks",
    price: 85,
    tagline: "Thinly Sliced Red Onion · Besan · Carom Seeds · Chaat Masala",
    description:
      "Golden, lacy monsoon-style onion fritters dusted with tangy house chaat masala and served with mint chutney.",
    spiceLevel: "Balanced",
    prepNote: "Crisp to the last bite",
    image: "/images/samosa.jpg",
    tags: ["Monsoon Favorite", "Pure Veg"],
  },
  {
    id: "indori-poha-bowl",
    name: "Steamed Indori Poha",
    category: "Crispy Snacks",
    price: 75,
    tagline: "Flattened Rice · Ratlami Sev · Pomegranate · Lemon",
    description:
      "Light, fluffy turmeric poha tempered with curry leaves, fennel, and peanuts, finished with crunchy sev and fresh lemon.",
    spiceLevel: "Mild",
    prepNote: "Light & comforting",
    image: "/images/snacks-spread.jpg",
    tags: ["Morning Special", "Pure Veg"],
  },

  // Chai Combos
  {
    id: "tapri-classic-combo",
    name: "The Tapri Classic Combo",
    category: "Chai Combos",
    price: 95,
    tagline: "1 Kulhad Masala Chai + 1 Warm Irani Bun Maska",
    description:
      "Our most ordered pairing—piping hot spiced kulhad chai alongside a fresh butter-drenched Irani bun maska.",
    spiceLevel: "Balanced",
    prepNote: "Save ₹10 · Everyday favorite",
    image: "/images/snacks-spread.jpg",
    bestseller: true,
    tags: ["Value Combo", "Pure Veg"],
  },
  {
    id: "rainy-evening-platter",
    name: "Shaam-e-Chai Platter (For 2)",
    category: "Chai Combos",
    price: 199,
    tagline: "2 Kulhad Chais + 2 Samosas + Kanda Bhajiya Basket",
    description:
      "Built for long conversations—two steaming kulhads paired with hot crispy samosas, onion bhajiyas, and both chutneys.",
    spiceLevel: "Kadak",
    prepNote: "Serves 2 generously",
    image: "/images/snacks-spread.jpg",
    bestseller: true,
    tags: ["Shareable", "Pure Veg"],
  },
];

export const MARQUEE_ITEMS = [
  "Kulhad Masala Chai",
  "Warm Bun Maska",
  "Adrak Cutting",
  "Flaky Punjabi Samosa",
  "Irani Dum Chai",
  "Thecha Vada Pav",
  "Spiced Iced Chai",
  "Kanda Bhajiya",
  "Bombay Cheese Toast",
];

export const GALLERY_SHOTS = [
  {
    src: "/images/chai-pour.jpg",
    title: "Brass Kettle Pour",
    caption: "Simmered Assam CTC poured steaming into baked terracotta kulhads.",
  },
  {
    src: "/images/snacks-spread.jpg",
    title: "Evening Tapri Table",
    caption: "Bun maska, crisp samosas, mint chutney, and twin cutting chais.",
  },
  {
    src: "/images/bun-maska.jpg",
    title: "Fresh Tawa Bun Maska",
    caption: "Split warm, glazed with whipped butter, built for dipping.",
  },
  {
    src: "/images/samosa.jpg",
    title: "Small-Batch Samosas",
    caption: "Flaky ajwain crust straight out of the kadai with twin chutneys.",
  },
  {
    src: "/images/iced-chai.jpg",
    title: "12-Hour Cold Steep",
    caption: "Chilled spiced chai poured over clear ice with cardamom foam.",
  },
];
