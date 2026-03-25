const express = require("express");
const authController = require("../controller/authController");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Auth API endpoints
router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/profile", authMiddleware, authController.profile);

module.exports = router;