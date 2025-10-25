import React, { useContext, useEffect, useReducer, useRef } from "react";
import {
  SC_TABLE_UPDATED,
  SC_TABLE_JOINED,
  SC_RECEIVE_LOBBY_INFO,
  CS_JOIN_TABLE,
} from "../../pokergame/actions";
import socketContext from "../websocket/socketContext";
import GameContext from "./gameContext";
import gameReducer from "./gameReducer";

const fakeWallet = {
  id: "guest-wallet",
  address: "0xFAKE1234567890",
  balance: 10000,
  name: "Guest Player",
};

const GameState = ({ children }) => {
  const { socket } = useContext(socketContext);
  const [state, dispatch] = useReducer(gameReducer, {
    currentTable: null,
    tableReady: false,
  });
  const tableRef = useRef(null);

  useEffect(() => {
    if (!socket) return;
    console.log("🎮 GameState socket detected");

    const handleConnect = () => {
      console.log("✅ Connected to socket:", socket.id);
      initListeners();
      socket.emit(CS_JOIN_TABLE, { tableId: 0, wallet: fakeWallet });
    };

    if (socket.connected) handleConnect();
    else socket.once("connect", handleConnect);

    return () => {
      socket.off("connect", handleConnect);
      socket.off(SC_RECEIVE_LOBBY_INFO);
      socket.off(SC_TABLE_UPDATED);
      socket.off(SC_TABLE_JOINED);
    };
  }, [socket]);

  const initListeners = () => {
    socket.on(SC_RECEIVE_LOBBY_INFO, (tables, players) => {
      console.log("🏠 Lobby info:", tables, players);
    });

    socket.on(SC_TABLE_UPDATED, ({ table }) => {
      console.log("🔥 SC_TABLE_UPDATED", table);
      if (table) {
        if (!table.players || table.players.length === 0) {
          table.players = [
            { id: fakeWallet.id, name: fakeWallet.name, chips: 5000, seat: 1 },
          ];
        }
        tableRef.current = table;
        dispatch({ type: "SET_TABLE", payload: table });
        dispatch({ type: "SET_TABLE_READY", payload: true });
      }
    });

    socket.on(SC_TABLE_JOINED, (data) => {
      console.log("🎯 SC_TABLE_JOINED", data);
      const table = data.tables?.[0] || null;
      if (table) {
        tableRef.current = table;
        dispatch({ type: "SET_TABLE", payload: table });
        dispatch({ type: "SET_TABLE_READY", payload: true });
      }
    });
  };

  return (
    <GameContext.Provider
      value={{
        currentTable: state.currentTable,
        tableReady: state.tableReady,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export default GameState;
