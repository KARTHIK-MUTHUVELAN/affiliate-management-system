const mongoose = require("mongoose");

const creativeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: {
      type: String,
      enum: ["banner", "text", "coupon", "template"],
      required: true,
    },
    imageUrl: { type: String, default: "" },
    fileUrl: { type: String, default: "" },
    couponCode: { type: String, default: "" },
    description: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Creative", creativeSchema);
