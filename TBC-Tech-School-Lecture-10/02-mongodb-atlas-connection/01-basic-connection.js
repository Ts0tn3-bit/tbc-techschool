/**
 * მაგალითი 1: საბაზისო კავშირი MongoDB Atlas-თან Mongoose-ის გამოყენებით
 */
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); //
const mongoose = require('mongoose');

// MONGODB_URI იკითხება .env ფაილიდან
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';
console.log(MONGODB_URI)
async function connectToDatabase() {
  try {
    console.log("⏳ მონაცემთა ბაზასთან დაკავშირება...");

    // mongoose.connect აბრუნებს Promise-ს
    await mongoose.connect(MONGODB_URI);

    console.log("✅ წარმატებით დაუკავშირდა MongoDB Atlas-ს!");
    console.log(`📦 აქტიური ბაზა: ${mongoose.connection.name}`);
    console.log(`🌐 ჰოსტი: ${mongoose.connection.host}`);
  } catch (error) {
    console.error("❌ კავშირის შეცდომა:", error.message);
  } finally {
    // სატესტო სკრიპტის დასასრულებლად ვხურავთ კავშირს
    await mongoose.connection.close();
    console.log("🔒 კავშირი დაიხურა.");
  }
}

connectToDatabase();
