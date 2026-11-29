/**
 * 01-create.js: მონაცემების შექმნა და შენახვა ბაზაში
 */
require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); //
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: Number
}, { timestamps: true });

const User = mongoose.model('UserCrudDemo', userSchema);

async function runCreateExamples() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB.");

    // მეთოდი 1: Model.create() - ყველაზე გავრცელებული და მოსახერხებელი
    const user1 = await User.create({
      name: "გიორგი გიორგაძე",
      email: `giorgi_${Date.now()}@example.com`,
      age: 21
    });
    console.log("✅ მომხმარებელი 1 შეიქმნა (Model.create):", user1);

    // მეთოდი 2: new Model() + .save() - გამოსადეგია, როცა შენახვამდე ლოგიკა გვაქვს
    const userInstance = new User({
      name: "მარიამ კაპანაძე",
      email: `mariam_${Date.now()}@example.com`,
      age: 24
    });
    const user2 = await userInstance.save();
    console.log("✅ მომხმარებელი 2 შეიქმნა (.save):", user2);

    // მეთოდი 3: Model.insertMany() - მასობრივი ჩაწერა
    const batchUsers = await User.insertMany([
      { name: "დავით მაისურაძე", email: `davit_${Date.now()}@example.com`, age: 28 },
      { name: "სალომე ხუციშვილი", email: `salome_${Date.now()}@example.com`, age: 19 }
    ]);
    console.log(`✅ ჩაიწერა ${batchUsers.length} მომხმარებელი ერთდროულად (insertMany).`);

  } catch (error) {
    console.error("შეცდომა:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

runCreateExamples();
