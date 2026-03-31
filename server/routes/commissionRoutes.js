const express = require("express");
const router = express.Router();
const { createRule, getRules, updateRule, updateConversionStatus } = require("../controllers/commissionController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/rules", protect, getRules);
router.post("/rules", protect, authorize("admin"), createRule);
router.put("/rules/:id", protect, authorize("admin"), updateRule);
router.put("/:id/status", protect, authorize("admin"), updateConversionStatus);

module.exports = router;
