const CommissionRule = require("../models/CommissionRule");
const Product = require("../models/Product");

const calculateCommission = async (productId, saleAmount, salesCount = 1) => {
  const rule = await CommissionRule.findOne({ productId, isActive: true });

  if (!rule) {
    const product = await Product.findById(productId);
    const type = product?.defaultCommissionType || "percentage";
    const value = product?.defaultCommissionValue || 10;

    let amount = 0;
    if (type === "flat") amount = value;
    if (type === "percentage") amount = (saleAmount * value) / 100;
    if (type === "hybrid") amount = value + (saleAmount * 0.05);

    return {
      commissionType: type,
      commissionValue: value,
      commissionAmount: Number(amount.toFixed(2)),
    };
  }

  let commissionAmount = 0;

  if (rule.type === "flat") {
    commissionAmount = rule.flatAmount;
  } else if (rule.type === "percentage") {
    commissionAmount = (saleAmount * rule.percentage) / 100;
  } else if (rule.type === "hybrid") {
    commissionAmount = rule.flatAmount + (saleAmount * rule.percentage) / 100;
  }

  if (salesCount >= rule.minVolume && (!rule.maxVolume || salesCount <= rule.maxVolume)) {
    commissionAmount += rule.bonusAmount;
  }

  return {
    commissionType: rule.type,
    commissionValue: rule.type === "percentage" ? rule.percentage : rule.flatAmount,
    commissionAmount: Number(commissionAmount.toFixed(2)),
  };
};

module.exports = { calculateCommission };
