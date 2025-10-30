import React, { useState, useEffect, useContext } from 'react';
import SocketContext from './socketContext';
//import io from 'socket.io-client';
import { io } from "socket.io-client";


import { useNavigate } from 'react-router-dom';
import {
  CS_DISCONNECT,
  SC_PLAYERS_UPDATED,
  SC_RECEIVE_LOBBY_INFO,
  SC_TABLES_UPDATED,
} from '../../pokergame/actions';
import globalContext from '../global/globalContext';
import config from '../../clientConfig';

// ⚙️ If config.socketURI is undefined, fallback to localhost:7777
const SOCKET_URI = config.socketURI || 'http://localhost:7777';

const WebSocketProvider = ({ children }) => {
  const { setTables, setPlayers, setChipsAmount } = useContext(globalContext);
  const navigate = useNavigate();

  const [socket, setSocket] = useState(null);
  const [socketId, setSocketId] = useState(null);

  useEffect(() => {
    console.log('Initializing socket context');

    // ✅ Create and connect the socket
    const newSocket = io("http://localhost:7777", {
      transports: ['websocket'],
      upgrade: false,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    setSocket(newSocket);
    window.socket = newSocket;

    newSocket.on('connect', () => {
      console.log('Connected to server:', newSocket.id);
      setSocketId(newSocket.id);

      // 🔥 Emit lobby info right after connection
      console.log('Emitting CS_FETCH_LOBBY_INFO...');
      newSocket.emit('CS_FETCH_LOBBY_INFO', {
        walletAddress: window?.walletAddress || 'guest-wallet',
        socketId: newSocket.id,
        gameId: 1,
        username: 'Guest',
      });
    });

    newSocket.on('connect_error', (err) => {
      console.error('Socket connect_error:', err.message);
    });

    newSocket.on('disconnect', (reason) => {
      console.warn('Socket disconnected:', reason);
    });

    registerCallbacks(newSocket);

    // ✅ Cleanup on unmount
    return () => {
      console.log('Cleaning up socket...');
      newSocket.emit(CS_DISCONNECT);
      newSocket.close();
      setSocket(null);
      setSocketId(null);
      setPlayers(null);
      setTables(null);
    };
    // eslint-disable-next-line
  }, []);

  // ✅ Register socket event listeners
  function registerCallbacks(socket) {
    socket.on(SC_RECEIVE_LOBBY_INFO, ({ tables, players, socketId, amount }) => {
      console.log(SC_RECEIVE_LOBBY_INFO, tables, players, socketId);
      setSocketId(socketId);
      setChipsAmount(amount);
      setTables(tables);
      setPlayers(players);
    });

    socket.on(SC_PLAYERS_UPDATED, (players) => {
      console.log(SC_PLAYERS_UPDATED, players);
      setPlayers(players);
    });

    socket.on(SC_TABLES_UPDATED, (tables) => {
      console.log(SC_TABLES_UPDATED, tables);
      setTables(tables);
    });
    
  }

  // ✅ Provide socket and helpers to all children
  return (
    <SocketContext.Provider value={{ socket, socketId }}>
      {children}
    </SocketContext.Provider>
  );
};

export default WebSocketProvider;
