const express = require("express");
console.log("🔥 jobs.js loaded AND EXECUTING");
const router = express.Router();
const db = require("../db");
const axios = require("axios");

// Create Job
router.post("/", (req, res) => {
  const { taskName, payload, priority } = req.body;

  const sql =
    "INSERT INTO jobs (taskName, payload, priority, status) VALUES (?, ?, ?, 'pending')";

  db.query(sql, [taskName, JSON.stringify(payload), priority], (err, result) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json({ message: "Job created", jobId: result.insertId });
  });
});

// Get All Jobs
router.get("/", (req, res) => {
  db.query("SELECT * FROM jobs", (err, jobs) => {
    if (err) return res.status(500).json({ error: "DB error" });
    res.json(jobs);
  });
});

// Run Job + Webhook (FIXED)
router.post("/run-job/:id", (req, res) => {
  const jobId = req.params.id;
  console.log("✅ /run-job route HIT, jobId =", jobId);

  // respond immediately
  res.json({ message: "Job started" });

  setTimeout(() => {
    console.log("⏳ 3 seconds passed");

    db.query(
      "UPDATE jobs SET status='completed' WHERE id=?",
      [jobId],
      (err) => {
        if (err) {
          console.error("❌ Update failed:", err);
          return;
        }

        console.log("✅ Job marked as COMPLETED");

        db.query(
          "SELECT * FROM jobs WHERE id=?",
          [jobId],
          (err, rows) => {
            if (err || rows.length === 0) {
              console.log("❌ Job not found");
              return;
            }

            const job = rows[0];
            console.log("📦 Job fetched, sending webhook");

            axios.post(
  "https://webhook.site/409369d1-7f3a-415c-87f7-0e585b52cd0e",
  {
    jobId: job.id,
    taskName: job.taskName,
    priority: job.priority,
    payload:
      typeof job.payload === "string"
        ? JSON.parse(job.payload)
        : job.payload,
    completedAt: new Date()
  }
)
.then(() => {
  console.log("🚀 Webhook sent successfully");
})
.catch(e => {
  console.error("❌ Webhook failed:", e.response?.status, e.message);
});


          }
        );
      }
    );
  }, 3000);
});

module.exports = router;

