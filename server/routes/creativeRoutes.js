const express = require("express");
const router = express.Router();
const { getCreatives, createCreative } = require("../controllers/creativeController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/", getCreatives);
router.post("/", protect, authorize("admin"), createCreative);

module.exports = router;
