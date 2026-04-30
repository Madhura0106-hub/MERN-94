const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection (NO OLD OPTIONS)
mongoose.connect("mongodb://127.0.0.1:27017/authDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("DB Error:", err));


// ✅ Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", UserSchema);


// ✅ REGISTER API
app.post("/register", async (req, res) => {
  try {
    console.log("Register Data:", req.body);

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "All fields required ❌" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({ success: false, message: "User already exists ❌" });
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.json({ success: true, message: "Registration Successful 🎉" });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ success: false, message: "Server error ❌" });
  }
});


// ✅ LOGIN API
app.post("/login", async (req, res) => {
  try {
    console.log("Login Data:", req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User not found ❌" });
    }

    if (user.password !== password) {
      return res.json({ success: false, message: "Wrong password ❌" });
    }

    res.json({ success: true, user });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ success: false, message: "Server error ❌" });
  }
});


// ✅ Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});