/**
 * 03-update.js: მონაცემების განახლება
 */
require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: { type: Number, min: 0 }
}, { timestamps: true });

const User = mongoose.model('UserCrudDemo', userSchema);

async function runUpdateExamples() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to DB.");

    // ვიპოვოთ ნებისმიერი ერთი მომხმარებელი
    const user = await User.findOne();
    if (!user) {
      console.log("განახლებისთვის ჩანაწერი არ მოიძებნა. ჯერ გაუშვით 01-create.js");
      return;
    }

    console.log(`ძველი ასაკი: ${user.name} - ${user.age} წლის`);

    // მეთოდი 1: findByIdAndUpdate
    // მნიშვნელოვანი ოფციები:
    // { new: true } -> დააბრუნებს განახლებულ ობიექტს
    // { runValidators: true } -> შეამოწმებს სქემის ვალიდაციას
    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { $inc: { age: 1 } }, // $inc: ასაკის 1-ით გაზრდა
      { new: true, runValidators: true }
    );
    console.log(`✅ განახლდა findByIdAndUpdate-ით: ახალი ასაკი: ${updatedUser.age}`);

    // მეთოდი 2: updateMany (მასობრივი განახლება)
    const updateResult = await User.updateMany(
      { age: { $lt: 20 } },
      { $set: { isYoungStudent: true } }
    );
    console.log(`✅ მასობრივი განახლება (updateMany): შეცვლილია ${updateResult.modifiedCount} ჩანაწერი`);

  } catch (error) {
    console.error("შეცდომა:", error.message);
  } finally {
    await mongoose.connection.close();
  }
}

runUpdateExamples();
