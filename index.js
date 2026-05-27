const express = require("express");
const cors = require("cors");

const resultRoutes = require("./routes/resultRoutes");

const app = express();
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// Connect routes
app.use("/", resultRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});