import React, { useReducer, useEffect, useContext } from "react";
import socketContext from "../websocket/socketContext";
import gameContext from "./gameContext";
import gameReducer from "./gameReducer";

const GameState = ({ children }) => {
  const { socket } = useContext(socketContext);

  const initialState = {
    table: null,
    tableReady: false,
    loading: true,
  };

  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    if (!socket) return;

    // Function to (re)attach all listeners cleanly
    const attachListeners = () => {
      console.log("🎮 GameState attaching listeners for socket:", socket.id);

      // --- Lobby info ---
      socket.on("SC_RECEIVE_LOBBY_INFO", (data) => {
        console.log("📥 SC_RECEIVE_LOBBY_INFO", data);
      });

      // --- Table joined ---
      socket.on("SC_TABLE_JOINED", (payload) => {
        const table = payload?.table || payload; // ✅ unwrap if nested
        console.log("✅ SC_TABLE_JOINED received:", table);

        dispatch({
          type: "TABLE_JOINED",
          payload: table,
        });
      });

      // --- Table updated ---
      socket.on("SC_TABLE_UPDATED", (payload) => {
        const table = payload?.table || payload; // ✅ unwrap if nested
        console.log("♻️ SC_TABLE_UPDATED received:", table);

        dispatch({
          type: "TABLE_UPDATED",
          payload: table,
        });
      });
    };

    // Attach now
    attachListeners();

    // Reattach when reconnecting
    socket.on("connect", attachListeners);

    // Cleanup old listeners on unmount or reconnect
    return () => {
      socket.off("connect", attachListeners);
      socket.off("SC_RECEIVE_LOBBY_INFO");
      socket.off("SC_TABLE_JOINED");
      socket.off("SC_TABLE_UPDATED");
    };
  }, [socket]);

  // Debug state changes
  useEffect(() => {
    console.log("🧩 GameState updated:", state);
  }, [state]);

  return (
    <gameContext.Provider
      value={{
        table: state.table,
        tableReady: state.tableReady,
        loading: state.loading,
      }}
    >
      {children}
    </gameContext.Provider>
  );
};

export default GameState;
