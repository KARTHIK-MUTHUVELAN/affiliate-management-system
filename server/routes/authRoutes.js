const express = require("express");
const router = express.Router();
const { registerAffiliate, loginUser, getCurrentUser, logoutUser } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register-affiliate", registerAffiliate);
router.post("/login", loginUser);
router.get("/me", protect, getCurrentUser);
router.post("/logout", protect, logoutUser);

module.exports = router;
