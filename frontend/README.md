XML Document Metadata Management System
Overview
This project is a full-stack document metadata management system built as a technical assignment.

The system:
Generates structured XML test data
Simulates a remote XML data source
Imports XML into a relational database (SQLite)
Exposes a REST API with filtering and sorting
Provides a React-based frontend interface
Includes automated backend tests
The implementation focuses on clean architecture, separation of concerns, and testability.

Architecture
XML Generator
|
Simulated Remote Endpoint
|
Loader (HTTP fetch)
|
Importer (XML parsing + DB transaction)
|
SQLite Database
|
REST API (Express)
|
React Frontend

Tech Stack
Backend
Node.js
Express
SQLite (better-sqlite3)
fast-xml-parser
Jest + Supertest

Frontend
React (Vite)
Axios
Features

XML structure generation with randomized test data
Remote XML simulation endpoint
XML parsing and transactional import

REST API with:
Filtering (category, importance, active, unit, fileType)
Search (title/description)
Sorting
React frontend with dynamic filtering
Automated backend tests

Installation & Setup
Requirements
Node.js 18+

Check version:
node -v
npm -v

Backend Setup
cd backend
npm install
npm run gen:xml
npm run dev

Backend runs on:
http://localhost:3000

Health check:
http://localhost:3000/health

Import XML into Database
PowerShell:

    Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/import -ContentType "application/json" -Body "{}"

Verify:

    http://localhost:3000/api/documents

Frontend Setup
cd frontend
npm install
npm run dev

Frontend runs on:

    http://localhost:5173

    API Endpoints
    Get Documents
    GET /api/documents

Filtering
/api/documents?category=iekšējs
/api/documents?importance=kritisks
/api/documents?active=jā

Search
/api/documents?q=keyword

Sorting
/api/documents?sort=createdAt&order=desc

Testing
Backend tests cover:
XML import logic
API response structure
Filtering behavior

Run tests:
cd backend
npm test
