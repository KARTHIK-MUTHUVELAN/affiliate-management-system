const Affiliate = require("../models/Affiliate");
const AffiliateLink = require("../models/AffiliateLink");
const asyncHandler = require("../utils/asyncHandler");

exports.createLink = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate not found");
  }

  const { baseUrl, productId, subId, deepLink, expiryDate } = req.body;
  if (!baseUrl) {
    res.status(400);
    throw new Error("baseUrl is required");
  }

  const root = process.env.CLIENT_URL || "http://localhost:5173";
  const referralUrl = `${root}/track/${affiliate.affiliateCode}?baseUrl=${encodeURIComponent(baseUrl)}${subId ? `&subid=${encodeURIComponent(subId)}` : ""}`;

  const link = await AffiliateLink.create({
    affiliateId: affiliate._id,
    productId: productId || undefined,
    baseUrl,
    referralUrl,
    subId: subId || "",
    deepLink: deepLink || "",
    expiryDate: expiryDate || undefined,
  });

  res.status(201).json(link);
});

exports.getMyLinks = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  const links = await AffiliateLink.find({ affiliateId: affiliate._id }).sort({ createdAt: -1 }).populate("productId", "name");
  res.json(links);
});

exports.getPublicLinkInfo = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ affiliateCode: req.params.affiliateCode });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate code not found");
  }
  res.json({
    affiliateId: affiliate._id,
    affiliateCode: affiliate.affiliateCode,
    baseUrl: req.query.baseUrl || "",
    subId: req.query.subid || "",
  });
});
