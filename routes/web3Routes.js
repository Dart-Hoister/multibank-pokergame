// server/routes/web3Routes.js
const express = require("express");
const { utils } = require("ethers"); // <-- for ethers v5
// If you’re on v6, change to: const { verifyMessage } = require("ethers");

const router = express.Router();

router.post("/verify-wallet", (req, res) => {
  try {
    const { address, message, signature } = req.body;
    if (!address || !message || !signature) {
      return res.status(400).json({ success: false, error: "Missing parameters" });
    }

    // ✅ Ethers v5 version
    const recovered = utils.verifyMessage(message, signature);

    console.log("🔍 Recovered address:", recovered);
    console.log("🔍 Claimed address:", address);

    if (recovered.toLowerCase() === address.toLowerCase()) {
      return res.json({ success: true, verified: true, address: recovered });
    } else {
      return res.status(401).json({ success: false, error: "Signature mismatch" });
    }
  } catch (err) {
    console.error("❌ Verification error:", err.message);
    return res.status(500).json({ success: false, error: "Internal server error" });
  }
});

module.exports = router;
