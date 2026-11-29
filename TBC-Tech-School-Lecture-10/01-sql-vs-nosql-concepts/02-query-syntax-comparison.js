/**
 * მაგალითი 2: SQL vs MongoDB Query (მოთხოვნების) შედარება
 */

const queryComparison = [
  {
    operation: "ყველა ჩანაწერის წამოღება",
    sql: "SELECT * FROM users;",
    mongoose: "await User.find({});"
  },
  {
    operation: "ფილტრაცია პირობით",
    sql: "SELECT * FROM users WHERE age >= 18 AND status = 'active';",
    mongoose: "await User.find({ age: { $gte: 18 }, status: 'active' });"
  },
  {
    operation: "ახალი ჩანაწერის დამატება",
    sql: "INSERT INTO users (name, email) VALUES ('ანა', 'ana@example.com');",
    mongoose: "await User.create({ name: 'ანა', email: 'ana@example.com' });"
  },
  {
    operation: "ჩანაწერის განახლება",
    sql: "UPDATE users SET status = 'active' WHERE id = 5;",
    mongoose: "await User.findByIdAndUpdate(id, { status: 'active' }, { new: true });"
  },
  {
    operation: "ჩანაწერის წაშლა",
    sql: "DELETE FROM users WHERE id = 5;",
    mongoose: "await User.findByIdAndDelete(id);"
  },
  {
    operation: "დაკავშირებული მონაცემები (Join)",
    sql: "SELECT * FROM users JOIN orders ON users.id = orders.user_id;",
    mongoose: "await Order.find().populate('userId');"
  }
];

console.log("=== SQL და MongoDB / Mongoose ოპერაციების შესაბამისობა ===");
console.table(queryComparison);
