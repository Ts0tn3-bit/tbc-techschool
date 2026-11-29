/**
 * მაგალითი 2: პროდუქშენ-დონის კავშირი Event Listener-ებითა და Graceful Shutdown-ით
 */
require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
// 1. Connection Events - მოვლენების მონიტორინგი
mongoose.connection.on('connected', () => {
  console.log('📡 [Event] Mongoose წარმატებით დაუკავშირდა ბაზას.');
});

mongoose.connection.on('error', (err) => {
  console.error('⚠️ [Event] Mongoose კავშირის შეცდომა:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('🔌 [Event] Mongoose გაითიშა ბაზიდან.');
});

// 2. Graceful Shutdown - სერვერის გათიშვისას (Ctrl+C) კავშირის კულტურულად დახურვა
process.on('SIGINT', async () => {
  console.log('\n🛑 მიღებულია SIGINT სიგნალი. ბაზასთან კავშირი იხურება...');
  await mongoose.connection.close();
  console.log('👋 Mongoose კავშირი დაიხურა. პროცესი წყდება.');
  process.exit(0);
});

async function main() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000 // 5 წამი ტაიმაუტი თუ Atlas მიუწვდომელია
    });

    console.log('🚀 აპლიკაცია მუშაობს! დააჭირეთ Ctrl+C გასათიშად.');
  } catch (err) {
    console.error('❌ საწყისი კავშირის შეცდომა:', err.message);
  }
}

main();
