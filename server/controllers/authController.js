const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Affiliate = require("../models/Affiliate");
const generateToken = require("../utils/generateToken");
const generateAffiliateCode = require("../utils/generateAffiliateCode");
const asyncHandler = require("../utils/asyncHandler");

const setTokenCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

exports.registerAffiliate = asyncHandler(async (req, res) => {
  const { name, email, password, phone, address, paymentMethod, paypalEmail, upiId } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role: "affiliate",
    status: "pending",
  });

  const affiliate = await Affiliate.create({
    userId: user._id,
    affiliateCode: generateAffiliateCode(name),
    address: address || "",
    paymentMethod: paymentMethod || "upi",
    paypalEmail: paypalEmail || "",
    upiId: upiId || "",
  });

  res.status(201).json({
    message: "Affiliate registered successfully. Await admin approval.",
    affiliateId: affiliate._id,
  });
});

exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    res.status(400);
    throw new Error("Invalid credentials");
  }

  if (user.role === "affiliate" && user.status !== "approved") {
    res.status(403);
    throw new Error(`Affiliate account is ${user.status}. Approval required.`);
  }

  const token = generateToken(user._id, user.role);
  setTokenCookie(res, token);

  res.json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
  });
});

exports.getCurrentUser = asyncHandler(async (req, res) => {
  res.json(req.user);
});

exports.logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
});
