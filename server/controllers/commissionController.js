const CommissionRule = require("../models/CommissionRule");
const Conversion = require("../models/Conversion");
const Affiliate = require("../models/Affiliate");
const asyncHandler = require("../utils/asyncHandler");

exports.createRule = asyncHandler(async (req, res) => {
  const rule = await CommissionRule.create(req.body);
  res.status(201).json(rule);
});

exports.getRules = asyncHandler(async (req, res) => {
  const rules = await CommissionRule.find().populate("productId", "name price").sort({ createdAt: -1 });
  res.json(rules);
});

exports.updateRule = asyncHandler(async (req, res) => {
  const rule = await CommissionRule.findById(req.params.id);
  if (!rule) {
    res.status(404);
    throw new Error("Rule not found");
  }
  Object.assign(rule, req.body);
  await rule.save();
  res.json(rule);
});

exports.updateConversionStatus = asyncHandler(async (req, res) => {
  const conversion = await Conversion.findById(req.params.id);
  if (!conversion) {
    res.status(404);
    throw new Error("Conversion not found");
  }

  const previousStatus = conversion.status;
  conversion.status = req.body.status || conversion.status;
  await conversion.save();

  if (previousStatus !== "paid" && conversion.status === "paid") {
    await Affiliate.findByIdAndUpdate(conversion.affiliateId, {
      $inc: { availableBalance: -conversion.commissionAmount, paidAmount: conversion.commissionAmount },
    });
  }

  res.json({ message: "Conversion status updated", conversion });
});
