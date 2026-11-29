/**
 * მაგალითი 2: მრავალფეროვანი ტიპები, მასივები და ჩაშენებული ქვე-სქემები (Subdocuments)
 */
const mongoose = require('mongoose');

// მისამართის ქვე-სქემა (Subdocument Schema)
const addressSchema = new mongoose.Schema({
  city: { type: String, required: true },
  street: { type: String, required: true },
  zipCode: { type: String, default: "0100" }
}, { _id: false }); // _id: false თუ ქვე-ობიექტს ცალკე ID არ სჭირდება

// მთავარი პროდუქტის სქემა
const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: [100, 'სათაური არ უნდა აღემატებოდეს 100 სიმბოლოს']
  },
  price: {
    type: Number,
    required: true,
    min: [0, 'ფასი უნდა იყოს დადებითი']
  },
  tags: [String], // სტრიქონების მასივი: ['electronics', 'laptop', 'apple']
  metadata: {
    viewsCount: { type: Number, default: 0 },
    rating: { type: Number, min: 1, max: 5, default: 5 }
  },
  warehouseAddress: addressSchema, // ჩაშენებული ქვე-დოკუმენტი
  inStock: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

// ტესტირება მეხსიერებაში
const sampleProduct = new Product({
  title: "MacBook Pro 16",
  price: 6500,
  tags: ["apple", "laptop", "m3"],
  warehouseAddress: {
    city: "თბილისი",
    street: "ჭავჭავაძის გამზ. 74"
  }
});

console.log("=== ჩაშენებული სქემების მქონე პროდუქტის მოდელი ===");
console.log(JSON.stringify(sampleProduct, null, 2));
