import { useState } from "react";
import "./style.css";

export default function LMSDashboard() {
  const [mode, setMode] = useState("csv");

  return (
    <div className="container">

      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">🤖 LMS Automation</div>

        <ul>
          <li>🏠 Dashboard</li>
          <li>🏫 Schools</li>
          <li className="active">👤 Process Data</li>
          <li>📄 CSV Preview</li>
          <li>🔗 LMS Sync</li>
          <li>⚙️ Activity Logs</li>
        </ul>
      </div>

      {/* Main */}
      <div className="main">

        {/* Header */}
        <div className="header">
          <div></div>
          <div className="header-right">
            <div className="mic">🎤</div>
            <div className="profile">
              <div className="avatar"></div>
              <div>
                <div className="welcome">Welcome: Owner</div>
                <div className="role">Super Admin</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats">
          <div className="card">🎓 Total Schools: <b>15</b></div>
          <div className="card">👤 Users Created: <b>1,540</b></div>
          <div className="card">💾 Data Processed: <b>45,670</b></div>
          <div className="card">✅ LMS Connected: <b>Moodle</b></div>
        </div>

        <div className="content-grid">

          {/* Left */}
          <div className="left">

            <div className="card big">
              <h3>Process School Data</h3>

              <p className="school">ABC School</p>
              <input placeholder="docs.google.com/spreadsheets/..." />

              <div className="mode">
                <button
                  className={mode === "csv" ? "active-btn" : ""}
                  onClick={() => setMode("csv")}
                >
                  CSV Download
                </button>

                <button
                  className={mode === "lms" ? "active-btn" : ""}
                  onClick={() => setMode("lms")}
                >
                  LMS Direct Sync
                </button>
              </div>

              <button className="fetch">Fetch Data</button>

              {/* Table */}
              <div className="table-box">
                <h4>Detected User Credentials</h4>
                <table>
                  <thead>
                    <tr>
                      <th></th>
                      <th>Name</th>
                      <th>Role</th>
                      <th>Grade</th>
                      <th>Username</th>
                      <th>Password</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><input type="checkbox" defaultChecked /></td>
                      <td>Rahul</td>
                      <td>Learner</td>
                      <td>Grade 2</td>
                      <td>rahul.sharma.g2</td>
                      <td>Pass@1234</td>
                    </tr>
                    <tr>
                      <td><input type="checkbox" /></td>
                      <td>Neha</td>
                      <td>Educator</td>
                      <td>All</td>
                      <td>neha.soni</td>
                      <td>Pass@5678</td>
                    </tr>
                    <tr>
                      <td><input type="checkbox" defaultChecked /></td>
                      <td>Amit</td>
                      <td>Learner</td>
                      <td>Grade 3</td>
                      <td>amit.verma.g3</td>
                      <td>Pass@4321</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button className="process">Process Selected</button>
            </div>
          </div>

          {/* Right */}
          <div className="right">

            <div className="card voice">
              <div className="robot">🤖</div>
              <p className="listen">Listening...</p>
              <p className="help">How can I help you?</p>

              <div className="voice-actions">
                <div>Fetch latest data</div>
                <div>Generate CSV file</div>
                <div>Sync users with LMS</div>
              </div>

              <button className="stop">STOP LISTENING</button>
            </div>

            <div className="card logs">
              <h4>Recent Logs</h4>
              <p>owner@gmail.com Created users</p>
              <p>admin.singh Processed data</p>
              <p>rahul.verma Uploaded sheet</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
