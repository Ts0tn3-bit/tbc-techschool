# თემა 4: CRUD ოპერაციები Mongoose-ში

CRUD აღნიშნავს ოთხ საბაზისო ოპერაციას:
- **C**reate — ახალი ჩანაწერის დამატება
- **R**ead — მონაცემების წაკითხვა და ფილტრაცია
- **U**pdate — არსებული ჩანაწერების განახლება
- **D**elete — ჩანაწერების წაშლა

---

## მეთოდების სწრაფი ცნობარი

### 1. Create (შექმნა)
- `await Model.create({ ... })` — ქმნის და მაშინვე ინახავს ბაზაში
- `const doc = new Model({ ... }); await doc.save();` — ქმნის ინსტანსს და შემდგომ ინახავს
- `await Model.insertMany([ { ... }, { ... } ])` — რამდენიმე დოკუმენტის ერთდროულად ჩაწერა

### 2. Read (წაკითხვა)
- `await Model.find({ status: 'active' })` — აბრუნებს ყველა შესაბამის დოკუმენტს მასივის სახით
- `await Model.findOne({ email: '...' })` — აბრუნებს პირველსავე შესაბამის დოკუმენტს
- `await Model.findById(id)` — პოულობს `_id`-ით
- **დამხმარე ოპერატორები (Query Helpers):**
  - `.select('name email -_id')` — მხოლოდ კონკრეტული ველების დაბრუნება (`-` ნიშნავს ამოღებას)
  - `.sort({ createdAt: -1 })` — დალაგება (1: ზრდადი, -1: კლებადი)
  - `.limit(10).skip(20)` — პაგინაცია (Pagination)

### 3. Update (განახლება)
- `await Model.findByIdAndUpdate(id, { $set: { ... } }, { new: true, runValidators: true })`
  - `new: true` — აბრუნებს უკვე განახლებულ დოკუმენტს (ნაგულისხმევად ძველს აბრუნებს!)
  - `runValidators: true` — ამოწმებს სქემის ვალიდაციას განახლებისას
- `await Model.updateOne({ email: '...' }, { age: 25 })`
- `await Model.updateMany({ role: 'student' }, { isActive: true })`

### 4. Delete (წაშლა)
- `await Model.findByIdAndDelete(id)` — პოულობს ID-ით და შლის
- `await Model.deleteOne({ email: '...' })` — შლის პირველსავე ემთხვევას
- `await Model.deleteMany({ isActive: false })` — შლის ყველა შესაბამის დოკუმენტს
