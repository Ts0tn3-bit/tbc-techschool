/**
 * მაგალითი 3: Express.js სერვერის დაკავშირება MongoDB Atlas-თან
 * 
 * აქ ერთიანდება წინა ლექციის მასალა (Express სერვერი და მარშრუტიზაცია)
 * და დღევანდელი ლექცია (Mongoose კავშირი Atlas Cloud-თან).
 */
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tbc_tech_school';

// Middleware JSON ტანის (req.body) დასაპარსად (წინა ლექციიდან)
app.use(express.json());

// 1. მარშრუტები (Express Routing წინა ლექციიდან)
app.get('/', (req, res) => {
  res.send('<h1>TBC Tech School - Express + MongoDB Server</h1>');
});

// მარშრუტი ბაზის სტატუსის შესამოწმებლად
app.get('/api/db-status', (req, res) => {
  const states = {
    0: 'disconnected (გათიშულია)',
    1: 'connected (დაკავშირებულია)',
    2: 'connecting (უერთდება)',
    3: 'disconnecting (ითიშება)'
  };

  const stateCode = mongoose.connection.readyState;
  res.json({
    status: stateCode === 1 ? 'OK' : 'Warning',
    database: mongoose.connection.name || 'Not connected yet',
    connectionState: states[stateCode] || 'Unknown'
  });
});

// 2. სერვერის გაშვების საუკეთესო პრაქტიკა:
// ჯერ ვუკავშირდებით მონაცემთა ბაზას და მხოლოდ წარმატებული კავშირის შემდეგ ვუშვებთ Express სერვერს!
async function startServer() {
  try {
    console.log('⏳ ვუკავშირდებით MongoDB-ს...');
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ MongoDB-სთან კავშირი წარმატებით დამყარდა!');

    app.listen(PORT, () => {
      console.log(`🚀 Express სერვერი მუშაობს პორტზე: http://localhost:${PORT}`);
      console.log(`🔗 შეამოწმეთ ბაზის სტატუსი: http://localhost:${PORT}/api/db-status`);
    });
  } catch (error) {
    console.error('❌ ბაზასთან დაკავშირება ვერ მოხერხდა:', error.message);
    console.log('⚠️ Express სერვერი არ გაეშვა, რადგან ბაზა მიუწვდომელია.');
  }
}

// გაშვება მხოლოდ მაშინ, როცა უშუალოდ ეს ფაილი ეშვება
if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
