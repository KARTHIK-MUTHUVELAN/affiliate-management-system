const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "" },
    price: { type: Number, required: true },
    defaultCommissionType: {
      type: String,
      enum: ["flat", "percentage", "hybrid"],
      default: "percentage",
    },
    defaultCommissionValue: { type: Number, default: 10 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
