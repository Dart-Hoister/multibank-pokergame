// controllers/gameController.js
const serverState = require('../serverState');

exports.joinTable = (req, res) => {
  try {
    const io = req.app.get('io');
    const { tableId, wallet } = req.body;

    if (typeof tableId !== 'number' || !wallet?.address) {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const table = serverState.tables.find(t => t.id === tableId);
    if (!table) {
      return res.status(404).json({ error: `Table ${tableId} not found` });
    }

    // Prevent duplicates
    const existing = table.players.find(p => p && p.address === wallet.address);
    if (!existing) {
      table.addPlayer(wallet);
      console.log(`✅ Player ${wallet.name} joined Table ${tableId}`);
    } else {
      console.log(`⚠️ Player ${wallet.name} already at Table ${tableId}`);
    }

    // Ensure full seats snapshot before emitting
    const safeTable = table.toSafeObject();
    if (io) io.emit('SC_TABLE_UPDATED', { table: safeTable });

    res.json({
      success: true,
      table: safeTable,
      player: wallet,
    });
  } catch (err) {
    console.error('❌ joinTable error:', err);
    res.status(500).json({ error: err.message });
  }
};
