const mongoose = require("mongoose");

const payoutSchema = new mongoose.Schema(
  {
    affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
    totalAmount: { type: Number, required: true },
    tdsAmount: { type: Number, default: 0 },
    finalAmount: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ["bank", "paypal", "upi"],
      required: true,
    },
    payoutStatus: {
      type: String,
      enum: ["pending", "processing", "completed"],
      default: "pending",
    },
    paidAt: { type: Date },
    transactionRef: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payout", payoutSchema);
