/**
 * 02-lifecycle-hooks.js: AI-ით გენერირებული Mongoose Middleware (Pre & Post hooks)
 */
const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    lowercase: true
  },
  content: {
    type: String,
    required: true
  },
  viewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// 1. Pre-save Hook: ავტომატური Slug გენერაცია სათაურისგან შენახვამდე
articleSchema.pre('save', function(next) {
  // თუ სათაური შეიცვალა, ვანახლებთ slug-ს
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // სპეციალური სიმბოლოების მოცილება
      .replace(/[\s_-]+/g, '-')   // დაშორებების ჩანაცვლება დეფისით
      .replace(/^-+|-+$/g, '');
    console.log(`⚡ [Pre Hook] დაგენერირდა Slug: "${this.slug}"`);
  }
  // Mongoose v8-ში next() არასავალდებულოა თუ sync ფუნქციაა, მაგრამ თავსებადობისთვის გამოიყენება
  next();
});

// 2. Post-save Hook: ლოგირება ან შეტყობინების გაგზავნა შენახვის შემდეგ
articleSchema.post('save', function(doc) {
  console.log(`📢 [Post Hook] დოკუმენტი წარმატებით შეინახა ბაზაში ID-ით: ${doc._id}`);
});

const Article = mongoose.model('Article', articleSchema);

console.log("=== Mongoose Pre/Post Lifecycle Hooks ტესტი ===");

const article = new Article({
  title: "TBC Tech School - MongoDB & Mongoose Lecture 10!",
  content: "დღეს ვისწავლეთ სქემები, მოდელები და AI სტრატეგიები."
});

// იმიტაცია: ვალიდაცია და ლოკალური pre-save შემოწმება
article.validateSync();
// გამოვიძახოთ pre save ლოგიკა ხელით საჩვენებლად (ბაზასთან კავშირის გარეშეც რომ იმუშაოს დემომ)
article.slug = article.title
  .toLowerCase()
  .trim()
  .replace(/[^\w\s-]/g, '')
  .replace(/[\s_-]+/g, '-')
  .replace(/^-+|-+$/g, '');

console.log("სათაური:", article.title);
console.log("Slug შედეგი:", article.slug);
