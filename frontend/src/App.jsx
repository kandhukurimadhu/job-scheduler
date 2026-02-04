import { useEffect, useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("Low");
  const [payload, setPayload] = useState("");
  const [message, setMessage] = useState("");

  const BACKEND_URL = "http://localhost:5000";

  // Fetch all jobs
  const fetchJobs = async () => {
    const res = await fetch(`${BACKEND_URL}/jobs`);
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Create Job
  const createJob = async () => {
    if (!taskName || !payload) {
      alert("Task name and payload required");
      return;
    }

    await fetch(`${BACKEND_URL}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        taskName,
        priority,
        payload: JSON.parse(payload),
      }),
    });

    setTaskName("");
    setPayload("");
    fetchJobs();
  };

  // Run Job
  const runJob = async (id) => {
    const res = await fetch(`${BACKEND_URL}/jobs/run-job/${id}`, {
      method: "POST",
    });
    const data = await res.json();
    setMessage(data.message);
    setTimeout(fetchJobs, 3500);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Job Scheduler</h1>

      {/* CREATE JOB */}
      <h2>Create Job</h2>
      <input
        placeholder="Task Name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <br /><br />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <br /><br />

      <textarea
        placeholder='Payload (JSON) example: {"message":"Hello"}'
        rows="4"
        cols="40"
        value={payload}
        onChange={(e) => setPayload(e.target.value)}
      />
      <br /><br />

      <button onClick={createJob}>Create Job</button>

      <hr />

      {/* JOB LIST */}
      <h2>Jobs</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.id}</td>
              <td>{job.taskName}</td>
              <td>{job.priority}</td>
              <td>{job.status}</td>
              <td>
                <button onClick={() => runJob(job.id)}>Run</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>{message}</p>
    </div>
  );
}

export default App;


