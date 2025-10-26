// routes/tableRoutes.js
const express = require("express");
const router = express.Router();
const serverState = require("../serverState");

router.post("/tables/join", (req, res) => {
  const { tableId, wallet } = req.body;
  const table = serverState.tables.find((t) => t.id === tableId);
  if (!table) return res.status(404).json({ error: "Table not found" });

  // ✅ Ensure we always insert a structured player object
  const player = {
    address: wallet?.address || `guest-${Date.now()}`,
    name: wallet?.name || "Guest Player",
    balance: wallet?.balance || 10000,
    seatId: table.players.length,
  };

  table.players.push(player);

  console.log(`✅ Player ${player.name} joined table ${table.name}`);

  res.json({ table, seatId: player.seatId });
});

module.exports = router;
