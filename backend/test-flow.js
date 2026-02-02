
const axios = require('axios');

async function testVerification() {
    const url = 'http://localhost:3000/verification/verify';

    console.log('--- Test 1: Valid NIN, Valid BVN, Matching Data ---');
    try {
        const res = await axios.post(url, { nin: '12345678901', bvn: '22222222222' });
        console.log('Result:', res.data);
    } catch (e) {
        console.error('Error:', e.message);
    }

    console.log('\n--- Test 2: Valid NIN, Mismatched BVN Data ---');
    try {
        const res = await axios.post(url, { nin: '12345678901', bvn: '33333333333' });
        console.log('Result:', res.data);
    } catch (e) {
        console.error('Error:', e.message);
    }

    console.log('\n--- Test 3: Invalid NIN ---');
    try {
        const res = await axios.post(url, { nin: '00000000000', bvn: '22222222222' });
        console.log('Result:', res.data);
    } catch (e) {
        console.error('Error:', e.message);
    }
}

testVerification();
