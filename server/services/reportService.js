const Affiliate = require("../models/Affiliate");
const Conversion = require("../models/Conversion");
const Click = require("../models/Click");
const Payout = require("../models/Payout");
const FraudAlert = require("../models/FraudAlert");

const getAdminOverview = async () => {
  const [totalAffiliates, totalClicks, totalConversions, payoutAgg, fraudCount] = await Promise.all([
    Affiliate.countDocuments(),
    Click.countDocuments(),
    Conversion.countDocuments(),
    Payout.aggregate([{ $group: { _id: null, total: { $sum: "$finalAmount" } } }]),
    FraudAlert.countDocuments(),
  ]);

  return {
    totalAffiliates,
    totalClicks,
    totalConversions,
    totalPaid: payoutAgg[0]?.total || 0,
    fraudCount,
    conversionRate: totalClicks ? Number(((totalConversions / totalClicks) * 100).toFixed(2)) : 0,
  };
};

module.exports = { getAdminOverview };
