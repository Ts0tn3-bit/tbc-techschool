# თემა 2: MongoDB Atlas Cloud და კავშირის დამყარება (Mongoose)

## 1. MongoDB Atlas-ის გამართვა (Step-by-Step)

MongoDB Atlas არის Cloud-ზე დაფუძნებული სერვისი (Database-as-a-Service).

### ნაბიჯი 1: რეგისტრაცია და კლასტერის შექმნა
1. გადადით: [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. შექმენით უფასო ანგარიში (Free M0 Shared Cluster).
3. აირჩიეთ რეგიონი (მაგ: Frankfurt / AWS `eu-central-1` ყველაზე ახლოსაა საქართველოსთან).

### ნაბიჯი 2: უსაფრთხოების გამართვა (Security)
1. **Database Access (მომხმარებელი):**
   - შექმენით მომხმარებელი (მაგ: `admin_user`), მიანიჭეთ პაროლი (მაგ: `MyStrongPassword123!`).
   - Role: `Read and write to any database`.
2. **Network Access (IP Whitelist):**
   - დააჭირეთ `Add IP Address`.
   - აირჩიეთ `Allow Access From Anywhere` (`0.0.0.0/0`) სატესტო მიზნებისთვის.

### ნაბიჯი 3: Connection String-ის მიღება
1. დააჭირეთ კლასტერზე **Connect** -> **Drivers** (Node.js).
2. დააკოპირეთ ბმული:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/tbc_tech_school?retryWrites=true&w=majority
   ```
3. შეცვალეთ `<username>` და `<password>` თქვენი რეალური მონაცემებით.

---

## 2. ფაილების სტრუქტურა ამ თემაში:
- `01-basic-connection.js` — მარტივი `mongoose.connect()` კავშირი `async/await` სინტაქსით.
- `02-connection-with-events.js` — პროფესიონალური კავშირი Event Listener-ებით (`connected`, `error`, `disconnected`) და აპლიკაციის Graceful Shutdown-ით.
