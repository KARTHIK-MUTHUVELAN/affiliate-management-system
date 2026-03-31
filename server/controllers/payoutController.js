const Affiliate = require("../models/Affiliate");
const Payout = require("../models/Payout");
const asyncHandler = require("../utils/asyncHandler");

exports.requestPayout = asyncHandler(async (req, res) => {
  const affiliate = await Affiliate.findOne({ userId: req.user._id });
  if (!affiliate) {
    res.status(404);
    throw new Error("Affiliate profile not found");
  }

  const threshold = 500;
  if (affiliate.availableBalance < threshold) {
    res.status(400);
    throw new Error(`Minimum payout threshold is ${threshold}`);
  }

  const totalAmount = affiliate.availableBalance;
  const tdsAmount = Number((totalAmount * 0.05).toFixed(2));
  const finalAmount = Number((totalAmount - tdsAmount).toFixed(2));

  const payout = await Payout.create({
    affiliateId: affiliate._id,
    totalAmount,
    tdsAmount,
    finalAmount,
    paymentMethod: affiliate.paymentMethod,
    payoutStatus: "pending",
  });

  res.status(201).json({ message: "Payout request submitted", payout });
});

exports.getPayoutHistory = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.user.role === "affiliate") {
    const affiliate = await Affiliate.findOne({ userId: req.user._id });
    filter.affiliateId = affiliate._id;
  }
  const payouts = await Payout.find(filter).sort({ createdAt: -1 }).populate("affiliateId", "affiliateCode");
  res.json(payouts);
});

exports.processBulkPayout = asyncHandler(async (req, res) => {
  const { payoutIds = [] } = req.body;
  if (!Array.isArray(payoutIds) || payoutIds.length === 0) {
    res.status(400);
    throw new Error("payoutIds array is required");
  }

  const payouts = await Payout.find({ _id: { $in: payoutIds } });

  for (const payout of payouts) {
    if (payout.payoutStatus !== "completed") {
      payout.payoutStatus = "completed";
      payout.paidAt = new Date();
      payout.transactionRef = `TXN-${Date.now()}-${String(payout._id).slice(-5)}`;
      await payout.save();

      await Affiliate.findByIdAndUpdate(payout.affiliateId, {
        $inc: {
          availableBalance: -payout.totalAmount,
          paidAmount: payout.finalAmount,
        },
      });
    }
  }

  res.json({ message: "Bulk payout processed", count: payouts.length });
});
