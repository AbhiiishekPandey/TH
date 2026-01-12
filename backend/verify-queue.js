const axios = require('axios');

const API_URL = 'http://127.0.0.1:5000/api';

async function testQueue() {
    console.log('--- Starting Cutting Queue Verification ---');

    // 1. Try to access protected route without token
    try {
        console.log('1. Testing Access WITHOUT Token...');
        await axios.get(`${API_URL}/cutting-queue`);
        console.error('❌ FAILED: Should have been 401');
    } catch (error) {
        if (error.response && error.response.status === 401) {
            console.log('✅ PASS: Got 401 Unauthorized as expected');
        } else {
            console.error('❌ FAILED: Unexpected error', error.message);
        }
    }

    // 2. Login
    let token;
    try {
        console.log('\n2. Testing Login...');
        const res = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin@th.com',
            password: '12345678'
        });
        token = res.data.token;
        if (token) {
            console.log('✅ PASS: Login successful');
        } else {
            console.error('❌ FAILED: Login response missing token');
        }
    } catch (error) {
        console.error('❌ FAILED: Login failed', error.message);
        return;
    }

    // 3. Access with token
    try {
        console.log('\n3. Testing Access WITH Token...');
        const res = await axios.get(`${API_URL}/cutting-queue`, {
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
        console.error('❌ FAILED: Access denied even with token', error.message);
    }
}

testQueue();
