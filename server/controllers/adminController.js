const User = require("../models/User");
const Affiliate = require("../models/Affiliate");
const FraudAlert = require("../models/FraudAlert");
const Conversion = require("../models/Conversion");
const asyncHandler = require("../utils/asyncHandler");
const { getAdminOverview } = require("../services/reportService");

exports.getAllAffiliates = asyncHandler(async (req, res) => {
  const affiliates = await Affiliate.find()
    .populate("userId", "name email phone role status createdAt")
    .sort({ createdAt: -1 });
  res.json(affiliates);
});

exports.getPendingAffiliates = asyncHandler(async (req, res) => {
  const users = await User.find({ role: "affiliate", status: "pending" }).sort({ createdAt: -1 });
  const userIds = users.map((u) => u._id);
  const affiliates = await Affiliate.find({ userId: { $in: userIds } }).populate("userId", "name email phone status");
  res.json(affiliates);
});

exports.approveAffiliate = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user || user.role !== "affiliate") {
    res.status(404);
    throw new Error("Affiliate user not found");
  }
  user.status = "approved";
  await user.save();
  res.json({ message: "Affiliate approved successfully" });
});

exports.rejectAffiliate = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user || user.role !== "affiliate") {
    res.status(404);
    throw new Error("Affiliate user not found");
  }
  user.status = "rejected";
  await user.save();
  res.json({ message: "Affiliate rejected successfully" });
});

exports.getDashboard = asyncHandler(async (req, res) => {
  const overview = await getAdminOverview();
  const topAffiliates = await Affiliate.find().populate("userId", "name email").sort({ totalEarnings: -1 }).limit(5);
  const latestConversions = await Conversion.find().sort({ createdAt: -1 }).limit(10).populate("productId", "name");
  res.json({ overview, topAffiliates, latestConversions });
});

exports.getFraudAlerts = asyncHandler(async (req, res) => {
  const alerts = await FraudAlert.find()
    .populate("affiliateId", "affiliateCode")
    .sort({ createdAt: -1 });
  res.json(alerts);
});
