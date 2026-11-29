/**
 * 06-ai-schema-and-validation-strategy/server.js
 * 
 * AI-ის დახმარებით შემუშავებული ცენტრალიზებული Error-Handling Middleware
 * Express.js-სა და Mongoose-სთვის.
 */
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// სქემა ქართული რეგექსით
const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'სახელი სავალდებულოა'] },
  phone: {
    type: String,
    required: [true, 'ტელეფონი სავალდებულოა'],
    validate: {
      validator: v => /^\+995[57]\d{8}$/.test(v),
      message: 'ტელეფონის ფორმატი არასწორია (+995XXXXXXXXX)'
    }
  },
  email: {
    type: String,
    required: [true, 'ელ.ფოსტა სავალდებულოა'],
    unique: true
  }
});

const User = mongoose.model('AiUserDemo', userSchema);

// მარშრუტი
app.post('/api/ai-users', async (req, res, next) => {
  try {
    const user = new User(req.body);
    await user.validate(); // ან user.save() ბაზის დროს
    res.status(201).json({ success: true, user });
  } catch (error) {
    // შეცდომას გადავცემთ Express-ის ცენტრალიზებულ Error Handler-ს!
    next(error);
  }
});

// -------------------------------------------------------------
// AI-ის მიერ შემუშავებული ცენტრალიზებული Error Handling Middleware
// -------------------------------------------------------------
app.use((err, req, res, next) => {
  console.error('🛑 [Error Middleware დაჭერილია შეცდომა]:', err.name);

  // 1. Mongoose Validation Error (მაგ: required, regex, enum)
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(el => el.message);
    return res.status(400).json({
      status: 'fail',
      errorType: 'ValidationError',
      messages: errors
    });
  }

  // 2. Mongoose Cast Error (მაგ: არასწორი ObjectId ფორმატი /api/users/123)
  if (err.name === 'CastError') {
    return res.status(400).json({
      status: 'fail',
      errorType: 'CastError',
      message: `არასწორი ფორმატი ველისთვის: ${err.path} (${err.value})`
    });
  }

  // 3. MongoDB დუბლიკატის შეცდომა (Unique constraint)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      status: 'fail',
      errorType: 'DuplicateKey',
      message: `${field} უკვე არსებობს ბაზაში: ${err.keyValue[field]}`
    });
  }

  // 4. სხვა გაუთვალისწინებელი შეცდომები
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message || 'სერვერის შიდა შეცდომა'
  });
});

if (require.main === module) {
  const PORT = 3006;
  app.listen(PORT, () => {
    console.log(`🤖 AI Error Handler სერვერი მუშაობს: http://localhost:${PORT}`);
    console.log(`ტესტისთვის გააგზავნეთ არასწორი POST /api/ai-users მოთხოვნა.`);
  });
}

module.exports = app;
