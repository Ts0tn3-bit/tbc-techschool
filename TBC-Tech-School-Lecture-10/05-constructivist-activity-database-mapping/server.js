/**
 * 05-constructivist-activity-database-mapping/server.js
 * 
 * კონსტრუქტივისტული აქტივობა: სრული Express REST API მაღაზიისთვის
 * აერთიანებს Express Routing-ს, Middleware-ებს და Mongoose populate მექანიზმს.
 */
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const app = express();
const PORT = process.env.PORT || 3005;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

app.use(express.json());

// -------------------------------------------------------------
// 1. მომხმარებლების (Users) Express მარშრუტები
// -------------------------------------------------------------
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select('-__v');
    res.json({ success: true, count: users.length, data: users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, message: 'მომხმარებელი შეიქმნა!', data: user });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 2. პროდუქტების (Products) Express მარშრუტები (POPULATE-ით)
// -------------------------------------------------------------
app.get('/api/products', async (req, res) => {
  try {
    const { category, maxPrice } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (maxPrice) filter.price = { $lte: Number(maxPrice) };

    // მნიშვნელოვანი: populate('createdBy') ცვლის User-ის ID-ს რეალური გამყიდველის მონაცემებით!
    const products = await Product.find(filter)
      .populate('createdBy', 'fullName email phoneNumber address')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { title, price, category, stock, createdBy } = req.body;

    // ვამოწმებთ, არსებობს თუ არა მითითებული გამყიდველი ბაზაში
    const sellerExists = await User.findById(createdBy);
    if (!sellerExists) {
      return res.status(404).json({
        success: false,
        error: `გამყიდველი ID-ით ${createdBy} ვერ მოიძებნა!`
      });
    }

    const newProduct = await Product.create({
      title,
      price,
      category,
      stock,
      createdBy
    });

    res.status(201).json({
      success: true,
      message: 'პროდუქტი წარმატებით დაემატა!',
      data: newProduct
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// -------------------------------------------------------------
// 3. სერვერის გაშვება
// -------------------------------------------------------------
async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ დაკავშირებულია MongoDB Atlas-თან.');
    app.listen(PORT, () => {
      console.log(`🚀 E-Commerce Express API მუშაობს: http://localhost:${PORT}`);
      console.log(`🛍️ პროდუქტების სია (Populate-ით): http://localhost:${PORT}/api/products`);
      console.log(`👤 მომხმარებლების სია: http://localhost:${PORT}/api/users`);
    });
  } catch (err) {
    console.error('❌ შეცდომა:', err.message);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
