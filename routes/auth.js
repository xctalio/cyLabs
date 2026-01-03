const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

/*
  REGISTER
  POST /auth/register
*/
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    // simple check
    if (!email || !password) {
      return res.send("Email and password required");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      email: email,
      password: hashedPassword,
    });

    await user.save();

    res.send(`
      <p>Register success</p>
      <a href="/login">Go to login</a>
    `);
  } catch (err) {
    res.send("Error registering user");
  }
});

/*
  LOGIN
  POST /auth/login
*/
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });
    if (!user) {
      return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.send("Wrong password");
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET
      // no expiry on purpose
    );

    res.send(`
      <p>Login success</p>
      <p>Your token:</p>
      <textarea rows="6" cols="60">${token}</textarea>
      <p>Use this token to access /profile</p>
    `);
  } catch (err) {
    res.send("Login error");
  }
});

module.exports = router;
