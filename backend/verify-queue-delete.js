const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function testQueueDelete() {
    console.log('--- Starting Queue DELETE Verification ---');

    let token;
    let itemId1, itemId2;

    // 1. Login
    try {
        console.log('1. Login...');
        const res = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin@th.com',
            password: '12345678'
        });
        token = res.data.token;
    } catch (error) {
        console.error('❌ FAILED: Login failed', error.message);
        return;
    }

    // 2. Add Two Items
    try {
        console.log('\n2. Adding Items...');
        // Item 1: To be deleted from queue
        const res1 = await axios.post(`${API_URL}/cutting-queue`, {
            title: 'Delete Me', sizes: [{ size: 'S', quantity: 10 }]
        }, { headers: { Authorization: `Bearer ${token}` } });
        itemId1 = res1.data.id;

        // Item 2: To be moved to process then deleted (should fail)
        const res2 = await axios.post(`${API_URL}/cutting-queue`, {
            title: 'Process Me', sizes: [{ size: 'L', quantity: 5 }]
        }, { headers: { Authorization: `Bearer ${token}` } });
        itemId2 = res2.data.id;

        console.log(`✅ Added Item ${itemId1} and Item ${itemId2}`);
    } catch (error) {
        console.error('❌ FAILED: Add failed', error.message);
        return;
    }

    // 3. Delete Item 1 (Should Succeed)
    try {
        console.log(`\n3. Deleting Item ${itemId1} (Status: Queue)...`);
        const res = await axios.delete(`${API_URL}/cutting-queue/${itemId1}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 200) {
            console.log('✅ PASS: Delete successful');
        }
    } catch (error) {
        console.error('❌ FAILED: Delete failed', error.response ? error.response.data : error.message);
    }

    // 4. Move Item 2 to Process
    try {
        console.log(`\n4. Moving Item ${itemId2} to Process...`);
        await axios.patch(`${API_URL}/cutting-queue/${itemId2}/move-to-processing`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
    } catch (error) {
        console.error('❌ FAILED: Move failed', error.message);
        return;
    }

    // 5. Try Delete Item 2 (Should Fail 400)
    try {
        console.log(`\n5. Attempting to Delete Item ${itemId2} (Status: Process)...`);
        await axios.delete(`${API_URL}/cutting-queue/${itemId2}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.error('❌ FAILED: Should have failed with 400');
    } catch (error) {
        if (error.response && error.response.status === 400) {
            console.log(`✅ PASS: Failed with 400 as expected: ${error.response.data.error}`);
        } else {
            console.error('❌ FAILED: Unexpected error', error.message);
        }
    }
}

testQueueDelete();
