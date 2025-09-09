const express = require("express");
const mongoose = require("mongoose");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const session = require("express-session");

require("dotenv").config();

// MIDDLEWARES
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // Set to true in production with HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));
app.use(bodyParser.json());

// CONFIGURATIONS
const PORT = process.env.PORT || 3000;
const PASSWORD = process.env.PASSWORD;

// DATABASE CONNECTION
const mongoURL = process.env.MONGODB_URL || `mongodb://localhost:27017/task_manager`;

// Disable MongoDB connection for now - use in-memory storage
console.log("Running in development mode with in-memory storage");
console.log("For production, configure MongoDB connection");

// ROUTES
const taskRoutes = require("./routes/TaskRoutes");
const userRoutes = require("./routes/userRoutes");


app.use("/task",taskRoutes);
app.use("/user", userRoutes);

/////////////////////////////////////////////////////////////
app.listen(PORT, () => {
  console.log(`app is running on ${PORT}`);
});
