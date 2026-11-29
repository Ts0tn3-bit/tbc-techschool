/**
 * 05-constructivist-activity-database-mapping/test-client.js
 * 
 * Express E-commerce სერვერის ავტომატური გამოძახება და პასუხის ჩვენება.
 */
const BASE_URL = process.env.API_URL || 'http://localhost:3005';

async function testStoreApi() {
  try {
    console.log('📡 1. მოგვაქვს პროდუქტების სია Express სერვერიდან (/api/products)...');
    const res = await fetch(`${BASE_URL}/api/products`);
    const data = await res.json();

    console.log(`HTTP სტატუსი: ${res.status}`);
    console.log(`სულ პროდუქტები: ${data.count}\n`);

    if (data.data && data.data.length > 0) {
      data.data.forEach((prod, index) => {
        console.log(`[${index + 1}] ${prod.title} - ${prod.price} GEL`);
        console.log(`    კატეგორია: ${prod.category} | მარაგში: ${prod.stock}`);
        if (prod.createdBy) {
          console.log(`    გამყიდველი (Populated): ${prod.createdBy.fullName} (${prod.createdBy.email})`);
          console.log(`    ქალაქი: ${prod.createdBy.address?.city || 'უცნობია'}`);
        }
        console.log('----------------------------------------------------');
      });
    } else {
      console.log('პროდუქტები ჯერ არაა ბაზაში. გაუშვით ჯერ: npm run activity:seed');
    }

  } catch (err) {
    console.error('❌ შეცდომა. დარწმუნდით, რომ სერვერი გაშვებულია (npm run activity:server):', err.message);
  }
}

testStoreApi();
