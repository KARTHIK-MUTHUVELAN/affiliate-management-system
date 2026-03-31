const express = require("express");
const router = express.Router();
const { recordClick, recordConversion } = require("../controllers/trackingController");

router.post("/click", recordClick);
router.post("/conversion", recordConversion);

module.exports = router;
