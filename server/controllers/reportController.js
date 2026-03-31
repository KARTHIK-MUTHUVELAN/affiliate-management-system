const Affiliate = require("../models/Affiliate");
const Conversion = require("../models/Conversion");
const Click = require("../models/Click");
const Payout = require("../models/Payout");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");
const { getAdminOverview } = require("../services/reportService");

exports.getAffiliateReport = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate not found");
  }

  const [clicks, conversions, payouts] = await Promise.all([
    Click.countDocuments({ affiliateId: affiliate._id }),
    Conversion.find({ affiliateId: affiliate._id }).populate("productId", "name"),
    Payout.find({ affiliateId: affiliate._id }),
  ]);

  res.json({
    clicks,
    conversionsCount: conversions.length,
    conversionRate: clicks ? Number(((conversions.length / clicks) * 100).toFixed(2)) : 0,
    earnings: affiliate.totalEarnings,
    payouts,
    conversions,
  });
});

exports.getAdminReport = asyncHandler(async (req, res) => {
  const overview = await getAdminOverview();
  const topAffiliates = await Affiliate.find().populate("userId", "name email").sort({ totalEarnings: -1 }).limit(10);
  const topProducts = await Product.find().sort({ price: -1 }).limit(10);
  const payoutSummary = await Payout.find().sort({ createdAt: -1 }).limit(20).populate("affiliateId", "affiliateCode");
  res.json({ overview, topAffiliates, topProducts, payoutSummary });
});

exports.getRoiReport = asyncHandler(async (req, res) => {
  const conversions = await Conversion.find();
  const payouts = await Payout.find();

  const revenue = conversions.reduce((sum, item) => sum + item.saleAmount, 0);
  const payoutCost = payouts.reduce((sum, item) => sum + item.finalAmount, 0);
  const roi = payoutCost ? Number((((revenue - payoutCost) / payoutCost) * 100).toFixed(2)) : 0;

  res.json({ revenue, payoutCost, roi });
});
