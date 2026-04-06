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
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// ✅ SAVE BOOKING
app.post("/book", (req, res) => {
  const { pickup, destination } = req.body;

  const sql = "INSERT INTO rides (pickup, destination) VALUES (?, ?)";

  db.query(sql, [pickup, destination], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Booking Saved ✅");
    }
  });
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

app.listen(5000, () => {
  console.log("Server running on port 5000 🔥");
});