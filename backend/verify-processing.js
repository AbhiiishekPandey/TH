const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function testProcessing() {
    console.log('--- Starting Processing READ Verification ---');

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

    // 2. Fetch Processing (Should be empty initially)
    try {
        console.log('\n2. Fetching Processing Items...');
        const res = await axios.get(`${API_URL}/processing`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (res.status === 200) {
            console.log('✅ PASS: Access granted with token');
            console.log('Data:', res.data); // Should be empty array
            if (Array.isArray(res.data) && res.data.length === 0) {
                console.log('✅ PASS: Returned empty array as expected');
            }
        }
    } catch (error) {
        console.error('❌ FAILED: Access denied', error.message);
    }
}

testProcessing();
