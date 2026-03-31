const mongoose = require("mongoose");

const affiliateSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    affiliateCode: { type: String, required: true, unique: true },
    address: { type: String, default: "" },
    kycDocument: { type: String, default: "" },
    paymentMethod: {
      type: String,
      enum: ["bank", "paypal", "upi"],
      default: "upi",
    },
    bankDetails: {
      accountHolder: { type: String, default: "" },
      accountNumber: { type: String, default: "" },
      ifsc: { type: String, default: "" },
      bankName: { type: String, default: "" },
    },
    paypalEmail: { type: String, default: "" },
    upiId: { type: String, default: "" },
    cookieDuration: { type: Number, default: 30 },
    totalClicks: { type: Number, default: 0 },
    totalConversions: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    availableBalance: { type: Number, default: 0 },
    paidAmount: { type: Number, default: 0 },
    fraudScore: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Affiliate", affiliateSchema);
