const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "mysql1312", // 🔴 put your mysql password
  database: "voice_ride"
});

db.connect(err => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

// ✅ TEST API
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ✅ SAVE BOOKING

app.use(express.json());

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Example response
  res.json({ message: "Login successful" });
});
// ✅ GET BOOKINGS
app.get("/rides", (req, res) => {
  db.query("SELECT * FROM rides", (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
});
app.use(express.json()); // make sure this is present

app.post("/book", (req, res) => {
  const { pickup, destination } = req.body;

  console.log("Booking received:", pickup, destination);

  // 👉 OPTIONAL: insert into MySQL
  db.query("INSERT INTO bookings (pickup, destination) VALUES (?, ?)", [pickup, destination]);

  res.send("Ride booked successfully 🚗");
});
app.listen(5000, () => {
  console.log("Server running on port 5000 🔥");
});