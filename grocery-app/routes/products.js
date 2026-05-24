const express = require('express');
const router = express.Router();
const categoriesRouter = express.Router();
const products = require('../data/products');

// ─── GET /api/products ──────────────────────────────────
// List all products with optional filtering & sorting
router.get('/', (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let filtered = [...products];

    // Filter by category
    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category);
    }

    // Search by name or description
    if (search) {
      const q = search.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    res.json({
      success: true,
      data: filtered,
      total: filtered.length
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET /api/products/:id ─────────────────────────────
// Get a single product by ID
router.get('/:id', (req, res) => {
  try {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── GET /api/categories ───────────────────────────────
// Get all unique categories
categoriesRouter.get('/', (req, res) => {
  try {
    const categoryMap = {};
    products.forEach(p => {
      if (!categoryMap[p.category]) {
        categoryMap[p.category] = {
          slug: p.category,
          label: p.categoryLabel,
          count: 0,
          emoji: ''
        };
      }
      categoryMap[p.category].count++;
    });

    // Assign category emojis
    const categoryEmojis = {
      'fruits-vegetables': '🥬',
      'dairy-eggs': '🥛',
      'bakery': '🥖',
      'beverages': '🥤',
      'snacks': '🍿',
      'pantry': '🏪'
    };

    const categories = Object.values(categoryMap).map(c => ({
      ...c,
      emoji: categoryEmojis[c.slug] || '📦'
    }));

    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
module.exports.categoriesRouter = categoriesRouter;
