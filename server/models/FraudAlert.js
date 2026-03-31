const mongoose = require("mongoose");

const fraudAlertSchema = new mongoose.Schema(
  {
    affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate" },
    clickId: { type: mongoose.Schema.Types.ObjectId, ref: "Click" },
    conversionId: { type: mongoose.Schema.Types.ObjectId, ref: "Conversion" },
    reason: { type: String, required: true },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FraudAlert", fraudAlertSchema);
