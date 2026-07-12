#  Task-2: The Nervous System — Core Backend API Architecture
**Track:** Full Stack Development (Integration Phase) | Batch 2026

##  1. Project Overview
The "Nervous System" is the logical core of the Developer Command Center. It is a highly resilient, stateless REST API engineered entirely using the pure, native Node.js `http` module. This architecture enforces strict security and performance standards by intentionally omitting all external web frameworks (e.g., Express.js) and third-party validation libraries (e.g., Zod, Joi). It is a structural masterpiece demonstrating advanced programmatic routing, raw stream parsing, and autonomic defensive middleware layers built completely from scratch.

##  2. Project Structure & File Matrix
The API is designed with absolute architectural decoupling, isolating responsibilities into distinct modular files:

* **`server.js`**: The core runtime engine. It handles the server lifecycle, pre-flight CORS processing for cross-origin Dashboard integration, and implements a rolling-window rate-limiting defense mechanism.
* **`router.js`**: The structural endpoint mapping layer. It strictly enforces pure, noun-based REST routing constraints and delegates traffic to the appropriate logic while explicitly rejecting verb mutations.
* **`middleware.js`**: The "Blood-Brain Barrier". This file houses the dual-layer payload verification gates (syntactic JSON integrity and business-logic semantic constraints) alongside the simulated Authentication (AuthN) and Authorization (AuthZ) checks.
* **`dataStore.js`**: An optimized in-memory data store engine representing the database constraint. It mimics table collections and auto-injects object identifiers and temporal timestamps upon valid data instantiation.
* **`test.js`**: The automated integration verification suite. It rapidly tests behavioral integrity by executing sequential endpoints and concurrent load testing using the native Node.js `fetch` API.

##  3. The Language of Nerves: REST Endpoint Matrix
The core routes strictly map to semantic noun representations matching the telemetry system.

| Endpoint Path | Method | Access Scope | Payload Focus |
| :--- | :---: | :--- | :--- |
| `/api/v1/telemetry` | `GET` | Authenticated | Fetch System Integrity Architecture metrics |
| `/api/v1/telemetry` | `POST` | Admin Only | Ingest CPU & Memory Usage data |
| `/api/v1/validations` | `GET` | Authenticated | Fetch Automated Edge Validation statuses |
| `/api/v1/validations` | `POST` | Admin Only | Ingest `pass`/`fail`/`pending` outcomes |
| `/api/v1/logs` | `GET` | Authenticated | Fetch Latency & Threat Optimization logs |
| `/api/v1/logs` | `POST` | Admin Only | Ingest latency delays and threat vectors |

##  4. Autonomic Defenses & HTTP Status Code Mapping
The backend never trusts the client and explicitly communicates state changes via semantic HTTP codes:

* **`201 Created`**: The payload successfully passed all syntactic, semantic, and AuthZ gates and was successfully ingested into memory.
* **`400 Bad Request`**: Out-of-bounds inputs or malformed JSON payloads caught and rejected by the structural Blood-Brain semantic validation.
* **`403 Forbidden`**: Role restriction enforcement. Triggered when missing/invalid tokens are sent, or a `readonly-user-token` attempts a `POST` write operation.
* **`404 Not Found`**: Request paths that deviate from the strict REST resource map.
* **`405 Method Not Allowed`**: Rejected non-REST standard verb actions.
* **`429 Too Many Requests`**: A simulated DDoS autonomic defense mapping. It actively rejects IP traffic temporarily when the rolling-window threshold is breached.

##  5. Local Verification Run
The system includes a fully automated integration test sequence built specifically for live verification.

### Execution Instructions
You must have Node.js version 18 or higher installed (to support native `fetch`).

1. **Terminal 1 (Arm the Server Engine)**:
   Navigate to the repository directory and boot the API:
   ```bash
   node server.js
   ```
   *You will see the initialization sequence confirm the defenses are active.*

2. **Terminal 2 (Launch the Verification Script)**:
   In a separate terminal instance in the same directory, run the test script:
   ```bash
   node test.js
   ```
   *The test suite will execute sequentially against the live server, confirming `201`, `403`, `400`, and `429` status behaviors.*
