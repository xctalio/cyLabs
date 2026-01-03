const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/auth");

console.log("App started");

const app = express();

// body parser for JSON and form
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// home page forwarder
app.get("/", (req, res) => {
  res.send(`
    <h2>Bug Bounty Lab</h2>
    <p>Server is running</p>
    <ul>
      <li><a href="/register">Register</a></li>
      <li><a href="/login">Login</a></li>
    </ul>
  `);
});

// register page
app.get("/register", (req, res) => {
  res.send(`
    <h3>Register</h3>
    <form method="POST" action="/auth/register">
      <input name="email" placeholder="email" required /><br/><br/>
      <input name="password" type="password" placeholder="password" required /><br/><br/>
      <button type="submit">Register</button>
    </form>
    <br/>
    <a href="/">Back</a>
  `);
});

// login page
app.get("/login", (req, res) => {
  res.send(`
    <h3>Login</h3>
    <form method="POST" action="/auth/login">
      <input name="email" placeholder="email" required /><br/><br/>
      <input name="password" type="password" placeholder="password" required /><br/><br/>
      <button type="submit">Login</button>
    </form>
    <br/>
    <a href="/">Back</a>
  `);
});

// auth routes
app.use("/auth", authRoutes);

const authMiddleware = require("./middleware/auth");
const User = require("./models/User");

// database + server start
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("DB connected");
    app.listen(3000, () => {
      console.log("Server running");
      console.log("Open: http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log("DB connection error");
    console.log(err);
  });