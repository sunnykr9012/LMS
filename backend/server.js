const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

/* AI ROLE DETECT */
function detectRole(text = "") {
  text = text.toLowerCase();
  if (text.includes("teacher")) return "Educator";
  if (text.includes("head") || text.includes("principal")) return "Head";
  return "Learner";
}

/* USER GENERATE */
function generateUser(name, grade, role) {
  const clean = name.toLowerCase().replace(/ /g, "");
  return {
    name,
    role,
    grade,
    username: `${clean}.g${grade}`,
    password: `Pass@${Math.floor(1000 + Math.random() * 9000)}`
  };
}

/* FETCH SHEET */
app.post("/api/fetch", async (req, res) => {
  try {
    const { sheetUrl } = req.body;

    const sheetId = sheetUrl.split("/d/")[1].split("/")[0];
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`;

    const response = await axios.get(url);
    const rows = response.data.split("\n").slice(1);

    let users = [];

    rows.forEach(r => {
      const col = r.split(",");
      if (!col[0]) return;

      const name = col[0];
      const roleText = col[1] || "";
      const grade = col[2] || "1";

      const role = detectRole(roleText);
      users.push(generateUser(name, grade, role));
    });

    res.json(users);
  } catch (err) {
    res.status(500).send("Sheet Error");
  }
});

/* CSV */
app.post("/api/csv", (req, res) => {
  const users = req.body;

  let csv = "Name,Role,Grade,Username,Password\n";
  users.forEach(u => {
    csv += `${u.name},${u.role},${u.grade},${u.username},${u.password}\n`;
  });

  res.header("Content-Type", "text/csv");
  res.attachment("users.csv");
  res.send(csv);
});

/* LMS */
app.post("/api/lms", async (req, res) => {
  const users = req.body;

  try {
    for (let u of users) {
      await axios.post("https://yourmoodle.com/webservice/rest/server.php", null, {
        params: {
          wstoken: "YOUR_TOKEN",
          wsfunction: "core_user_create_users",
          moodlewsrestformat: "json",
          users: [{
            username: u.username,
            password: u.password,
            firstname: u.name,
            lastname: "User",
            email: u.username + "@mail.com"
          }]
        }
      });
    }

    res.send("LMS Done");
  } catch {
    res.status(500).send("LMS Error");
  }
});

app.listen(5000, () => console.log("Backend running on 5000"));