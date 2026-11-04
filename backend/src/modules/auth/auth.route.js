const express = require("express");

const {
  signup,
  login,
  getMe
} = require("./auth.controller");
const authenticateUser = require("../../middleware/auth.middleware");

const router = express.Router();

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

router.get("/me", authenticateUser, getMe);

module.exports = router;