const express = require("express");
const http = require("http");
const cors = require("cors");

// -------------------------
//  BASIC EXPRESS SETUP
// -------------------------
const app = express();
app.use(cors());
app.use(express.json());

// You can serve a simple root endpoint
app.get("/", (req, res) => {
  res.send("🎮 MultiBank Poker mock server is running...");
});

// -------------------------
//  HTTP + SOCKET.IO SETUP
// -------------------------
const server = http.createServer(app);
const io = require("socket.io")(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// -------------------------
//  FAKE LOBBY / TABLE DATA
// -------------------------
let tables = [
  {
    id: 0,
    name: "Table 1",
    limit: 100000,
    maxPlayers: 6,
    players: [],
    smallBlind: 50,
    bigBlind: 100,
    state: "waiting",
  },
  {
    id: 1,
    name: "Table 2",
    limit: 200000,
    maxPlayers: 6,
    players: [],
    smallBlind: 100,
    bigBlind: 200,
    state: "waiting",
  },
  {
    id: 2,
    name: "High Roller",
    limit: 500000,
    maxPlayers: 6,
    players: [],
    smallBlind: 250,
    bigBlind: 500,
    state: "waiting",
  },
];

// -------------------------
//  HELPERS
// -------------------------
const randomName = () => {
  const first = ["Ace", "King", "Queen", "Jack", "Lucky", "Bluff", "Chip"];
  const second = ["Master", "Shark", "Wizard", "Dealer", "Crusher", "Player"];
  return (
    first[Math.floor(Math.random() * first.length)] +
    " " +
    second[Math.floor(Math.random() * second.length)]
  );
};

const sendLobbyInfo = (socket) => {
  const lobbyInfo = {
    amount: 100000,
    socketId: socket.id,
    tables: tables.map((t) => ({
      id: t.id,
      name: t.name,
      limit: t.limit,
      players: t.players.map((p) => p.name),
    })),
  };
  socket.emit("SC_RECEIVE_LOBBY_INFO", lobbyInfo);
  console.log("📤 Sent SC_RECEIVE_LOBBY_INFO:", lobbyInfo);
};

// -------------------------
//  SOCKET HANDLERS
// -------------------------
io.on("connection", (socket) => {
  console.log("🟢 New socket connected:", socket.id);

  // Send lobby info immediately
  sendLobbyInfo(socket);

  socket.on("CS_FETCH_LOBBY_INFO", (data) => {
    console.log("📥 CS_FETCH_LOBBY_INFO from:", socket.id, data);
    sendLobbyInfo(socket);
  });

  socket.on("CS_JOIN_TABLE", (data) => {
    console.log("🎯 SERVER received CS_JOIN_TABLE from", socket.id, "with data:", data);
    const { tableId, wallet } = data;
    const table = tables.find((t) => t.id === tableId);

    if (!table) {
      console.warn("⚠️ Table not found:", data);
      socket.emit("SC_ERROR", { message: "Table not found" });
      return;
    }

    // Add player if not already seated
    const already = table.players.find((p) => p.address === wallet.address);
    if (!already) {
      const player = {
        ...wallet,
        name: wallet.name || randomName(),
        seat: table.players.length + 1,
        avatar: `https://api.dicebear.com/9.x/pixel-art/svg?seed=${wallet.address.slice(
          2,
          6
        )}`,
      };
      table.players.push(player);
    }

    // Update table state
    if (table.players.length >= 2) {
      table.state = "playing";
    }

    // Confirm join
    socket.emit("SC_TABLE_JOINED", { table });
    console.log("✅ Emitted SC_TABLE_JOINED:", table);

    // Broadcast update to everyone
    io.emit("SC_TABLE_UPDATED", { table });
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected:", socket.id);
    tables.forEach((table) => {
      table.players = table.players.filter((p) => p.socketId !== socket.id);
      if (table.players.length === 0) table.state = "waiting";
    });
    io.emit("SC_TABLE_UPDATED", { tables });
  });
});

// -------------------------
//  START SERVER
// -------------------------
const PORT = process.env.PORT || 7777;
server.listen(PORT, () => {
  console.log(`🚀 Server is running in ${process.env.NODE_ENV || "development"} mode`);
  console.log(`🧠 Listening on port ${PORT}...`);
});
