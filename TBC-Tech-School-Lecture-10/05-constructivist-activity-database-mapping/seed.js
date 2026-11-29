/**
 * seed.js: პირველი მონაცემების ჩაწერა (Data Seeding)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("🌱 ბაზასთან კავშირი დამყარებულია. ვიწყებთ Seeding-ს...");

    // 1. ძველი სატესტო მონაცემების გასუფთავება
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log("🧹 ძველი მონაცემები გასუფთავდა.");

    // 2. მომხმარებლების შექმნა
    const seller = await User.create({
      fullName: "თენგიზ ჩხეიძე",
      email: "tengiz.seller@example.com",
      role: "seller",
      phoneNumber: "+995599112233",
      address: {
        city: "თბილისი",
        street: "რუსთაველის გამზ. 12",
        zipCode: "0108"
      }
    });

    const buyer = await User.create({
      fullName: "ნინო გელოვანი",
      email: "nino.buyer@example.com",
      role: "buyer",
      phoneNumber: "+995577445566",
      address: {
        city: "ბათუმი",
        street: "მემედ აბაშიძის 25",
        zipCode: "6010"
      }
    });

    console.log(`👤 შეიქმნა 2 მომხმარებელი: ${seller.fullName} (seller) და ${buyer.fullName} (buyer)`);

    // 3. პროდუქტების შექმნა, რომლებიც დაკავშირებულია seller-თან
    const products = await Product.insertMany([
      {
        title: "iPhone 15 Pro",
        description: "128GB, Natural Titanium, სრულიად ახალი",
        price: 3200,
        category: "Electronics",
        stock: 5,
        createdBy: seller._id // რეფერენსი!
      },
      {
        title: "უსადენო ყურსასმენი Sony WH-1000XM5",
        description: "ხმაურის ჩახშობის საუკეთესო სისტემა",
        price: 950,
        category: "Electronics",
        stock: 12,
        createdBy: seller._id
      },
      {
        title: "სუფთა კოდი (Clean Code) - წიგნი",
        description: "რობერტ მარტინის ლეგენდარული წიგნი",
        price: 85,
        category: "Books",
        stock: 20,
        createdBy: seller._id
      }
    ]);

    console.log(`📦 შეიქმნა ${products.length} პროდუქტი გამყიდველის რეფერენსით.`);
    console.log("🎉 Seeding წარმატებით დასრულდა!");

  } catch (error) {
    console.error("❌ Seeding-ის შეცდომა:", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔒 კავშირი დაიხურა.");
  }
}

seedDatabase();
