const express = require("express");
const router = express.Router();

// import controller
const { getResult } = require("../controllers/resultController");

// API route
router.get("/result/:regNo/:dob", getResult);

module.exports = router;