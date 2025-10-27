const express = require('express');
const router = express.Router();
const { tables } = require('../socket');

// lightweight route (used for debugging or external API joins)
router.get('/tables', (req, res) => {
  res.json(Object.values(tables).map((t) => ({
    id: t.id,
    name: t.name,
    players: t.players.length,
    maxPlayers: t.maxPlayers
  })));
});

module.exports = router;
