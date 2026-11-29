/**
 * models/Product.js: პროდუქტის რეალური სქემა
 */
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'პროდუქტის სათაური სავალდებულოა'],
    trim: true,
    minlength: [2, 'სათაური უნდა იყოს მინიმუმ 2 სიმბოლო']
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  price: {
    type: Number,
    required: [true, 'ფასის მითითება სავალდებულოა'],
    min: [0.01, 'ფასი უნდა იყოს 0-ზე მეტი']
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Clothing', 'Books', 'Home', 'Other']
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'ნაშთი არ შეიძლება იყოს უარყოფითი']
  },
  // რეფერენსი User მოდელზე (ვინ დაამატა/ყიდის ამ პროდუქტს)
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'პროდუქტს აუცილებლად უნდა ჰყავდეს ავტორი/გამყიდველი']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
