// server.js
const express = require("express");
const http = require("http");
const cors = require("cors");
const serverState = require("./serverState"); 

// -------------------------
//  EXPRESS APP SETUP
// -------------------------
const app = express();
app.use(cors());
app.use(express.json());


// -------------------------
//  ROUTE IMPORTS
// -------------------------
const web3Routes = require("./routes/web3Routes");
const gameRoutes = require("./routes/gameRoutes");
const tableRoutes = require("./routes/tableRoutes");
const tableAdminRoutes = require("./routes/tableAdminRoutes");
const userRoutes = require("./routes/userRoutes");

// -------------------------
//  MOUNT ROUTES
// -------------------------
app.use("/api/auth", web3Routes);
app.use("/api", gameRoutes);
app.use("/api/admin", tableAdminRoutes);
app.use("/api", userRoutes);
app.use("/api", tableRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("MultiBank Poker backend is running...");
});


app.get("/api/remove-player", (req, res) => {
  const { table, seat } = req.query;
  const tableIndex = parseInt(table);
  const seatIndex = parseInt(seat);

  const targetTable = serverState.tables?.[tableIndex];
  if (!targetTable) {
    return res.status(404).json({ error: `Table ${tableIndex} not found.` });
  }

  if (!targetTable.players?.[seatIndex]) {
    return res.status(400).json({ message: `Seat ${seatIndex} already empty.` });
  }

  console.log(`🧹 Removing player from table ${tableIndex} seat ${seatIndex}:`, targetTable.players[seatIndex]);
  targetTable.players[seatIndex] = null;

  return res.json({
    success: true,
    message: `✅ Removed player from table ${tableIndex}, seat ${seatIndex}`,
    table: targetTable,
  });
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

require("./socket/gameSocket")(io);

// ✅ make io available to routes AFTER it's defined
app.set("io", io);

// -------------------------
//  SOCKET HANDLERS
// -------------------------
io.on("connection", (socket) => { 
  console.log("New socket connected:", socket.id);
  socket.on("disconnect", () => console.log(" Socket disconnected:", socket.id));
});

// -------------------------
//  START SERVER
// -------------------------
const PORT = process.env.PORT || 7777;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));


