import { useState } from "react";
import "./App.css";

function App() {
  const [sheetUrl, setSheetUrl] = useState("");
  const [users, setUsers] = useState([]);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/fetch", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ sheetUrl })
    });

    const data = await res.json();
    setUsers(data);
  };

  const downloadCSV = async () => {
    const res = await fetch("http://localhost:5000/api/csv", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(users)
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    a.click();
  };

  const syncLMS = async () => {
    await fetch("http://localhost:5000/api/lms", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(users)
    });

    alert("Synced 🚀");
  };

  return (
    <div className="app">

      <div className="sidebar">
        <h2>🤖 LMS</h2>
        <p>Dashboard</p>
        <p>Schools</p>
        <p>Process Data</p>
        <p>CSV</p>
        <p>LMS Sync</p>
      </div>

      <div className="main">
        <h2>Google Sheet</h2>

        <input
          placeholder="Paste Sheet URL"
          onChange={(e)=>setSheetUrl(e.target.value)}
        />

        <button onClick={fetchData}>Fetch Data</button>
        <button onClick={downloadCSV}>Download CSV</button>
        <button onClick={syncLMS}>Sync LMS</button>

        <table>
          <thead>
            <tr>
              <th>Name</th><th>Role</th><th>Grade</th><th>Username</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u,i)=>(
              <tr key={i}>
                <td>{u.name}</td>
                <td>{u.role}</td>
                <td>{u.grade}</td>
                <td>{u.username}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default App;