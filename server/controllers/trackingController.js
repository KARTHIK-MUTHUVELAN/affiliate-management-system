const Affiliate = require("../models/Affiliate");
const AffiliateLink = require("../models/AffiliateLink");
const Click = require("../models/Click");
const Conversion = require("../models/Conversion");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");
const { calculateCommission } = require("../services/commissionService");
const { detectRepeatedIpFraud } = require("../services/fraudService");

exports.recordClick = asyncHandler(async (req, res) => {
  const { linkId, affiliateId, subId, referrer } = req.body;

  if (!linkId || !affiliateId) {
    res.status(400);
    throw new Error("linkId and affiliateId are required");
  }

  const link = await AffiliateLink.findById(linkId);
  if (!link) {
    res.status(404);
    throw new Error("Affiliate link not found");
  }

  if (link.expiryDate && new Date(link.expiryDate) < new Date()) {
    res.status(400);
    throw new Error("Link has expired");
  }

  const click = await Click.create({
    affiliateId,
    linkId,
    subId: subId || link.subId || "",
    ipAddress: req.ip || req.headers["x-forwarded-for"] || "127.0.0.1",
    userAgent: req.headers["user-agent"] || "",
    referrer: referrer || req.headers.referer || "",
    cookieId: req.cookies.affiliateCookie || "",
  });

  const fraud = await detectRepeatedIpFraud({
    affiliateId,
    ipAddress: click.ipAddress,
    clickId: click._id,
  });

  if (fraud) {
    click.isFraud = true;
    await click.save();
  }

  await Affiliate.findByIdAndUpdate(affiliateId, { $inc: { totalClicks: 1, fraudScore: fraud ? 1 : 0 } });

  const affiliate = await Affiliate.findById(affiliateId);

  res.cookie("affiliateCookie", String(affiliateId), {
    maxAge: (affiliate?.cookieDuration || 30) * 24 * 60 * 60 * 1000,
    sameSite: "lax",
  });

  res.status(201).json({ message: "Click recorded", click, isFraud: fraud });
});

exports.recordConversion = asyncHandler(async (req, res) => {
  const { affiliateId, clickId, orderId, productId, saleAmount } = req.body;

  if (!affiliateId || !orderId || !productId || !saleAmount) {
    res.status(400);
    throw new Error("affiliateId, orderId, productId and saleAmount are required");
  }

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const affiliate = await Affiliate.findById(affiliateId);
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate not found");
  }

  const salesCount = await Conversion.countDocuments({ affiliateId });
  const commission = await calculateCommission(productId, Number(saleAmount), salesCount + 1);

  const conversion = await Conversion.create({
    affiliateId,
    clickId: clickId || undefined,
    orderId,
    productId,
    saleAmount,
    commissionType: commission.commissionType,
    commissionValue: commission.commissionValue,
    commissionAmount: commission.commissionAmount,
    status: "pending",
  });

  affiliate.totalConversions += 1;
  affiliate.totalEarnings += commission.commissionAmount;
  affiliate.availableBalance += commission.commissionAmount;
  await affiliate.save();

  res.status(201).json({ message: "Conversion recorded", conversion });
});
