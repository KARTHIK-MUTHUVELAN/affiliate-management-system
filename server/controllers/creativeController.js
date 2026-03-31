const Creative = require("../models/Creative");
const asyncHandler = require("../utils/asyncHandler");

exports.getCreatives = asyncHandler(async (req, res) => {
  const creatives = await Creative.find().sort({ createdAt: -1 });
  res.json(creatives);
});

exports.createCreative = asyncHandler(async (req, res) => {
  const creative = await Creative.create(req.body);
  res.status(201).json(creative);
});
