const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/libra", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

// Schemas
const userSchema = new mongoose.Schema({
  email: String,
  password: String
});

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  year: Number
});

const User = mongoose.model("User", userSchema);
const Book = mongoose.model("Book", bookSchema);

// Register
app.post("/api/register", async (req, res) => {
  const { email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "User already exists" });

  const user = new User({ email, password });
  await user.save();
  res.json({ message: "Registered successfully" });
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ message: "Login successful" });
});

// Get all books
app.get("/api/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Add book
app.post("/api/books", async (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) return res.status(400).json({ message: "All fields required" });

  const book = new Book({ title, author, year });
  await book.save();
  res.json({ message: "Book added" });
});

// Search books
app.get("/api/search", async (req, res) => {
  const { query } = req.query;
  const regex = new RegExp(query, "i");
  const books = await Book.find({
    $or: [
      { title: regex },
      { author: regex },
      { year: parseInt(query) || -1 }
    ]
  });
  res.json(books);
});

// Delete book
app.delete("/api/books/:id", async (req, res) => {
  const { id } = req.params;
  await Book.findByIdAndDelete(id);
  res.json({ message: "Book deleted" });
});

app.listen(PORT, () => {
  console.log('Server running at http://localhost:3000');
});