const express = require("express");
const router = express.Router();
const { getAllAffiliates, getPendingAffiliates, approveAffiliate, rejectAffiliate, getDashboard, getFraudAlerts } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect, authorize("admin"));
router.get("/affiliates", getAllAffiliates);
router.get("/affiliates/pending", getPendingAffiliates);
router.put("/affiliate/:id/approve", approveAffiliate);
router.put("/affiliate/:id/reject", rejectAffiliate);
router.get("/dashboard", getDashboard);
router.get("/fraud-alerts", getFraudAlerts);

module.exports = router;
