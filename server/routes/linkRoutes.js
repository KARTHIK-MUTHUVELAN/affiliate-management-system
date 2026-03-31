const express = require("express");
const router = express.Router();
const { createLink, getMyLinks, getPublicLinkInfo } = require("../controllers/linkController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/public/:affiliateCode", getPublicLinkInfo);
router.use(protect, authorize("affiliate"));
router.post("/create", createLink);
router.get("/my-links", getMyLinks);

module.exports = router;
