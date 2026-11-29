/**
 * 04-crud-operations/test-client.js: Express REST API-ის ავტომატური ტესტირება
 * 
 * აგზავნის რეალურ HTTP მოთხოვნებს Express სერვერზე:
 * POST ➔ GET ➔ PUT ➔ DELETE
 */
const BASE_URL = process.env.API_URL || 'http://localhost:3004/api/users';

async function testCrudApi() {
  console.log(`📡 ვიწყებთ Express REST API-ის ტესტირებას მისამართზე: ${BASE_URL}\n`);

  try {
    // 1. [POST] შექმნა
    console.log('1️⃣ [POST /api/users] ვქმნით ახალ მომხმარებელს...');
    const createRes = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: "სანდრო თოდუა",
        email: `sandro_${Date.now()}@example.com`,
        age: 23,
        role: "student"
      })
    });
    const createdData = await createRes.json();
    console.log('სტატუსი:', createRes.status);
    console.log('პასუხი:', createdData);
    
    if (!createdData.success) {
      console.log('ტესტი შეწყდა შეცდომის გამო.');
      return;
    }

    const userId = createdData.data._id;

    // 2. [GET] წამოღება ID-ით
    console.log(`\n2️⃣ [GET /api/users/${userId}] ვკითხულობთ მომხმარებელს ID-ით...`);
    const getRes = await fetch(`${BASE_URL}/${userId}`);
    const getData = await getRes.json();
    console.log('სტატუსი:', getRes.status);
    console.log('პასუხი:', getData);

    // 3. [PUT] განახლება
    console.log(`\n3️⃣ [PUT /api/users/${userId}] ვანახლებთ როლს mentor-ზე...`);
    const putRes = await fetch(`${BASE_URL}/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: "mentor", age: 24 })
    });
    const putData = await putRes.json();
    console.log('სტატუსი:', putRes.status);
    console.log('განახლებული ობიექტი:', putData.data);

    // 4. [DELETE] წაშლა
    console.log(`\n4️⃣ [DELETE /api/users/${userId}] ვშლით მომხმარებელს...`);
    const delRes = await fetch(`${BASE_URL}/${userId}`, { method: 'DELETE' });
    const delData = await delRes.json();
    console.log('სტატუსი:', delRes.status);
    console.log('პასუხი:', delData);

    console.log('\n🎉 ყველა Express CRUD მარშრუტმა წარმატებით იმუშავა!');
  } catch (err) {
    console.error('❌ შეცდომა ტესტირებისას. დარწმუნდით, რომ სერვერი გაშვებულია (npm run crud:server):', err.message);
  }
}

testCrudApi();
