// socket/gameSocket.js
const serverState = require("../serverState");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("🎮 New socket connected:", socket.id);

    /**
     * 🏁 1. Send lobby info to the newly connected client
     */
    socket.on("CS_FETCH_LOBBY_INFO", () => {
      console.log("Received CS_FETCH_LOBBY_INFO from", socket.id);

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

    /**
     * 🪑 2. Handle player joining a table
     */
    socket.on("CS_JOIN_TABLE", ({ tableId, wallet }) => {
      const table = serverState.tables.find((t) => t.id === tableId);

      if (!table) {
        console.warn(` Table not found: ${tableId}`);
        return socket.emit("ERROR", "Table not found");
      }

      // ✅ Add player using table.addPlayer() (always returns seatId)
      const seatId = table.addPlayer(wallet.address, wallet.name, wallet.balance);

      // ✅ Build full player payload
      const player = {
        address: wallet.address,
        name: wallet.name,
        balance: wallet.balance,
        seatId,
        socketId: socket.id,
      };

      console.log(` ${player.name} joined ${table.name} (seat ${seatId})`);

      // ✅ Notify the joining socket
      socket.emit("SC_TABLE_JOINED", { table, seatId });

      // ✅ Notify all other sockets that the table updated
      io.emit("SC_TABLE_UPDATED", { table });
    });

    /**
     * ♠️ 3. Player actions (fold, call, raise, check)
     */
    socket.on("CS_PLAYER_ACTION", ({ tableId, action, amount, wallet }) => {
      const table = serverState.tables.find((t) => t.id === tableId);
      if (!table) return socket.emit("ERROR", "Table not found");

      try {
        const method = `handle${action.charAt(0).toUpperCase() + action.slice(1)}`;
        if (typeof table[method] === "function") {
          table[method](wallet.address, amount);
        }
      } catch (err) {
        console.error("⚠️ Action error:", err);
      }

      // ✅ Broadcast updated table state
      io.emit("SC_ACTION_RESULT", { table, player: wallet, action, amount });
    });

    /**
     * ❌ 4. Handle disconnects
     */
    socket.on("disconnect", () => {
      console.log(" Socket disconnected:", socket.id);
      // (optional) you could remove player here later
    });
  });
};
