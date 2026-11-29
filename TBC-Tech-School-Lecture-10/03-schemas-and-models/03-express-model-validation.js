/**
 * მაგალითი 3: Mongoose სქემის ვალიდაცია Express-ის მარშრუტში
 * 
 * აჩვენებს, თუ როგორ იჭერს Express-ის Controller-ი Mongoose-ის 
 * ვალიდაციის შეცდომებს (ValidationError) და უბრუნებს კლიენტს 400 Bad Request-ს.
 */
const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const app = express();
app.use(express.json());

// მომხმარებლის სქემა
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'სახელი აუცილებელია'],
    trim: true,
    minlength: [2, 'სახელი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან']
  },
  email: {
    type: String,
    required: [true, 'ელ.ფოსტა აუცილებელია'],
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'არასწორი ელ.ფოსტის ფორმატი']
  },
  course: {
    type: String,
    required: true,
    enum: {
      values: ['Node.js', 'React', 'Python', 'DevOps'],
      message: '{VALUE} კურსი არ არსებობს! აირჩიეთ: Node.js, React, Python, DevOps'
    }
  },
  age: {
    type: Number,
    min: [14, 'ასაკი უნდა იყოს მინიმუმ 14 წელი'],
    max: [100, 'არარეალური ასაკი']
  }
});

const Student = mongoose.model('StudentValidationDemo', studentSchema);

// POST: Express მარშრუტი, სადაც req.body მოწმდება Mongoose-ით
app.post('/api/students', async (req, res) => {
  try {
    // 1. ვქმნით Mongoose დოკუმენტს მეხსიერებაში
    const student = new Student(req.body);

    // 2. ვალიდაციის გაშვება
    await student.validate();

    // თუ ბაზასთან კავშირი არაა, სიმულაციას ვუკეთებთ წარმატებულ შექმნას
    res.status(201).json({
      success: true,
      message: 'მონაცემებმა წარმატებით გაიარა სქემის ვალიდაცია!',
      data: student
    });
  } catch (error) {
    // Mongoose ვალიდაციის შეცდომების ფორმატირება
    if (error.name === 'ValidationError') {
      const formattedErrors = {};
      Object.keys(error.errors).forEach(key => {
        formattedErrors[key] = error.errors[key].message;
      });

      return res.status(400).json({
        success: false,
        errorType: 'ValidationError',
        errors: formattedErrors
      });
    }

    res.status(500).json({ success: false, message: 'სერვერის შეცდომა', details: error.message });
  }
});

if (require.main === module) {
  const PORT = 3002;
  app.listen(PORT, () => {
    console.log(`🚀 Express Validation სერვერი გაეშვა: http://localhost:${PORT}`);
    console.log(`📝 გააგზავნეთ POST მოთხოვნა /api/students მისამართზე JSON ტანით.`);
  });
}

module.exports = app;
