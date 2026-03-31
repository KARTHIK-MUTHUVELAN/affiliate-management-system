const mongoose = require("mongoose");

const clickSchema = new mongoose.Schema(
  {
    affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
    linkId: { type: mongoose.Schema.Types.ObjectId, ref: "AffiliateLink", required: true },
    subId: { type: String, default: "" },
    ipAddress: { type: String, default: "" },
    userAgent: { type: String, default: "" },
    referrer: { type: String, default: "" },
    clickedAt: { type: Date, default: Date.now },
    cookieId: { type: String, default: "" },
    isFraud: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Click", clickSchema);
