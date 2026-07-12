// server.js
/**
 * Developer Command Center - "The Nervous System" API
 * 
 * Central HTTP Server initialized entirely with native Node.js core APIs.
 * Architecture Mandate: No External Frameworks (Express strictly avoided).
 */

const http = require('http');
const { handleRequest } = require('./router');
const { sendJson } = require('./middleware');

const PORT = process.env.PORT || 3000;

// Centralized Autonomic Defense Tracker for Rate Limiting simulation (429 threshold mapping)
const rateLimitDefense = {
    records: {},
    MAX_REQUESTS: 60, // Maximum allowed requests
    WINDOW_MS: 60000 // 1 minute timeframe window
};

const server = http.createServer((req, res) => {
    // 1. Base Security Headers & CORS support for Project 1 Dashboard integration
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // 2. OPTIONS Preflight Check
    if (req.method === 'OPTIONS') {
        // 204 No Content for clean execution without return body
        res.writeHead(204);
        return res.end();
    }

    // 3. Autonomic Defense - Simulated Rate Limiting Check (HTTP 429)
    const ip = req.socket.remoteAddress || 'unknown';
    const currentTime = Date.now();
    
    if (!rateLimitDefense.records[ip]) {
        rateLimitDefense.records[ip] = [];
    }
    
    // Purge records outside of the rolling window
    rateLimitDefense.records[ip] = rateLimitDefense.records[ip].filter(timestamp => currentTime - timestamp < rateLimitDefense.WINDOW_MS);
    
    // Strike trigger point
    if (rateLimitDefense.records[ip].length >= rateLimitDefense.MAX_REQUESTS) {
        return sendJson(res, 429, { 
            error: 'Too Many Requests: Defense limits triggered. Node access temporarily restricted.' 
        });
    }
    
    // Register the current request footprint
    rateLimitDefense.records[ip].push(currentTime);

    // 4. Dispatch standard flow to routing architecture
    handleRequest(req, res);
});

server.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`[SYS] Project 2 Nervous System Online: PORT ${PORT}`);
    console.log(`[SYS] Pure Native Node.js Architecture (No Express)`);
    console.log(`[SYS] Blood-Brain Validation Engine: ACTIVE`);
    console.log(`[SYS] Autonomic Auth Defense: ARMED`);
    console.log(`====================================================`);
});
