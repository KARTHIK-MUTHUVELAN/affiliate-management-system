const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const User = require("../models/User");
const Affiliate = require("../models/Affiliate");
const Product = require("../models/Product");
const Creative = require("../models/Creative");
const CommissionRule = require("../models/CommissionRule");
const Conversion = require("../models/Conversion");
const Payout = require("../models/Payout");
const generateAffiliateCode = require("../utils/generateAffiliateCode");

dotenv.config();
connectDB();

const seed = async () => {
  try {
    await Promise.all([
      User.deleteMany(),
      Affiliate.deleteMany(),
      Product.deleteMany(),
      Creative.deleteMany(),
      CommissionRule.deleteMany(),
      Conversion.deleteMany(),
      Payout.deleteMany(),
    ]);

    const hashedAdminPassword = await bcrypt.hash("Admin@123", 10);
    const admin = await User.create({
      name: "System Admin",
      email: "admin@example.com",
      password: hashedAdminPassword,
      role: "admin",
      status: "approved",
      phone: "9999999999",
    });

    const affiliateUsers = await Promise.all(
      ["Karthik", "Priya", "Arun"].map(async (name, index) => {
        const user = await User.create({
          name,
          email: `${name.toLowerCase()}@example.com`,
          password: await bcrypt.hash("Affiliate@123", 10),
          role: "affiliate",
          status: "approved",
          phone: `900000000${index}`,
        });
        const affiliate = await Affiliate.create({
          userId: user._id,
          affiliateCode: generateAffiliateCode(name),
          address: "Chennai, Tamil Nadu",
          paymentMethod: index % 2 === 0 ? "upi" : "bank",
          upiId: `${name.toLowerCase()}@upi`,
          totalClicks: 50 + index * 20,
          totalConversions: 5 + index,
          totalEarnings: 4500 + index * 1000,
          availableBalance: 2500 + index * 700,
          paidAmount: 2000 + index * 600,
        });
        return { user, affiliate };
      })
    );

    const products = await Product.insertMany([
      { name: "Premium Course", category: "Education", price: 1999, defaultCommissionType: "percentage", defaultCommissionValue: 15 },
      { name: "Laptop Bag", category: "Accessories", price: 1499, defaultCommissionType: "percentage", defaultCommissionValue: 12 },
      { name: "Cloud Subscription", category: "Software", price: 2999, defaultCommissionType: "hybrid", defaultCommissionValue: 250 },
      { name: "Fitness Plan", category: "Health", price: 999, defaultCommissionType: "flat", defaultCommissionValue: 150 },
      { name: "Headphones", category: "Electronics", price: 2499, defaultCommissionType: "percentage", defaultCommissionValue: 10 }
    ]);

    await Creative.insertMany([
      { title: "Homepage Banner", type: "banner", imageUrl: "https://via.placeholder.com/728x90", description: "Affiliate banner for homepage" },
      { title: "Top Nav Text Link", type: "text", fileUrl: "https://example.com/text-link", description: "Short promo text link" },
      { title: "Festival Offer Coupon", type: "coupon", couponCode: "AFF-FEST50", description: "Coupon for 50 off" },
      { title: "Landing Page Template", type: "template", fileUrl: "https://example.com/landing-template", description: "Reusable landing page template" }
    ]);

    await CommissionRule.insertMany([
      { name: "Premium Course Rule", type: "percentage", percentage: 15, productId: products[0]._id, minVolume: 0, maxVolume: 0, bonusAmount: 0 },
      { name: "Cloud Hybrid Rule", type: "hybrid", flatAmount: 100, percentage: 5, productId: products[2]._id, minVolume: 5, maxVolume: 50, bonusAmount: 50 },
      { name: "Fitness Flat Rule", type: "flat", flatAmount: 150, productId: products[3]._id, minVolume: 0, maxVolume: 0, bonusAmount: 0 }
    ]);

    for (const [i, item] of affiliateUsers.entries()) {
      await Conversion.create({
        affiliateId: item.affiliate._id,
        orderId: `ORD-SEED-${i + 1}`,
        productId: products[i]._id,
        saleAmount: products[i].price,
        commissionType: "percentage",
        commissionValue: 10,
        commissionAmount: Number((products[i].price * 0.1).toFixed(2)),
        status: "approved",
      });

      await Payout.create({
        affiliateId: item.affiliate._id,
        totalAmount: 1000 + i * 500,
        tdsAmount: 50 + i * 25,
        finalAmount: 950 + i * 475,
        paymentMethod: item.affiliate.paymentMethod,
        payoutStatus: i === 0 ? "completed" : "pending",
        paidAt: i === 0 ? new Date() : undefined,
        transactionRef: i === 0 ? `TXN-SEED-${Date.now()}` : "",
      });
    }

    console.log("Seed completed successfully");
    console.log("Admin:", admin.email, "Password: Admin@123");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seed();
