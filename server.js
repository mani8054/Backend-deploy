require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Student = require("./Model/Studentdb");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "Public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
  });

// Home Page
app.get("/", (req, res) => {
  res.render("Home"); // Make sure your file is views/home.ejs
});

// Add Student Page
app.get("/Addstudent", (req, res) => {
  res.render("Addstudent");
});

// Save Student
app.post("/student", async (req, res) => {
  try {
    const { name, father, phone } = req.body;

    await Student.create({
      name,
      father,
      phone,
    });

    res.redirect("/Display");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving student");
  }
});

// Display Students
app.get("/Display", async (req, res) => {
  try {
    const students = await Student.find();

    res.render("Display", {
      students,
      message: "",
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading students");
  }
});

// Delete Student
app.get("/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);

    res.redirect("/Display");
  } catch (err) {
    console.error(err);
    res.status(500).send("Delete failed");
  }
});

// Edit Page
app.get("/Update/:id", async (req, res) => {
  try {
    const data = await Student.findById(req.params.id);

    if (!data) {
      return res.status(404).send("Student not found");
    }

    res.render("Update", { data });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading update page");
  }
});

// Update Student
app.post("/update/:id", async (req, res) => {
  try {
    const { name, father, phone } = req.body;

    await Student.findByIdAndUpdate(
      req.params.id,
      {
        name,
        father,
        phone,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.redirect("/Display");
  } catch (err) {
    console.error(err);
    res.status(500).send("Update failed");
  }
});

// 404 Page
app.use((req, res) => {
  res.status(404).send("404 Page Not Found");
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port ${PORT}`);
});