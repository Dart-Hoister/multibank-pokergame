// routes/gameRoutes.js
const express = require("express");
const router = express.Router();
const serverState = require("../serverState");

// 🎮 Start or resume a poker hand
router.post("/game/start", (req, res) => {
  const io = req.app.get("io");
  const { tableId } = req.body;
  const table = serverState.tables.find((t) => t.id === tableId);

  if (!table) {
    console.warn(`⚠️ Table ${tableId} not found`);
    return res.status(404).json({ error: "Table not found" });
  }

  try {
    // Some Table.js files use startHand(), others startGame() or initHand()
    if (typeof table.startHand === "function") {
      table.startHand();
    } else if (typeof table.startGame === "function") {
      table.startGame();
    } else if (typeof table.initHand === "function") {
      table.initHand();
    } else {
      console.error("❌ Table has no startHand/startGame/initHand function");
      return res.status(500).json({
        error: "This Table.js version does not define startHand()",
      });
    }

    io.emit("SC_GAME_STARTED", { tableId, table });

    res.json({
      success: true,
      message: "New hand started",
      table,
    });
  } catch (err) {
    console.error("🚨 Error starting hand:", err);
    res.status(500).json({ error: err.message });
  }
});

// 🎯 Player actions
router.post("/game/action", (req, res) => {
  const io = req.app.get("io");
  const { tableId, socketId, action, amount } = req.body;
  const table = serverState.tables.find((t) => t.id === tableId);

  if (!table) return res.status(404).json({ error: "Table not found" });

  try {
    let result;
    const methodName = `handle${action.charAt(0).toUpperCase() + action.slice(1)}`;

    if (typeof table[methodName] === "function") {
      result = table[methodName](socketId, amount);
    } else {
      return res.status(400).json({ error: `Unknown action: ${action}` });
    }

    table.changeTurn?.(table.turn);
    io.emit("SC_PLAYER_ACTION", { tableId, result, table });

    res.json({
      success: true,
      message: result?.message || `${action} executed`,
      table,
    });
  } catch (err) {
    console.error("🚨 Action error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
