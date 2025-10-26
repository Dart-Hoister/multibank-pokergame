// loadTester.js
/**
 * MultiBank Poker Socket Load Tester (v3)
 * Works across Node v22+ and all socket.io-client versions.
 * Includes latency + summary report.
 */

let ioClient = require("socket.io-client");

// ✅ handle both default and named exports
const io = ioClient.io || ioClient;

// ---------------------------
//  CONFIG
// ---------------------------
const SERVER_URL = "http://localhost:7777";
const TOTAL_CLIENTS = 100;
const JOIN_TABLE_ID = 0;
const STAGGER_MS = 50; // delay between each spawn

// ---------------------------
//  METRICS
// ---------------------------
let connected = 0;
let completed = 0;
const latencies = [];
const errors = [];

console.log(`Starting load test with ${TOTAL_CLIENTS} simulated clients...\n`);

function connectClient(i) {
  const wallet = `0xLOAD${i.toString().padStart(4, "0")}`;
  const start = Date.now();

  const socket = io(SERVER_URL, {
    transports: ["websocket"],
    reconnection: false,
  });

  socket.on("connect", () => {
    const latency = Date.now() - start;
    latencies.push(latency);
    connected++;

    socket.emit("CS_JOIN_TABLE", {
      tableId: JOIN_TABLE_ID,
      wallet: { address: wallet, name: `Bot_${i}`, balance: 10000 },
    });

    if (connected % 10 === 0) {
      console.log(`Connected ${connected}/${TOTAL_CLIENTS} | Latency: ${latency} ms`);
    }
  });

  socket.on("disconnect", () => {
    completed++;
  });

  socket.on("connect_error", (err) => {
    errors.push(err.message);
  });

  socket.on("SC_TABLE_UPDATED", () => {});
}

// ---------------------------
//  Launch Clients
// ---------------------------
for (let i = 0; i < TOTAL_CLIENTS; i++) {
  setTimeout(() => connectClient(i), i * STAGGER_MS);
}

// ---------------------------
//  Periodic Progress Log
// ---------------------------
const startTime = Date.now();

const progressInterval = setInterval(() => {
  const uptime = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(
    ` ${uptime}s | Active: ${connected - completed} | Total Connected: ${connected} | Errors: ${errors.length}`
  );

  if (connected >= TOTAL_CLIENTS && completed >= TOTAL_CLIENTS * 0.95) {
    clearInterval(progressInterval);
    printSummary();
  }
}, 3000);

// ---------------------------
//  Summary Report
// ---------------------------
function printSummary() {
  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  const avg = latencies.length
    ? (latencies.reduce((a, b) => a + b, 0) / latencies.length).toFixed(2)
    : 0;
  const min = latencies.length ? Math.min(...latencies) : 0;
  const max = latencies.length ? Math.max(...latencies) : 0;
  const successRate = ((connected - errors.length) / TOTAL_CLIENTS * 100).toFixed(1);

  console.log("\n ===== LOAD TEST SUMMARY =====");
  console.log(` Duration: ${duration}s`);
  console.log(` Total Clients: ${TOTAL_CLIENTS}`);
  console.log(` Connected: ${connected}`);
  console.log(`  Errors: ${errors.length}`);
  console.log(` Success Rate: ${successRate}%`);
  console.log(` Latency (ms): min=${min}, avg=${avg}, max=${max}`);
  console.log("===============================\n");
}
