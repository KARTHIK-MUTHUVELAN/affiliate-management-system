const generateCouponCode = (prefix = "AFF") => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let random = "";
  for (let i = 0; i < 6; i += 1) {
    random += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix.toUpperCase()}-${random}`;
};

module.exports = generateCouponCode;
