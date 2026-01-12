const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function testStockPersistence() {
    console.log('--- Starting Cloth Stock Persistence Verification ---');

    let token;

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

    // 2. Add Stock
    try {
        console.log('\n2. Adding Stock Item...');
        const payload = {
            color: 'Midnight Blue',
            design: 'Velvet Touch',
            quantity: 50.5
        };
        const res = await axios.post(`${API_URL}/cloth-stock`, payload, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('✅ PASS: Added Stock ID:', res.data.id);
    } catch (error) {
        console.error('❌ FAILED: Add Stock failed', error.message);
        return;
    }

    // 3. Fetch Stock
    try {
        console.log('\n3. Fetching Stock List...');
        const res = await axios.get(`${API_URL}/cloth-stock`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log(`Fetched ${res.data.length} items`);
        if (res.data.length > 0) {
            const lastItem = res.data[0]; // Ordered by DESC
            console.log('Latest Item:', lastItem);
            if (lastItem.color === 'Midnight Blue') {
                console.log('✅ PASS: Data persisted correctly');
            } else {
                console.error('❌ FAILED: Data mismatch');
            }
        } else {
            console.error('❌ FAILED: List is empty');
        }
    } catch (error) {
        console.error('❌ FAILED: Fetch Stock failed', error.message);
    }
}

testStockPersistence();
