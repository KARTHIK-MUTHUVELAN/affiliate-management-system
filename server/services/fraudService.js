const Click = require("../models/Click");
const FraudAlert = require("../models/FraudAlert");

const detectRepeatedIpFraud = async ({ affiliateId, ipAddress, clickId }) => {
  const recentClicks = await Click.countDocuments({
    affiliateId,
    ipAddress,
    createdAt: { $gte: new Date(Date.now() - 5 * 60 * 1000) },
  });

  if (recentClicks > 10) {
    await FraudAlert.create({
      affiliateId,
      clickId,
      reason: "Too many clicks from the same IP in 5 minutes",
      severity: "high",
    });
    return true;
  }

  return false;
};

module.exports = { detectRepeatedIpFraud };
