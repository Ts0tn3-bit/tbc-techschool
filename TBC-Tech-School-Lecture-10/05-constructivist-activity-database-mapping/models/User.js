/**
 * models/User.js: მომხმარებლის რეალური სქემა
 */
const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  city: { type: String, required: true },
  street: { type: String, required: true },
  zipCode: { type: String, default: "0100" }
}, { _id: false });

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'სრული სახელის მითითება სავალდებულოა'],
    trim: true,
    minlength: [3, 'სახელი უნდა იყოს მინიმუმ 3 სიმბოლო']
  },
  email: {
    type: String,
    required: [true, 'ელ.ფოსტა სავალდებულოა'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'არასწორი ელ.ფოსტის ფორმატი']
  },
  role: {
    type: String,
    enum: ['buyer', 'seller', 'admin'],
    default: 'buyer'
  },
  phoneNumber: {
    type: String,
    trim: true
  },
  address: addressSchema // Embedded Subdocument
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
