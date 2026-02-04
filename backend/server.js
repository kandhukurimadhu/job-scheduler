require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ mount jobs routes properly
app.use("/jobs", require("./routes/jobs"));

app.get("/", (req, res) => {
  res.send("Job Scheduler API is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
