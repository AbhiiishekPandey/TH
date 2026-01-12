const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function testAddQueue() {
    console.log('--- Starting Queue Add Verification ---');

    let token;
    try {
        console.log('1. Login...');
        const res = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin@th.com',
            password: '12345678'
        });
        token = res.data.token;
        console.log('✅ PASS: Login successful');
    } catch (error) {
        console.error('❌ FAILED: Login failed', error.message);
        return;
    }

    try {
        console.log('\n2. Adding Item...');
        const payload = {
            title: 'Verification Design',
            sizes: [{ size: 'M', quantity: 2 }, { size: 'L', quantity: 1 }],
            color: 'Blue',
            cloth_type: 'Cotton'
        };

        const res = await axios.post(`${API_URL}/cutting-queue`, payload, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (res.status === 201) {
            console.log('✅ PASS: Item added successfully');
            console.log('Response:', res.data);

            if (res.data.design === 'Verification Design' && res.data.quantity === 3) {
                console.log('✅ PASS: Data matches expected values');
            } else {
                console.error('❌ FAILED: Response data mismatch');
            }
        }
    } catch (error) {
        console.error('❌ FAILED: Add Item failed', error.response ? error.response.data : error.message);
    }
}

testAddQueue();
