// serverState.js
const Table = require("./Table");

const serverState = {
  tables: [
    new Table(0, "Table 1"),
    new Table(1, "Table 2"),
    new Table(2, "High Roller"),
  ],

  getAllPlayers() {
    return this.tables.flatMap((t) => t.players.filter(Boolean));
  },
};

module.exports = serverState;
