# Job Scheduler System

## Overview
This is a full-stack Job Scheduler application built using:
- Backend: Node.js, Express, MySQL
- Frontend: React (Vite)
- Webhook integration for job completion notifications

---

## Features
- Create jobs with task name, priority, and JSON payload
- View all jobs and their statuses
- Run jobs manually
- Automatically update job status (pending → completed)
- Send webhook notification on job completion

---

## Backend Setup
1. Navigate to backend folder
2. Install dependencies:
   npm install
3. Start server:
   node server.js
4. Backend runs on:
   http://localhost:5000

---

## Frontend Setup
1. Navigate to frontend folder
2. Install dependencies:
   npm install
3. Start frontend:
   npm run dev
4. Frontend runs on:
   http://localhost:5173

---

## API Endpoints
- POST /jobs → Create job
- GET /jobs → List jobs
- POST /jobs/run-job/:id → Run job

---

## Webhook
- Webhook is triggered when a job is completed
- Payload includes jobId, taskName, priority, payload, completedAt

## Webhook Flow

1. User clicks "Run Job" from UI
2. Backend marks job as running
3. Simulates processing using setTimeout
4. Updates job status to completed
5. Sends POST request to webhook.site
6. Webhook receives job completion payload


---

## Database
- MySQL database: jobs_db
- Table: jobs
- Columns: id, taskName, payload, priority, status

---


1. ER Diagram / Schema Design

## Database Schema

Table: jobs

| Column     | Type        | Description                    |
|-----------|-------------|--------------------------------|
| id        | INT (PK)    | Job ID                         |
| taskName  | VARCHAR     | Job name                       |
| payload   | JSON / TEXT | Job payload                    |
| priority  | VARCHAR     | High / Medium / Low            |
| status    | VARCHAR     | pending / completed            |



2. Architecture Explanation


## Architecture

Frontend (React + Vite)
→ Calls Backend REST APIs using Axios

Backend (Node.js + Express)
→ Handles job creation
→ Runs jobs asynchronously
→ Updates job status in MySQL
→ Sends webhook notification on completion

Database (MySQL)
→ Stores jobs and their statuses

Webhook.site
→ Receives job completion payload


## AI Usage Log

AI tools were used to:
- Understand Express route structure
- Debug JSON parsing issues
- Fix webhook integration errors
- Improve README documentation

All logic decisions and debugging were reviewed and implemented manually.



## Author
Kandukuri Madhu
