const express = require("express");
const router = express.Router();
const { getAffiliateReport, getAdminReport, getRoiReport } = require("../controllers/reportController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/affiliate", protect, authorize("affiliate"), getAffiliateReport);
router.get("/admin", protect, authorize("admin"), getAdminReport);
router.get("/roi", protect, authorize("admin"), getRoiReport);

module.exports = router;
