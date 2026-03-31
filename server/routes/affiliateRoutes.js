const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, uploadKyc, getDashboard, getConversions, getPayouts } = require("../controllers/affiliateController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.use(protect, authorize("affiliate"));
router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/upload-kyc", upload.single("document"), uploadKyc);
router.get("/dashboard", getDashboard);
router.get("/conversions", getConversions);
router.get("/payouts", getPayouts);

module.exports = router;
