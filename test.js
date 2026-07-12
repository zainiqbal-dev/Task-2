// test.js
/**
 * Automated Verification Script - "The Nervous System"
 * Tests behavioral integrity: 201 Instantiation, 403 AuthZ Gates, 400 Semantic Validation, and 429 Rate Limits.
 * Powered purely by the native Node.js fetch API.
 */

const BASE_URL = 'http://localhost:5000';

const TOKENS = {
    ADMIN: 'Bearer admin-master-token',
    READONLY: 'Bearer readonly-user-token'
};

async function executeTestSequence() {
    console.log(`[TEST] Commencing automated verification sequence against The Nervous System...`);
    console.log(`=========================================================================\n`);

    try {
        // 1. Sanity Check (201 Created)
        console.log(`[PHASE 1] Sanity Check: Valid telemetry instantiation with Admin Token...`);
        let res = await fetch(`${BASE_URL}/api/v1/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': TOKENS.ADMIN },
            body: JSON.stringify({ cpuUsage: 45, memoryUsage: 1024 })
        });
        let data = await res.json();

        if (res.status === 201 && data.data._id) {
            console.log(`✅ SUCCESS (201): Payload instantiated cleanly with auto-injected ID: ${data.data._id}`);
        } else {
            console.error(`❌ FAILED: Expected 201 but got ${res.status}. Data:`, data);
        }

        // 2. AuthZ Gate Check (403 Forbidden)
        console.log(`\n[PHASE 2] AuthZ Check: Attempting POST mutation with Read-Only Token...`);
        res = await fetch(`${BASE_URL}/api/v1/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': TOKENS.READONLY },
            body: JSON.stringify({ cpuUsage: 60, memoryUsage: 2048 })
        });
        data = await res.json();

        if (res.status === 403) {
            console.log(`✅ SUCCESS (403): Mutation successfully blocked. Server response: ${data.error}`);
        } else {
            console.error(`❌ FAILED: Expected 403 but got ${res.status}. Data:`, data);
        }

        // 3. Blood-Brain Barrier Check (400 Bad Request)
        console.log(`\n[PHASE 3] Blood-Brain Barrier: Passing out-of-bounds telemetry (cpuUsage: 150)...`);
        res = await fetch(`${BASE_URL}/api/v1/telemetry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': TOKENS.ADMIN },
            body: JSON.stringify({ cpuUsage: 150, memoryUsage: 500 }) // Invalid: > 100
        });
        data = await res.json();

        if (res.status === 400) {
            console.log(`✅ SUCCESS (400): Semantic validation caught the breach. Server response: ${data.error}`);
        } else {
            console.error(`❌ FAILED: Expected 400 but got ${res.status}. Data:`, data);
        }

        // 4. Autonomic Defense Check (429 Too Many Requests)
        console.log(`\n[PHASE 4] Autonomic Defense: Executing rapid DDoS simulation (65 requests)...`);
        let promises = [];
        let requestsSent = 65; // Exceeds the 60 request/minute limit mapped in server.js

        for (let i = 0; i < requestsSent; i++) {
            promises.push(fetch(`${BASE_URL}/api/v1/telemetry`, {
                method: 'GET',
                headers: { 'Authorization': TOKENS.READONLY }
            }));
        }

        // Send all concurrently
        let responses = await Promise.all(promises);

        // Find if any response yielded the 429 restriction
        let rateLimitedRes = responses.find(r => r.status === 429);

        if (rateLimitedRes) {
            let limitData = await rateLimitedRes.json();
            console.log(`✅ SUCCESS (429): Rate limiter successfully triggered! Server defense response: ${limitData.error}`);
        } else {
            console.error(`❌ FAILED: Rate limit was not triggered after ${requestsSent} requests.`);
        }

    } catch (err) {
        console.error(`\n[!] CRITICAL FAILURE during test execution. Is the server running?`, err.message);
    }

    console.log(`\n=========================================================================`);
    console.log(`[TEST] Verification sequence completed.`);
}

executeTestSequence();
