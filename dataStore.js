// dataStore.js
/**
 * In-Memory Data Store Architecture
 * Provides an optimized, structured state mechanism representing the API database.
 * No external heavy database engines are integrated per constraints.
 */

// Core collections tracking telemetry data, automated tests, and threat events
const dataCollections = {
    telemetry: [],
    validations: [],
    logs: []
};

/**
 * Instantiates a new payload into the specific collection structure.
 * Automatically injects creation metadata.
 * 
 * @param {String} collection - The target noun-based resource map
 * @param {Object} data - Validated payload objects
 * @returns {Object} - The resulting structured row with system IDs
 */
function insert(collection, data) {
    if (!dataCollections[collection]) {
        throw new Error(`Data store error: Unrecognized collection '${collection}'`);
    }

    const sysMetadata = { 
        _id: 'sys_' + Math.random().toString(36).substring(2, 11), 
        _createdAt: new Date().toISOString() 
    };
    
    const resultingRecord = { ...sysMetadata, ...data };
    dataCollections[collection].push(resultingRecord);
    
    return resultingRecord;
}

/**
 * Retrieves the complete array of records for a specified collection.
 * 
 * @param {String} collection - The target noun-based resource map
 * @returns {Array} - Array of stored record objects
 */
function findAll(collection) {
    if (!dataCollections[collection]) {
        throw new Error(`Data store error: Unrecognized collection '${collection}'`);
    }

    return dataCollections[collection];
}

module.exports = {
    insert,
    findAll
};
