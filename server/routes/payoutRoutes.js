const express = require("express");
const router = express.Router();
const { requestPayout, getPayoutHistory, processBulkPayout } = require("../controllers/payoutController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/history", protect, getPayoutHistory);
router.post("/request", protect, authorize("affiliate"), requestPayout);
router.post("/process-bulk", protect, authorize("admin"), processBulkPayout);

module.exports = router;
