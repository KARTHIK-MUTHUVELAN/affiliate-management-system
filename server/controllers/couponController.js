const Creative = require("../models/Creative");
const asyncHandler = require("../utils/asyncHandler");
const generateCouponCode = require("../utils/generateCouponCode");

exports.generateCoupon = asyncHandler(async (req, res) => {
  const { title = "Affiliate Coupon", description = "" } = req.body;
  const couponCode = generateCouponCode("AFF");
  const creative = await Creative.create({
    title,
    type: "coupon",
    couponCode,
    description,
  });
  res.status(201).json({ message: "Coupon generated", creative });
});
