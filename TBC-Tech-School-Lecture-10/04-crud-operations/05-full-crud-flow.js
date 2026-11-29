/**
 * 05-full-crud-flow.js: სრული ციკლი თავიდან ბოლომდე (Create -> Read -> Update -> Delete)
 */
require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

const studentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  course: { type: String, required: true },
  score: { type: Number, default: 0 }
});

const Student = mongoose.model('StudentFlowDemo', studentSchema);

async function fullCrudFlow() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("🚀 [1. კავშირი] წარმატებით დავუკავშირდით ბაზას.\n");

    // 1. CREATE
    console.log("➕ [2. CREATE] ვქმნით ახალ სტუდენტს...");
    const createdStudent = await Student.create({
      firstName: "ლუკა",
      course: "Node.js & MongoDB",
      score: 85
    });
    console.log("შექმნილი დოკუმენტი:", createdStudent);

    // 2. READ
    console.log("\n📖 [3. READ] ვკითხულობთ სტუდენტს ID-ით...");
    const foundStudent = await Student.findById(createdStudent._id);
    console.log("ნაპოვნი სტუდენტი:", foundStudent);

    // 3. UPDATE
    console.log("\n✏️ [4. UPDATE] ვანახლებთ სტუდენტის ქულას 85 -> 95...");
    const updatedStudent = await Student.findByIdAndUpdate(
      createdStudent._id,
      { score: 95 },
      { new: true }
    );
    console.log("განახლებული დოკუმენტი:", updatedStudent);

    // 4. DELETE
    console.log("\n🗑️ [5. DELETE] ვშლით დოკუმენტს ტესტის დასასრულს...");
    const deletedStudent = await Student.findByIdAndDelete(createdStudent._id);
    console.log("წაშლილი დოკუმენტი:", deletedStudent._id);

    // შემოწმება წაშლის შემდეგ
    const checkAfterDelete = await Student.findById(createdStudent._id);
    console.log("მოიძებნა წაშლის შემდეგ?:", checkAfterDelete); // null

    console.log("\n✅ სრული CRUD ციკლი წარმატებით დასრულდა!");

  } catch (error) {
    console.error("❌ შეცდომა CRUD პროცესში:", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔒 კავშირი დაიხურა.");
  }
}

fullCrudFlow();
