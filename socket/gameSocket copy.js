// socket/gameSocket.js
const serverState = require("../serverState");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log(" New socket connected:", socket.id);

    // === Initial lobby info ===
    socket.on("CS_FETCH_LOBBY_INFO", () => {
      console.log(" Received CS_FETCH_LOBBY_INFO");
      const tables = serverState.tables || [];
      const players = serverState.getAllPlayers?.() || [];
      const amount = 10000;

      socket.emit("SC_RECEIVE_LOBBY_INFO", {
        tables,
        players,
        socketId: socket.id,
        amount,
      });
    });

    // === Join table ===
    socket.on("CS_JOIN_TABLE", ({ tableId, wallet }) => {
      console.log(` ${wallet?.name || "Guest"} joined table ${tableId}`);

      const table = serverState.tables.find((t) => t.id === tableId);
      if (!table) {
        console.warn(" Table not found:", tableId);
        return socket.emit("ERROR", "Table not found");
      }

      // ✅ Try to add player and determine seat
      let seatId = null;

      if (typeof table.addPlayer === "function") {
        seatId = table.addPlayer(wallet.address, wallet.name, wallet.balance);
      } else if (Array.isArray(table.players)) {
        // fallback seat assignment
        seatId = table.players.findIndex((p) => !p);
        if (seatId === -1) seatId = table.players.length;
        table.players[seatId] = {
          address: wallet.address,
          name: wallet.name,
          balance: wallet.balance || 10000,
        };
      }

      console.log(`🪑 Assigned ${wallet?.name || "Guest"} to seat ${seatId}`);

      // ✅ Emit back to the joining client with seat info
      socket.emit("SC_TABLE_JOINED", { table, seatId });

      // ✅ Notify all clients about updated table state
      io.emit("SC_TABLE_UPDATED", { table });
    });

    // === Player actions ===
    socket.on("CS_PLAYER_ACTION", ({ tableId, action, amount, wallet }) => {
      const table = serverState.tables.find((t) => t.id === tableId);
      if (!table) return socket.emit("ERROR", "Table not found");

      try {
        if (typeof table[`handle${action.charAt(0).toUpperCase() + action.slice(1)}`] === "function") {
          table[`handle${action.charAt(0).toUpperCase() + action.slice(1)}`](wallet.address, amount);
        }
      } catch (err) {
        console.error("⚠️ Action error:", err);
      }

      io.emit("SC_ACTION_RESULT", { table, player: wallet, action, amount });
    });

    // === Disconnect ===
    socket.on("disconnect", () => {
      console.log(" Socket disconnected:", socket.id);
    });
  });
};
