const express = require('express');
const config = require('./config');
const configureMiddleware = require('./middleware');
const configureRoutes = require('./routes');
const socketio = require('socket.io');
const gameSocket = require('./socket');
const gameRoutes = require('./routes/gameRoutes');

const app = express();

const server = app.listen(config.PORT, () => {
  console.log(
    `Server is running in ${config.NODE_ENV} mode and is listening on port ${config.PORT}..`
  );
});

// 🔌 socket.io setup
const io = socketio(server);
io.on('connection', (socket) => gameSocket.init(socket, io));

// Middleware and routes
configureMiddleware(app);
configureRoutes(app);
app.use('/api', gameRoutes);

// Global error handling
process.on('unhandledRejection', (err) => {
  console.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});
