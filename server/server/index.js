const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const students = [
  { id: 1, name: "Alice", major: "CS" },
  { id: 2, name: "Bob", major: "Math" },
  { id: 3, name: "Charlie", major: "Physics" }
];

const courses = [
  { id: 1, title: "DSA", credits: 4 },
  { id: 2, title: "DBMS", credits: 3 },
  { id: 3, title: "OS", credits: 4 }
];

const faculty = [
  { id: 1, name: "Dr. Smith", department: "CS" },
  { id: 2, name: "Dr. Lee", department: "Math" },
  { id: 3, name: "Dr. Brown", department: "Physics" }
];
app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/faculty", (req, res) => {
  res.json(faculty);
});