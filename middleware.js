// middleware.js
/**
 * Autonomic Defense & Blood-Brain Barrier Middleware
 * Provides Identity Verification (AuthN), Permission Scope (AuthZ), 
 * and Strict Syntactic/Semantic Validation layers.
 */

/**
 * Standardizes JSON responses and enforces explicit HTTP status codes.
 * @param {Object} res - Native Node.js HTTP Response object
 * @param {Number} statusCode - Semantic HTTP Status Code
 * @param {Object} payload - Response body
 */
function sendJson(res, statusCode, payload) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
}

/**
 * Simulated Authentication (AuthN) and Authorization (AuthZ) checks.
 * Uses explicit tokens to simulate defensive identity verification.
 * @param {Object} req - Native Node.js HTTP Request object
 * @param {Object} res - Native Node.js HTTP Response object
 * @param {Boolean} requireAdmin - True if the action requires POST/mutation privileges
 * @returns {Boolean} - True if authenticated & authorized, false otherwise
 */
function authenticateAndAuthorize(req, res, requireAdmin = false) {
    const authHeader = req.headers.authorization;
    
    // Syntactic Validation of Header
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        sendJson(res, 403, { error: 'Forbidden: Missing or invalid Authorization header sequence' });
        return false;
    }

    const token = authHeader.split(' ')[1];
    
    // Identity & Scope Matrix verification
    if (token === 'admin-master-token') {
        // Full administrative scope granted
        req.user = { role: 'admin' };
        return true;
    } else if (token === 'readonly-user-token') {
        // Read-only scope granted
        req.user = { role: 'readonly' };
        if (requireAdmin) {
            // Action is a mutation (e.g. POST) which requires admin privileges
            sendJson(res, 403, { error: 'Forbidden: Insufficient privileges. Mutation denied for read-only user.' });
            return false;
        }
        return true;
    } else {
        // Token exists but does not match any known identity
        sendJson(res, 403, { error: 'Forbidden: Unknown identity token' });
        return false;
    }
}

/**
 * Parses the incoming raw data stream into a JSON object.
 * Implements strict syntactic formatting checks directly on the buffer.
 * @param {Object} req - Native Request
 * @param {Object} res - Native Response
 * @returns {Promise<Object>} - Parsed JSON object
 */
function parseBody(req, res) {
    return new Promise((resolve, reject) => {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            if (!body) {
                return resolve({});
            }
            try {
                const parsed = JSON.parse(body);
                resolve(parsed);
            } catch (error) {
                sendJson(res, 400, { error: 'Bad Request: Syntactic validation failed. Invalid JSON formatting.' });
                reject(error);
            }
        });
        
        req.on('error', (err) => {
            sendJson(res, 400, { error: 'Bad Request: Stream parsing failure.' });
            reject(err);
        });
    });
}

/**
 * Blood-Brain Barrier - Strict Syntactic & Semantic checks on the payload properties.
 * No external libraries are utilized to maintain high performance and native purity.
 * @param {Object} res - Native Response
 * @param {Object} body - Parsed JSON request body
 * @param {String} resource - Noun-based target resource
 * @returns {Boolean} - True if payload is structurally and logically sound
 */
function validatePayload(res, body, resource) {
    // 1. Core Syntactic Validation: Must be a non-null JSON object, not an array
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        sendJson(res, 400, { error: 'Bad Request: Payload structure must be a pure JSON object' });
        return false;
    }

    // 2. Resource-Specific Semantic Validation
    switch(resource) {
        case 'telemetry':
            // Verify System Integrity Architecture metrics
            if (typeof body.cpuUsage !== 'number' || body.cpuUsage < 0 || body.cpuUsage > 100) {
                sendJson(res, 400, { error: 'Bad Request: cpuUsage must be a numeric value between 0 and 100' });
                return false;
            }
            if (typeof body.memoryUsage !== 'number' || body.memoryUsage < 0) {
                sendJson(res, 400, { error: 'Bad Request: memoryUsage must be a positive numeric value' });
                return false;
            }
            break;
            
        case 'validations':
            // Verify Automated Edge Validation status
            if (typeof body.status !== 'string' || !['pass', 'fail', 'pending'].includes(body.status)) {
                sendJson(res, 400, { error: 'Bad Request: status must be one of: pass, fail, pending' });
                return false;
            }
            if (typeof body.edgeNodeId !== 'string' || body.edgeNodeId.trim() === '') {
                sendJson(res, 400, { error: 'Bad Request: edgeNodeId string is missing or empty' });
                return false;
            }
            break;
            
        case 'logs':
            // Verify Latency & Threat Optimization logs
            if (typeof body.latency !== 'number' || body.latency < 0) {
                sendJson(res, 400, { error: 'Bad Request: latency must be a positive number' });
                return false;
            }
            if (typeof body.threatLevel !== 'string' || !['low', 'medium', 'high', 'critical'].includes(body.threatLevel)) {
                sendJson(res, 400, { error: 'Bad Request: threatLevel must be mapped to low, medium, high, or critical' });
                return false;
            }
            break;
            
        default:
            sendJson(res, 400, { error: 'Bad Request: Unmapped resource requested for validation' });
            return false;
    }
    
    return true; // All barriers passed
}

module.exports = {
    authenticateAndAuthorize,
    parseBody,
    validatePayload,
    sendJson
};
