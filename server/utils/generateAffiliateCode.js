const generateAffiliateCode = (name = "AFF") => {
  const safe = name.replace(/[^a-zA-Z0-9]/g, "").toUpperCase().slice(0, 4) || "AFF";
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${safe}${random}`;
};

module.exports = generateAffiliateCode;
