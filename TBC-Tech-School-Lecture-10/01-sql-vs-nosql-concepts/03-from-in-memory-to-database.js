/**
 * მაგალითი 3: მეხსიერებიდან (In-Memory Array) მონაცემთა ბაზამდე (MongoDB)
 * 
 * წინა ლექციაზე (შესავალი Node & Express-ში) მონაცემებს ვინახავდით 
 * ჩვეულებრივ JavaScript მასივში (let users = []).
 * პრობლემა: სერვერის გადატვირთვისას (restart) მონაცემები იკარგებოდა!
 * 
 * ამ ლექციაში მასივი ჩანაცვლდება Mongoose მოდელით და მონაცემთა ბაზით.
 */

const express = require('express');
const app = express();
app.use(express.json());

// -------------------------------------------------------------
// წინა ლექციის მიდგომა: მონაცემები ინახება RAM-ში (არასაიმედოა)
// -------------------------------------------------------------
let inMemoryUsers = [
  { id: 1, name: "გიორგი", email: "giorgi@example.com" }
];

// GET: წინა ლექციის მარშრუტი
app.get('/api/v1/in-memory-users', (req, res) => {
  res.json({
    storage: "RAM (In-Memory)",
    note: "სერვერის გათიშვისას ეს მონაცემები წაიშლება!",
    data: inMemoryUsers
  });
});

// POST: წინა ლექციის დამატება
app.post('/api/v1/in-memory-users', (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  inMemoryUsers.push(newUser);
  res.status(201).json({ message: "მომხმარებელი დაემატა RAM-ში", user: newUser });
});

// -------------------------------------------------------------
// დღევანდელი ლექციის მიდგომა: მონაცემები ინახება MongoDB-ში
// -------------------------------------------------------------
/*
// მომავალ ნაბიჯებში Express მარშრუტები ასე გარდაიქმნება:
app.get('/api/v2/db-users', async (req, res) => {
  const users = await User.find(); // მონაცემები მუდმივ საცავშია!
  res.json({ storage: "MongoDB Atlas", data: users });
});
*/

console.log("=== შედარება: In-Memory Array vs Persistent Database ===");
console.log("1. წინა ლექცია: RAM მასივი -> მარტივია, მაგრამ სერვერის რესტარტზე მონაცემები იკარგება.");
console.log("2. დღევანდელი ლექცია: MongoDB + Mongoose -> მონაცემები საიმედოდ ინახება Cloud-ში.");

if (require.main === module) {
  const PORT = 3001;
  app.listen(PORT, () => {
    console.log(`🚀 დემო სერვერი გაეშვა: http://localhost:${PORT}/api/v1/in-memory-users`);
  });
}

module.exports = app;
