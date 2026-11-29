/**
 * 02-read.js: მონაცემების წაკითხვა, ფილტრაცია და პაგინაცია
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

async function runReadExamples() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB.");

    // 1. ყველა ჩანაწერის წამოღება
    const allUsers = await User.find();
    console.log(`🔎 სულ ბაზაშია: ${allUsers.length} მომხმარებელი`);

    // 2. ფილტრაცია ოპერატორებით ($gte: greater than or equal)
    const adults = await User.find({ age: { $gte: 21 } });
    console.log(`🔎 21 წლის ან უფროსი: ${adults.length} მომხმარებელი`);

    // 3. პროექცია (მხოლოდ კონკრეტული ველების არჩევა .select())
    const projections = await User.find()
      .select('name email -_id') // _id ამოღებულია
      .limit(3);
    console.log("🔎 პროექცია (მხოლოდ name და email):", projections);

    // 4. დალაგება (Sorting) და პაგინაცია (Pagination)
    const sortedPage = await User.find()
      .sort({ createdAt: -1 }) // უახლესი პირველი
      .skip(0)                 // გამოტოვე N ჩანაწერი
      .limit(2);               // წამოიღე მხოლოდ 2
    console.log("🔎 უახლესი 2 მომხმარებელი:", sortedPage);

    // 5. ერთის პოვნა (findOne)
    const singleUser = await User.findOne({ name: /გიორგი/i }); // Regex ძებნა
    console.log("🔎 ნაპოვნია Regex-ით:", singleUser?.name);

  } catch (error) {
    console.error("შეცდომა:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

runReadExamples();
