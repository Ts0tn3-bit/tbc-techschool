/**
 * 04-delete.js: მონაცემების წაშლა
 */
require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); //

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
}, { timestamps: true });

const User = mongoose.model('UserCrudDemo', userSchema);

async function runDeleteExamples() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB.");

    // 1. ერთი კონკრეტული მომხმარებლის წაშლა ID-ით
    const userToDelete = await User.findOne();
    if (userToDelete) {
      const deletedDoc = await User.findByIdAndDelete(userToDelete._id);
      console.log(`🗑️ წაიშალა მომხმარებელი ID-ით: ${deletedDoc.name} (${deletedDoc._id})`);
    }

    // 2. პირობით წაშლა (deleteMany)
    // მაგალითად: წავშალოთ ყველა 18 წელზე ნაკლები ასაკის ჩანაწერი
    const deleteResult = await User.deleteMany({ age: { $lt: 18 } });
    console.log(`🗑️ წაიშალა ${deleteResult.deletedCount} ჩანაწერი (deleteMany)`);

  } catch (error) {
    console.error("შეცდომა:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

runDeleteExamples();
