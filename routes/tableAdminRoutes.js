// routes/tableAdminRoutes.js
const express = require("express");
const router = express.Router();
const { tables } = require("../serverState");


router.post("/tables/reset", (req, res) => {
  const io = req.app.get("io");

  tables.forEach((t) => {
    t.players = [];
    t.state = "waiting";
  });

  io.emit("SC_TABLE_UPDATED", { tables });

  console.log("♻️  All tables reset to default state.");

  res.json({
    success: true,
    message: "All tables reset successfully",
    tables,
  });
});

module.exports = router;
