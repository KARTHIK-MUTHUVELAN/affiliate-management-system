const mongoose = require("mongoose");

const commissionRuleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: {
      type: String,
      enum: ["flat", "percentage", "hybrid"],
      required: true,
    },
    flatAmount: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    minVolume: { type: Number, default: 0 },
    maxVolume: { type: Number, default: 0 },
    bonusAmount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("CommissionRule", commissionRuleSchema);
