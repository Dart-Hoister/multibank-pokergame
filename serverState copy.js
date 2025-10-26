// serverState.js
const Table = require("./pokergame/Table"); // <-- Import the real Table class (with startHand, addPlayer, etc.)

// 🧩 Global server state container
const serverState = {
  // --- Active tables ---
  tables: [
    new Table(0, "Table 1", 6),
    new Table(1, "Table 2", 6),
    new Table(2, "High Roller", 6),
  ],

  // --- Utility: list all active players across tables ---
  getAllPlayers() {
    return this.tables.flatMap((t) =>
      t.players
        .filter((p) => p && p.address)
        .map((p) => ({
          tableId: t.id,
          tableName: t.name,
          wallet: p.address,
          name: p.name,
          balance: p.balance,
          folded: p.folded || false,
          bet: p.bet || 0,
        }))
    );
  },

  // --- Find or create a new table when one is full ---
  getOrCreateTable() {
    let available = this.tables.find(
      (t) => t.players.filter(Boolean).length < t.maxPlayers
    );
    if (!available) {
      const newId = this.tables.length;
      const newTable = new Table(newId, `Table ${newId + 1}`, 6);
      this.tables.push(newTable);
      console.log(`🆕 Created new table: ${newTable.name}`);
      available = newTable;
    }
    return available;
  },
};

module.exports = serverState;
