const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function testQueueUpdate() {
    console.log('--- Starting Queue UPDATE Verification ---');

    let token;
    let itemId;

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

    // 2. Add Item to create something to move
    try {
        console.log('\n2. Adding Item to Move...');
        const payload = {
            title: 'Moving Target',
            sizes: [{ size: 'S', quantity: 1 }],
            color: 'Red',
            cloth_type: 'Silk'
        };
        const res = await axios.post(`${API_URL}/cutting-queue`, payload, {
            headers: { Authorization: `Bearer ${token}` }
        });
        itemId = res.data.id;
        console.log(`✅ PASS: Added item ID ${itemId}`);
    } catch (error) {
        console.error('❌ FAILED: Add failed', error.message);
        return;
    }

    // 3. Move to Process
    try {
        console.log(`\n3. Moving Item ${itemId} to Processing...`);
        const res = await axios.patch(`${API_URL}/cutting-queue/${itemId}/move-to-processing`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (res.status === 200) {
            console.log('✅ PASS: Move successful');
        } else {
            console.error('❌ FAILED: Unexpected status', res.status);
        }
    } catch (error) {
        console.error('❌ FAILED: Move failed', error.response ? error.response.data : error.message);
        return;
    }

    // 4. Verify it's gone from Queue
    try {
        console.log('\n4. Verifying Item removed from Queue...');
        const res = await axios.get(`${API_URL}/cutting-queue`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const found = res.data.find(i => i.id === itemId);
        if (!found) {
            console.log('✅ PASS: Item no longer in queue list');
        } else {
            console.error('❌ FAILED: Item still in queue list');
        }
    } catch (error) {
        console.error('❌ FAILED: Verify failed', error.message);
    }
}

testQueueUpdate();
