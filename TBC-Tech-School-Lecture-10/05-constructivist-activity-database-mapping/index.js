/**
 * index.js: პროდუქტების ამოკითხვა და რეფერენსის გაშლა (populate)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

async function displayStoreData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB.\n");

    console.log("=== 1. პროდუქტების წამოღება POPULATE-ის გარეშე ===");
    const rawProducts = await Product.find().select('title price createdBy');
    console.log(rawProducts);
    // createdBy იქნება უბრალო ObjectId: "65e0ab...123"

    console.log("\n=== 2. პროდუქტების წამოღება .populate('createdBy')-ით ===");
    // populate ცვლის ObjectId-ს რეალური User დოკუმენტით!
    const populatedProducts = await Product.find()
      .populate('createdBy', 'fullName email phoneNumber -_id')
      .sort({ price: -1 });

    populatedProducts.forEach(prod => {
      console.log(`🛍️ პროდუქტი: "${prod.title}"`);
      console.log(`   ფასი: ${prod.price} GEL`);
      console.log(`   გამყიდველი: ${prod.createdBy.fullName} (${prod.createdBy.email})`);
      console.log(`   ტელეფონი: ${prod.createdBy.phoneNumber}`);
      console.log('----------------------------------------------------');
    });

  } catch (error) {
    console.error("შეცდომა:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

displayStoreData();
