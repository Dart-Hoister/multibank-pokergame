import React, { useReducer, useEffect, useContext } from "react";
import socketContext from "../websocket/socketContext";
import gameContext from "./gameContext";
import gameReducer from "./gameReducer";

const GameState = ({ children }) => {
  const { socket } = useContext(socketContext);

  const initialState = {
    table: null,
    seatId: null,
    tableReady: false,
    loading: true,
  };

  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    if (!socket) return;

    console.log("🧩 GameState attaching listeners for socket:", socket.id);

    const attachListeners = () => {
      // --- Lobby info ---
      socket.on("SC_RECEIVE_LOBBY_INFO", (data) => {
        console.log("📦 SC_RECEIVE_LOBBY_INFO", data);
        dispatch({ type: "LOBBY_LOADED", payload: data });
      });

      // --- Table joined ---
      socket.on("SC_TABLE_JOINED", (payload) => {
        const table = payload?.table || payload;
        const seatId = payload?.seatId ?? null;

        console.log("🎯 SC_TABLE_JOINED received:", table, "Seat:", seatId);

        dispatch({
          type: "TABLE_JOINED",
          payload: { table, seatId },
        });
      });

      // --- Table updated ---
      socket.on("SC_TABLE_UPDATED", (payload) => {
        const table = payload?.table || payload;
        console.log("♻️ SC_TABLE_UPDATED received:", table);

        dispatch({
          type: "TABLE_UPDATED",
          payload: table,
        });
      });
    };

    attachListeners();
    socket.on("connect", attachListeners);

    return () => {
      socket.off("connect", attachListeners);
      socket.off("SC_RECEIVE_LOBBY_INFO");
      socket.off("SC_TABLE_JOINED");
      socket.off("SC_TABLE_UPDATED");
    };
  }, [socket]);

  useEffect(() => {
    console.log("🧠 GameState updated:", state);
  }, [state]);

  return (
    <gameContext.Provider
      value={{
        table: state.table,
        seatId: state.seatId,
        tableReady: state.tableReady,
        loading: state.loading,
      }}
    >
      {children}
    </gameContext.Provider>
  );
};

export default GameState;
