const mongoose = require("mongoose");

const affiliateLinkSchema = new mongoose.Schema(
  {
    affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    baseUrl: { type: String, required: true },
    referralUrl: { type: String, required: true },
    subId: { type: String, default: "" },
    deepLink: { type: String, default: "" },
    expiryDate: { type: Date },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AffiliateLink", affiliateLinkSchema);
