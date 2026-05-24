/**
 * Product catalog seed data for FreshCart
 * Each product has: id, name, price, category, categoryLabel,
 * description, unit, emoji, inStock, rating, badge (optional)
 */

const products = [
  // ─── Fruits & Vegetables ─────────────────────────────
  {
    id: 1,
    name: "Organic Bananas",
    price: 2.49,
    category: "fruits-vegetables",
    categoryLabel: "Fruits & Vegetables",
    description: "Sweet and perfectly ripened organic bananas. Great for smoothies, baking, or a quick snack on the go.",
    unit: "bunch",
    emoji: "🍌",
    inStock: true,
    rating: 4.8,
    badge: "Organic"
  },
  {
    id: 2,
    name: "Fresh Strawberries",
    price: 4.99,
    category: "fruits-vegetables",
    categoryLabel: "Fruits & Vegetables",
    description: "Juicy, hand-picked strawberries bursting with natural sweetness. Perfect for desserts and snacking.",
    unit: "pack (400g)",
    emoji: "🍓",
    inStock: true,
    rating: 4.7,
    badge: "Seasonal"
  },
  {
    id: 3,
    name: "Hass Avocados",
    price: 5.99,
    category: "fruits-vegetables",
    categoryLabel: "Fruits & Vegetables",
    description: "Perfectly ripe Hass avocados, creamy and rich. Ideal for guacamole, toast, or salads.",
    unit: "pack of 3",
    emoji: "🥑",
    inStock: true,
    rating: 4.6,
    badge: null
  },
  {
    id: 4,
    name: "Red Apples",
    price: 3.49,
    category: "fruits-vegetables",
    categoryLabel: "Fruits & Vegetables",
    description: "Crisp and sweet red apples, locally sourced from orchards. A perfect healthy snack.",
    unit: "per kg",
    emoji: "🍎",
    inStock: true,
    rating: 4.5,
    badge: "Local"
  },
  {
    id: 5,
    name: "Fresh Mangoes",
    price: 6.99,
    category: "fruits-vegetables",
    categoryLabel: "Fruits & Vegetables",
    description: "Tropical Alphonso mangoes with a rich, aromatic flavor. The king of fruits at its finest.",
    unit: "pack of 2",
    emoji: "🥭",
    inStock: true,
    rating: 4.9,
    badge: "Premium"
  },

  // ─── Dairy & Eggs ────────────────────────────────────
  {
    id: 6,
    name: "Whole Milk",
    price: 3.99,
    category: "dairy-eggs",
    categoryLabel: "Dairy & Eggs",
    description: "Farm-fresh whole milk, pasteurized and homogenized. Rich, creamy taste in every glass.",
    unit: "1 gallon",
    emoji: "🥛",
    inStock: true,
    rating: 4.7,
    badge: null
  },
  {
    id: 7,
    name: "Greek Yogurt",
    price: 5.49,
    category: "dairy-eggs",
    categoryLabel: "Dairy & Eggs",
    description: "Thick and creamy Greek yogurt with live cultures. High in protein, perfect with berries and granola.",
    unit: "500g",
    emoji: "🫙",
    inStock: true,
    rating: 4.8,
    badge: "High Protein"
  },
  {
    id: 8,
    name: "Free-Range Eggs",
    price: 6.49,
    category: "dairy-eggs",
    categoryLabel: "Dairy & Eggs",
    description: "Dozen free-range eggs from pasture-raised hens. Richer yolks and better flavor.",
    unit: "dozen",
    emoji: "🥚",
    inStock: true,
    rating: 4.9,
    badge: "Free Range"
  },
  {
    id: 9,
    name: "Cheddar Cheese",
    price: 7.99,
    category: "dairy-eggs",
    categoryLabel: "Dairy & Eggs",
    description: "Aged sharp cheddar cheese with a bold, tangy flavor. Perfect for sandwiches and cooking.",
    unit: "400g block",
    emoji: "🧀",
    inStock: true,
    rating: 4.6,
    badge: "Aged"
  },
  {
    id: 10,
    name: "Unsalted Butter",
    price: 4.99,
    category: "dairy-eggs",
    categoryLabel: "Dairy & Eggs",
    description: "Premium unsalted butter made from fresh cream. Essential for baking and cooking.",
    unit: "250g",
    emoji: "🧈",
    inStock: true,
    rating: 4.5,
    badge: null
  },

  // ─── Bakery ──────────────────────────────────────────
  {
    id: 11,
    name: "Sourdough Bread",
    price: 5.99,
    category: "bakery",
    categoryLabel: "Bakery",
    description: "Artisan sourdough bread with a crispy crust and soft, tangy interior. Freshly baked daily.",
    unit: "loaf",
    emoji: "🍞",
    inStock: true,
    rating: 4.9,
    badge: "Artisan"
  },
  {
    id: 12,
    name: "Butter Croissants",
    price: 8.49,
    category: "bakery",
    categoryLabel: "Bakery",
    description: "Flaky, buttery croissants made with imported French butter. Light and airy perfection.",
    unit: "pack of 4",
    emoji: "🥐",
    inStock: true,
    rating: 4.8,
    badge: "French Style"
  },
  {
    id: 13,
    name: "Blueberry Muffins",
    price: 6.99,
    category: "bakery",
    categoryLabel: "Bakery",
    description: "Moist, fluffy muffins loaded with fresh blueberries. A perfect breakfast treat.",
    unit: "pack of 4",
    emoji: "🧁",
    inStock: true,
    rating: 4.7,
    badge: null
  },
  {
    id: 14,
    name: "Everything Bagels",
    price: 4.49,
    category: "bakery",
    categoryLabel: "Bakery",
    description: "Classic everything bagels topped with sesame, poppy seeds, garlic, and onion flakes.",
    unit: "pack of 6",
    emoji: "🥯",
    inStock: true,
    rating: 4.6,
    badge: "Popular"
  },

  // ─── Beverages ───────────────────────────────────────
  {
    id: 15,
    name: "Fresh Orange Juice",
    price: 6.99,
    category: "beverages",
    categoryLabel: "Beverages",
    description: "100% freshly squeezed orange juice, not from concentrate. Pure sunshine in a bottle.",
    unit: "1 liter",
    emoji: "🍊",
    inStock: true,
    rating: 4.8,
    badge: "Fresh Squeezed"
  },
  {
    id: 16,
    name: "Organic Green Tea",
    price: 8.99,
    category: "beverages",
    categoryLabel: "Beverages",
    description: "Premium organic green tea leaves from Japanese highlands. Delicate, grassy flavor with health benefits.",
    unit: "50 bags",
    emoji: "🍵",
    inStock: true,
    rating: 4.7,
    badge: "Organic"
  },
  {
    id: 17,
    name: "Sparkling Water",
    price: 3.49,
    category: "beverages",
    categoryLabel: "Beverages",
    description: "Naturally carbonated mineral water with fine bubbles. Refreshing and sodium-free.",
    unit: "pack of 6",
    emoji: "💧",
    inStock: true,
    rating: 4.4,
    badge: null
  },
  {
    id: 18,
    name: "Cold Brew Coffee",
    price: 9.99,
    category: "beverages",
    categoryLabel: "Beverages",
    description: "Smooth, bold cold brew coffee steeped for 18 hours. Low acidity, naturally sweet.",
    unit: "1 liter",
    emoji: "☕",
    inStock: true,
    rating: 4.9,
    badge: "Craft"
  },

  // ─── Snacks ──────────────────────────────────────────
  {
    id: 19,
    name: "Mixed Nuts",
    price: 11.99,
    category: "snacks",
    categoryLabel: "Snacks",
    description: "Premium roasted and salted mixed nuts — almonds, cashews, walnuts, and pecans.",
    unit: "500g",
    emoji: "🥜",
    inStock: true,
    rating: 4.7,
    badge: "Premium"
  },
  {
    id: 20,
    name: "Dark Chocolate 72%",
    price: 5.49,
    category: "snacks",
    categoryLabel: "Snacks",
    description: "Single-origin dark chocolate with 72% cocoa. Rich, complex flavor with hints of berry.",
    unit: "200g bar",
    emoji: "🍫",
    inStock: true,
    rating: 4.8,
    badge: "Single Origin"
  },
  {
    id: 21,
    name: "Sea Salt Chips",
    price: 3.99,
    category: "snacks",
    categoryLabel: "Snacks",
    description: "Crispy kettle-cooked potato chips with a touch of sea salt. Irresistibly crunchy.",
    unit: "300g",
    emoji: "🥔",
    inStock: true,
    rating: 4.5,
    badge: "Kettle Cooked"
  },
  {
    id: 22,
    name: "Granola Bars",
    price: 7.49,
    category: "snacks",
    categoryLabel: "Snacks",
    description: "Chewy oat and honey granola bars with dark chocolate chips. Perfect for on-the-go energy.",
    unit: "box of 8",
    emoji: "🌾",
    inStock: true,
    rating: 4.6,
    badge: null
  },

  // ─── Pantry Essentials ───────────────────────────────
  {
    id: 23,
    name: "Extra Virgin Olive Oil",
    price: 12.99,
    category: "pantry",
    categoryLabel: "Pantry Essentials",
    description: "Cold-pressed extra virgin olive oil from Mediterranean olives. Perfect for cooking and dressing.",
    unit: "750ml",
    emoji: "🫒",
    inStock: true,
    rating: 4.9,
    badge: "Cold Pressed"
  },
  {
    id: 24,
    name: "Basmati Rice",
    price: 8.99,
    category: "pantry",
    categoryLabel: "Pantry Essentials",
    description: "Long-grain aged basmati rice with a delicate, nutty aroma. Fluffy and fragrant every time.",
    unit: "2 kg",
    emoji: "🍚",
    inStock: true,
    rating: 4.7,
    badge: "Aged"
  },
  {
    id: 25,
    name: "Italian Pasta",
    price: 3.49,
    category: "pantry",
    categoryLabel: "Pantry Essentials",
    description: "Bronze-cut Italian penne pasta made with durum wheat semolina. Authentic texture and taste.",
    unit: "500g",
    emoji: "🍝",
    inStock: true,
    rating: 4.6,
    badge: "Imported"
  },
  {
    id: 26,
    name: "Raw Honey",
    price: 10.99,
    category: "pantry",
    categoryLabel: "Pantry Essentials",
    description: "Unfiltered raw wildflower honey, rich in natural enzymes. Ethically sourced from local apiaries.",
    unit: "500g",
    emoji: "🍯",
    inStock: true,
    rating: 4.8,
    badge: "Raw & Local"
  }
];

module.exports = products;
