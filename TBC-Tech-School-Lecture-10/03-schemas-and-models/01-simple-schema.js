/**
 * მაგალითი 1: მარტივი სქემა და მოდელი
 */
const mongoose = require('mongoose');

// 1. სქემის განსაზღვრა
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'სახელის მითითება სავალდებულოა'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'ელ.ფოსტის მითითება სავალდებულოა'],
    unique: true,
    lowercase: true,
    trim: true
  },
  age: {
    type: Number,
    min: [0, 'ასაკი არ შეიძლება იყოს უარყოფითი'],
    max: [120, 'ასაკი არარეალურია']
  },
  role: {
    type: String,
    enum: ['student', 'mentor', 'admin'],
    default: 'student'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  // ავტომატურად ქმნის createdAt და updatedAt ველებს
  timestamps: true
});

// 2. მოდელის შექმნა სქემის საფუძველზე
// პირველი პარამეტრი: 'User' -> MongoDB კოლექციას დაარქმევს 'users' (lowercase + plural)
const User = mongoose.model('User', userSchema);

console.log("=== მოდელის სტრუქტურა ===");
console.log("მოდელის სახელი:", User.modelName);
console.log("კოლექციის სახელი:", User.collection.name);
console.log("სქემის ველები:", Object.keys(userSchema.paths));

// 3. ლოკალური ინსტანსის შექმნა მეხსიერებაში (ბაზაში გაგზავნის გარეშე)
const testUser = new User({
  name: "  ნიკა კვარაცხელია  ",
  email: "NIKA@EXAMPLE.COM",
  age: 22
});

console.log("\nვალიდაციამდე და sanitize-მდე: '  ნიკა კვარაცხელია  ', 'NIKA@EXAMPLE.COM'");
console.log("Mongoose-ის მიერ დამუშავებული ობიექტი:");
console.log({
  name: testUser.name,       // trim გაკეთდა -> "ნიკა კვარაცხელია"
  email: testUser.email,     // lowercase გაკეთდა -> "nika@example.com"
  role: testUser.role,       // default დაჯდა -> "student"
  isActive: testUser.isActive // default დაჯდა -> true
});
