// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const serverState = require("../serverState");

router.get("/users", (req, res) => {
  try {
    const users = serverState.tables.flatMap((t) =>
      t.players
        .filter((p) => p && typeof p === "object")
        .map((p) => ({
          name: p.name,
          address: p.address,
          balance: p.balance,
          seatId: p.seatId,
          tableId: t.id,
        }))
    );
    res.json(users);
  } catch (err) {
    console.error("Error in /users:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
