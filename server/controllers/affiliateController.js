const Affiliate = require("../models/Affiliate");
const Conversion = require("../models/Conversion");
const Payout = require("../models/Payout");
const AffiliateLink = require("../models/AffiliateLink");
const Click = require("../models/Click");
const asyncHandler = require("../utils/asyncHandler");

exports.getProfile = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id }).populate("userId", "name email phone status");
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate profile not found");
  }
  res.json(affiliate);
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate profile not found");
  }

  const fields = [
    "address",
    "paymentMethod",
    "paypalEmail",
    "upiId",
    "cookieDuration",
  ];

  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      affiliate[field] = req.body[field];
    }
  });

  if (req.body.bankDetails) {
    affiliate.bankDetails = {
      ...affiliate.bankDetails,
      ...req.body.bankDetails,
    };
  }

  await affiliate.save();
  res.json({ message: "Profile updated", affiliate });
});

exports.uploadKyc = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate profile not found");
  }
  if (!req.file) {
    res.status(400);
    throw new Error("File is required");
  }
  affiliate.kycDocument = `/uploads/${req.file.filename}`;
  await affiliate.save();

  res.json({ message: "KYC uploaded successfully", kycDocument: affiliate.kycDocument });
});

exports.getDashboard = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate profile not found");
  }

  const [recentConversions, recentClicks, recentLinks, payouts] = await Promise.all([
    Conversion.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 }).limit(5).populate("productId", "name"),
    Click.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 }).limit(5),
    AffiliateLink.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 }).limit(5),
    Payout.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 }).limit(5),
  ]);

  res.json({
    stats: {
      totalClicks: affiliate.totalClicks,
      totalConversions: affiliate.totalConversions,
      totalEarnings: affiliate.totalEarnings,
      availableBalance: affiliate.availableBalance,
      paidAmount: affiliate.paidAmount,
      conversionRate: affiliate.totalClicks
        ? Number(((affiliate.totalConversions / affiliate.totalClicks) * 100).toFixed(2))
        : 0,
    },
    recentConversions,
    recentClicks,
    recentLinks,
    payouts,
  });
});

exports.getConversions = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  const conversions = await Conversion.find({ affiliateId: affiliate._id })
    .sort({ createdAt: -1 })
    .populate("productId", "name price");
  res.json(conversions);
});

exports.getPayouts = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  const payouts = await Payout.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 });
  res.json(payouts);
});
