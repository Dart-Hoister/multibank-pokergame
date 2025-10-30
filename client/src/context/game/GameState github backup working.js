import React, { useContext, useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CS_CALL,
  CS_CHECK,
  CS_FOLD,
  CS_JOIN_TABLE,
  CS_LEAVE_TABLE,
  CS_RAISE,
  CS_REBUY,
  CS_SIT_DOWN,
  CS_STAND_UP,
  SC_TABLE_JOINED,
  SC_TABLE_LEFT,
  SC_TABLE_UPDATED,
} from '../../pokergame/actions';
import socketContext from '../websocket/socketContext';
import GameContext from './gameContext';
import globalContext from '../global/globalContext';

const GameState = ({ children }) => {
  const { socket } = useContext(socketContext);
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [currentTable, setCurrentTable] = useState(null);
  const [seatId, setSeatId] = useState(null);
  const [turn, setTurn] = useState(false);
  const [turnTimeOutHandle, setHandle] = useState(null);

  const currentTableRef = useRef(currentTable);

  /** G: keep table reference synced for async emits */
  useEffect(() => {
    currentTableRef.current = currentTable;

    if (
      seatId &&
      currentTable &&
      currentTable.seats &&
      currentTable.seats[seatId] &&
      turn !== currentTable.seats[seatId].turn
    ) {
      setTurn(currentTable.seats[seatId].turn);
    }
    // eslint-disable-next-line
  }, [currentTable]);

  /** G: handle automatic fold if player times out */
  useEffect(() => {
    if (turn && !turnTimeOutHandle) {
      const handle = setTimeout(fold, 15000);
      setHandle(handle);
    } else {
      if (turnTimeOutHandle) {
        clearTimeout(turnTimeOutHandle);
        setHandle(null);
      }
    }
    // eslint-disable-next-line
  }, [turn]);

  /** G: setup core socket listeners */
  useEffect(() => {
    if (!socket) return;

    window.addEventListener('unload', leaveTable);
    window.addEventListener('beforeunload', leaveTable);

    // === Table updates ===
    socket.on(SC_TABLE_UPDATED, (data) => {
  console.log(SC_TABLE_UPDATED, data);
  if (data?.table) {
    setCurrentTable(data.table);
  } else {
    console.warn("⚠️ No table object in SC_TABLE_UPDATED");
  }
});
    /*
    socket.on(SC_TABLE_UPDATED, ({ table, message, from }) => {
      console.log(SC_TABLE_UPDATED, { table, message, from });
      setCurrentTable(table);
      if (message) addMessage(message);
    });*/

    // === Joined table ===/*
    /*socket.on(SC_TABLE_JOINED, ({ tables, tableId }) => {
      console.log(SC_TABLE_JOINED, { tables, tableId });

      // ✅ G: handle backend emit structure { tables, tableId }
      if (!tables || !Array.isArray(tables) || tables.length === 0) {
        console.warn('⚠️ No tables received in SC_TABLE_JOINED');
        return;
      }

      // G: pick correct joined table
      const joinedTable = tables.find((t) => t.id === tableId) || tables[0];
      setCurrentTable(joinedTable);

      // G: assign seatId heuristically
      if (joinedTable && joinedTable.currentNumberPlayers > 0) {
        setSeatId(joinedTable.currentNumberPlayers);
      }
    });*/
    socket.on(SC_TABLE_JOINED, (data) => {
  console.log(SC_TABLE_JOINED, data);

  const joinedTable = data.table || (data.tables && data.tables[0]);
  if (!joinedTable) {
    console.warn("⚠️ No table in SC_TABLE_JOINED payload");
    return;
  }

  setCurrentTable(joinedTable);
  setSeatId(joinedTable.players?.length || 0);
});

    // === Left table ===
    socket.on(SC_TABLE_LEFT, ({ tables, tableId }) => {
      console.log(SC_TABLE_LEFT, { tables, tableId });
      setCurrentTable(null);
      setMessages([]);
    });

    // G: cleanup listeners on unmount
    return () => {
      window.removeEventListener('unload', leaveTable);
      window.removeEventListener('beforeunload', leaveTable);
      socket.off(SC_TABLE_UPDATED);
      socket.off(SC_TABLE_JOINED);
      socket.off(SC_TABLE_LEFT);
    };
    // eslint-disable-next-line
  }, [socket]);

  /** G: auto-join Table 1 when socket connects */
  useEffect(() => {
    if (socket) {
      console.log('Auto-joining Table 1');
      joinTable(1); // G: restored to 1 for original multi-table setup
    }
    // eslint-disable-next-line
  }, [socket]);


    // === Auto-start the game when 2 or more players are seated ===
  useEffect(() => {
    if (currentTable?.players?.length >= 2) {
      console.log("🚀 Auto-starting game for table", currentTable.id);
      startGame(currentTable.id);
    }
  }, [currentTable]);
  /** === Core Actions === */

  const joinTable = (tableId = 1) => {
    console.log(CS_JOIN_TABLE, tableId);

    // G: Temporary guest wallet until wallet connect integration
    const wallet = {
      id: 'guest-wallet',
      address: 'guest-wallet',
      balance: 10000,
      name: 'Guest Player',
    };

    // ✅ G: matches backend expectation { tableId, wallet }
    socket.emit(CS_JOIN_TABLE, { tableId, wallet });
  };

  const leaveTable = () => {
    standUp();
    if (currentTableRef.current && currentTableRef.current.id !== undefined) {
      socket.emit(CS_LEAVE_TABLE, currentTableRef.current.id);
    }
    navigate('/');
  };

  const sitDown = (tableId, seatId, amount) => {
    socket.emit(CS_SIT_DOWN, { tableId, seatId, amount });
    console.log(CS_SIT_DOWN, { tableId, seatId, amount });
    setSeatId(seatId);
  };

  const rebuy = (tableId, seatId, amount) => {
    socket.emit(CS_REBUY, { tableId, seatId, amount });
    console.log(CS_REBUY, { tableId, seatId, amount });
  };

  const standUp = () => {
    if (currentTableRef.current) {
      socket.emit(CS_STAND_UP, currentTableRef.current.id);
      setSeatId(null);
    }
  };

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message]);
    console.log(message);
  };

  const fold = () => {
    if (currentTableRef.current) {
      socket.emit(CS_FOLD, currentTableRef.current.id);
    }
  };

  const check = () => {
    if (currentTableRef.current) {
      socket.emit(CS_CHECK, currentTableRef.current.id);
    }
  };

  const call = () => {
    if (currentTableRef.current) {
      socket.emit(CS_CALL, currentTableRef.current.id);
    }
  };

  const raise = (amount) => {
    if (currentTableRef.current) {
      socket.emit(CS_RAISE, { tableId: currentTableRef.current.id, amount });
    }
  };
  const startGame = (tableId) => {
    console.log("🎮 Sending CS_START_GAME for table", tableId);
    socket.emit('CS_START_GAME', { tableId });
  };

  /** === Render Provider === */
  return (
    <GameContext.Provider
      value={{
        messages,
        currentTable,
        seatId,
        joinTable,
        leaveTable,
        sitDown,
        standUp,
        addMessage,
        fold,
        check,
        call,
        raise,
        rebuy,
        startGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export default GameState;
