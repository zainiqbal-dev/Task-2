// router.js
/**
 * RESTful Routing Layer - "The Nervous System"
 * Enforces pure noun-based resource routing. Completely blocks verb-mutations.
 */

const { authenticateAndAuthorize, parseBody, validatePayload, sendJson } = require('./middleware');
const dataStore = require('./dataStore');

/**
 * Main request interceptor and routing delegator.
 * @param {Object} req - Native Request
 * @param {Object} res - Native Response
 */
async function handleRequest(req, res) {
    const method = req.method;
    
    // Safely parse the requested URL path using native capabilities
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const path = parsedUrl.pathname;

    // Strict noun-based routing map
    const routeMap = {
        '/api/v1/telemetry': 'telemetry',
        '/api/v1/validations': 'validations',
        '/api/v1/logs': 'logs'
    };

    const resource = routeMap[path];

    // 404 Guard: Missing or invalid resource route
    if (!resource) {
        return sendJson(res, 404, { error: 'Not Found: The requested resource path is unknown to the system.' });
    }

    if (method === 'GET') {
        // Read Operation: Verify AuthN (AuthZ admin rights not required for GET)
        if (!authenticateAndAuthorize(req, res, false)) return;

        // Retrieve data from in-memory engine
        const data = dataStore.findAll(resource);
        
        // 200 OK
        return sendJson(res, 200, { data });
        
    } else if (method === 'POST') {
        // Mutation Operation: Verify strict AuthN & AuthZ (Admin only)
        if (!authenticateAndAuthorize(req, res, true)) return;

        try {
            // Await parsing of the incoming raw stream
            const body = await parseBody(req, res);
            
            // Invoke the Blood-Brain Barrier for payload integrity
            if (!validatePayload(res, body, resource)) return;

            // Instantiate data into memory
            const createdRecord = dataStore.insert(resource, body);
            
            // 201 Created: Explicit semantic status code for successful instantiation
            return sendJson(res, 201, {
                message: 'Resource successfully instantiated in memory store.',
                data: createdRecord
            });
            
        } catch (error) {
            // The catch block catches parseBody rejections.
            // HTTP response is already managed inside the middleware upon error.
            console.error('[SYS] Stream or Parse exception caught:', error.message);
        }
        
    } else {
        // Block unsupported HTTP verbs
        return sendJson(res, 405, { error: `Method Not Allowed: Expected GET or POST, received ${method}` });
    }
}

module.exports = {
    handleRequest
};
