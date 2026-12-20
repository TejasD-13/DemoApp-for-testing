const express = require('express');
const router = express.Router();

const products = [
  {
    id: 1,
    name: 'Laptop',
    category: 'Electronics',
    price: 55000,
  },
  {
    id: 2,
    name: 'Mechanical Keyboard',
    category: 'Accessories',
    price: 3500,
  },
  {
    id: 3,
    name: 'Office Chair',
    category: 'Furniture',
    price: 8500,
  },
  {
    id: 4,
    name: 'Wireless Mouse',
    category: 'Accessories',
    price: 1200,
  },
];

// GET /api/products - Return all products
router.get('/', (req, res) => {
  res.status(200).json(products);
});

module.exports = router;
