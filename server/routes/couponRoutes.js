const express = require("express");
const router = express.Router();
const { generateCoupon } = require("../controllers/couponController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post("/generate", protect, authorize("admin"), generateCoupon);

module.exports = router;
