/**
 * 04-crud-operations/server.js: სრული Express REST API სერვერი Mongoose-ით
 * 
 * აქ წინა ლექციაზე ნასწავლი Express.js მარშრუტები (GET, POST, PUT, DELETE, req.params, req.body)
 * პირდაპირ უკავშირდება Mongoose CRUD ოპერაციებს.
 */
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3004;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

// Middleware: JSON ტანის წასაკითხად
app.use(express.json());

// -------------------------------------------------------------
// 1. მოდელის განსაზღვრა
// -------------------------------------------------------------
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'სახელი სავალდებულოა'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'ელ.ფოსტა სავალდებულოა'],
    unique: true,
    lowercase: true,
    trim: true
  },
  age: {
    type: Number,
    min: [0, 'ასაკი არ შეიძლება იყოს უარყოფითი']
  },
  role: {
    type: String,
    enum: ['student', 'mentor', 'admin'],
    default: 'student'
  }
}, { timestamps: true });

const User = mongoose.model('UserApiDemo', userSchema);

// -------------------------------------------------------------
// 2. REST API მარშრუტები (CRUD)
// -------------------------------------------------------------

// [CREATE] POST /api/users - ახალი მომხმარებლის დამატება
app.post('/api/users', async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.status(201).json({
      success: true,
      message: 'მომხმარებელი წარმატებით შეიქმნა!',
      data: newUser
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ success: false, error: error.message });
    }
    if (error.code === 11000) {
      return res.status(409).json({ success: false, error: 'ელ.ფოსტა უკვე დაკავებულია!' });
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

// [READ ALL] GET /api/users - ყველა მომხმარებლის წამოღება (ფილტრაციით)
app.get('/api/users', async (req, res) => {
  try {
    const { role, limit = 10, page = 1 } = req.query;
    const filter = {};
    if (role) filter.role = role;

    const skip = (Number(page) - 1) * Number(limit);
    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await User.countDocuments(filter);

    res.json({
      success: true,
      count: users.length,
      total,
      data: users
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// [READ ONE] GET /api/users/:id - კონკრეტული მომხმარებელი ID-ით
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'მომხმარებელი ვერ მოიძებნა' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: 'არასწორი ID ფორმატი', error: error.message });
  }
});

// [UPDATE] PUT /api/users/:id - მომხმარებლის განახლება
app.put('/api/users/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // new: true აბრუნებს განახლებულ ობიექტს!
    );
    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'მომხმარებელი ვერ მოიძებნა' });
    }
    res.json({ success: true, message: 'მონაცემები განახლდა', data: updatedUser });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// [DELETE] DELETE /api/users/:id - მომხმარებლის წაშლა
app.delete('/api/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ success: false, message: 'მომხმარებელი ვერ მოიძებნა' });
    }
    res.json({ success: true, message: 'მომხმარებელი წაიშალა', data: deletedUser });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// -------------------------------------------------------------
// 3. სერვერის გაშვება
// -------------------------------------------------------------
async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ დაკავშირებულია MongoDB-სთან.');
    app.listen(PORT, () => {
      console.log(`🚀 Express CRUD API სერვერი მუშაობს პორტზე: http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ ბაზის შეცდომა:', err.message);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer, User };
