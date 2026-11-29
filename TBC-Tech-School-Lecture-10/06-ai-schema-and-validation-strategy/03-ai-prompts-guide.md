# AI Prompting Guide: Express + Mongoose ინტეგრაცია და ვალიდაცია

ეს დოკუმენტი შეიცავს მზა Prompt-ებს, რომლებიც სტუდენტს დაეხმარება AI-სგან (Claude, ChatGPT, Gemini) მიიღოს მაღალი ხარისხის, პროდუქშენისთვის მზა Mongoose სქემები, Express კონტროლერები და ცენტრალიზებული Middleware-ები.

---

## Prompt 1: სრული სქემის გენერირება ვალიდაციებით

```text
შენ ხარ Senior Backend Developer & Database Architect (Node.js & MongoDB).
დამიწერე Mongoose (v8) სქემა და მოდელი შემდეგი მოთხოვნებისთვის:

დომენი: [მაგ: ელექტრონული კომერციის შეკვეთების სისტემა (Order System)]

მოთხოვნები:
1. ველები: [მომხმარებლის ID (ref User), პროდუქტების სია (პროდუქტი, რაოდენობა, ფასი დროს მომენტში), სტატუსი (pending, paid, shipped, cancelled), მიტანის მისამართი, ჯამური თანხა].
2. მკაცრი ვალიდაცია:
   - რაოდენობა უნდა იყოს მინიმუმ 1.
   - სტატუსი უნდა იყოს მკაცრად ჩამოთვლილი enum-იდან.
   - ჯამური თანხა უნდა გამოითვალოს ავტომატურად ან შემოწმდეს pre-save ჰუკით.
3. ჩართე:
   - timestamps: true
   - შესაბამისი ინდექსები (მაგ: მომხმარებლის მიხედვით ძებნისთვის და სტატუსისთვის)
   - გასაგები ქართული ან ინგლისური custom error messages.
```

---

## Prompt 2: Express CRUD კონტროლერების გენერირება Mongoose მოდელისთვის

```text
შენ ხარ Node.js / Express ექსპერტი.
მაქვს Mongoose მოდელი [მოდელის სახელი, მაგ: Product].
დამიწერე Express.js (v4/v5) REST API სრული მარშრუტიზაცია:
1. POST /api/products - ახლის შექმნა (req.body-ს ვალიდაციით, 201 Created)
2. GET /api/products - სია ფილტრაციით (query params: category, minPrice, maxPrice, pagination: page, limit, sort)
3. GET /api/products/:id - ერთი პროდუქტის წამოღება populate('createdBy')-ით
4. PUT /api/products/:id - განახლება { new: true, runValidators: true } ოფციებით
5. DELETE /api/products/:id - წაშლა

გამოიყენე try/catch და შეცდომები გადაამისამართე next(error)-ით.
```

---

## Prompt 3: ცენტრალიზებული Express Error Handling Middleware

```text
დამიწერე Express.js ცენტრალიზებული Error Handling Middleware, რომელიც სპეციალურად დაიჭერს Mongoose შეცდომებს:
1. ValidationError -> 400 Bad Request (დააბრუნოს ობიექტი თითოეული არასწორი ველის მესიჯით)
2. CastError (არასწორი ObjectId ფორმატი) -> 400 Bad Request
3. MongoServerError კოდით 11000 (Duplicate key) -> 409 Conflict
4. ყველა სხვა გაუთვალისწინებელი შეცდომა -> 500 Internal Server Error
```
