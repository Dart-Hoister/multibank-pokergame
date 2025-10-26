
// server/Table.js
class Table {
  constructor(id, name, maxPlayers = 6) {
    this.id = id;
    this.name = name;
    this.maxPlayers = maxPlayers;
    this.players = new Array(maxPlayers).fill(null);
    this.pot = 0;
  }

  addPlayer(address, name, balance = 10000) {
    const seatId = this.players.findIndex((p) => p === null);
    if (seatId === -1) {
      console.warn(`⚠️ Table ${this.name} is full`);
      return null;
    }

    this.players[seatId] = {
      address,
      name: name || `Guest-${seatId + 1}`,
      balance,
      seatId,
    };

    console.log(`🎯 Player ${name || address} assigned to seat ${seatId}`);
    return seatId; // ✅ return index
  }
}

module.exports = Table;
