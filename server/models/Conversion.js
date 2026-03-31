const mongoose = require("mongoose");

const conversionSchema = new mongoose.Schema(
  {
    affiliateId: { type: mongoose.Schema.Types.ObjectId, ref: "Affiliate", required: true },
    clickId: { type: mongoose.Schema.Types.ObjectId, ref: "Click" },
    orderId: { type: String, required: true, unique: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    saleAmount: { type: Number, required: true },
    commissionType: {
      type: String,
      enum: ["flat", "percentage", "hybrid"],
      required: true,
    },
    commissionValue: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "paid"],
      default: "pending",
    },
    conversionDate: { type: Date, default: Date.now },
    isFraud: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conversion", conversionSchema);
