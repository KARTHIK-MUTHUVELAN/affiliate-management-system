const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();
connectDB();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({ message: "Affiliate Management System API is running" });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/affiliates", require("./routes/affiliateRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/links", require("./routes/linkRoutes"));
app.use("/api/tracking", require("./routes/trackingRoutes"));
app.use("/api/commissions", require("./routes/commissionRoutes"));
app.use("/api/payouts", require("./routes/payoutRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/creatives", require("./routes/creativeRoutes"));
app.use("/api/coupons", require("./routes/couponRoutes"));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
