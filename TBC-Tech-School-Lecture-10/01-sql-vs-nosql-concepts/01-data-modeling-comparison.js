/**
 * მაგალითი 1: მონაცემთა მოდელირების შედარება (SQL vs MongoDB)
 * 
 * ეს ფაილი საილუსტრაციოა და აჩვენებს, თუ როგორ ინახება
 * ერთი და იგივე ინფორმაცია (მომხმარებელი და მისი შეკვეთები)
 * რელაციურ (SQL) და დოკუმენტურ (MongoDB) ბაზებში.
 */

// -------------------------------------------------------------
// 1. რელაციური მიდგომა (SQL - ცხრილები და საგარეო გასაღები)
// -------------------------------------------------------------
const sqlTablesRepresentation = {
  // ცხრილი: users
  usersTable: [
    { id: 1, name: "გიორგი ბერიძე", email: "giorgi@example.com" }
  ],

  // ცხრილი: orders (დაკავშირებულია users ცხრილთან user_id-ით)
  ordersTable: [
    { id: 101, user_id: 1, item: "Laptop", price: 2500, date: "2026-03-01" },
    { id: 102, user_id: 1, item: "Mouse", price: 60, date: "2026-03-02" }
  ]
};

// -------------------------------------------------------------
// 2. MongoDB მიდგომა A: ჩაშენებული დოკუმენტი (Embedding / Denormalized)
// როდესაც მონაცემები ყოველთვის ერთად იკითხება (1-to-Few კავშირი)
// -------------------------------------------------------------
const mongoEmbeddedDocument = {
  _id: "65e0ab12f45c9a001a123456", // ObjectId
  name: "გიორგი ბერიძე",
  email: "giorgi@example.com",
  orders: [
    { item: "Laptop", price: 2500, date: new Date("2026-03-01") },
    { item: "Mouse", price: 60, date: new Date("2026-03-02") }
  ]
};

// -------------------------------------------------------------
// 3. MongoDB მიდგომა B: რეფერენსული კავშირი (Referencing / Normalized)
// როდესაც შეკვეთების რაოდენობა ძალიან დიდია (1-to-Many / 1-to-Squillions)
// -------------------------------------------------------------
const mongoReferencedCollections = {
  // კოლექცია: users
  user: {
    _id: "65e0ab12f45c9a001a123456",
    name: "გიორგი ბერიძე",
    email: "giorgi@example.com"
  },
  // კოლექცია: orders (ინახავს რეფერენსს მომხმარებელზე)
  orders: [
    {
      _id: "65e0ab12f45c9a001a999001",
      userId: "65e0ab12f45c9a001a123456", // ref to User
      item: "Laptop",
      price: 2500
    }
  ]
};

console.log("=== SQL vs MongoDB მონაცემთა სტრუქტურის შედარება ===");
console.log("\n[SQL ცხრილები]:");
console.log(JSON.stringify(sqlTablesRepresentation, null, 2));

console.log("\n[MongoDB ჩაშენებული დოკუმენტი (Embedded)]: ერთი მოთხოვნით მთლიანი ობიექტი იკითხება:");
console.log(JSON.stringify(mongoEmbeddedDocument, null, 2));

console.log("\n[MongoDB რეფერენსული მოდელი (Referencing)]: Mongoose populate-ით დაკავშირება:");
console.log(JSON.stringify(mongoReferencedCollections, null, 2));
