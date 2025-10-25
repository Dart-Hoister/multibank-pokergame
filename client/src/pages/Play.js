import React, { useContext, useEffect } from "react";
import gameContext from "../context/game/gameContext";
import LoadingScreen from "../components/loading/LoadingScreen";

const Play = () => {
  const { table, tableReady, loading } = useContext(gameContext);

  useEffect(() => {
    console.log("🎯 tableReady:", tableReady, table);
  }, [tableReady, table]);

  if (loading || !tableReady) {
    return <LoadingScreen />;
  }

  if (!table) {
    return (
      <div style={styles.container}>
        <h2>No table data found</h2>
        <p>Please reconnect or refresh the page.</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.tableInfo}>
        <h1>🃏 {table.name}</h1>
        <h3>Players:</h3>
        {table.players && table.players.length > 0 ? (
          <ul style={styles.playerList}>
            {table.players.map((player, index) => (
              <li key={index} style={styles.playerItem}>
                <img
                  src={player.avatar}
                  alt={player.name}
                  style={styles.avatar}
                />
                <div>
                  <strong>{player.name}</strong>
                  <div style={{ fontSize: "0.9rem", color: "#888" }}>
                    💰 Balance: {player.balance}
                  </div>
                  <div style={{ fontSize: "0.8rem" }}>
                    🪑 Seat: {player.seat}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No players yet</p>
        )}
        <p style={styles.state}>
          Table State: <b>{table.state}</b>
        </p>
        <p style={styles.blinds}>
          Small Blind: {table.smallBlind} | Big Blind: {table.bigBlind}
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    fontFamily: "Chakra Petch, sans-serif",
  },
  tableInfo: {
    textAlign: "center",
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  playerList: {
    listStyle: "none",
    padding: 0,
  },
  playerItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    borderBottom: "1px solid #eee",
    padding: "10px 0",
  },
  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "10px",
  },
  state: {
    marginTop: "20px",
    fontSize: "1rem",
  },
  blinds: {
    fontSize: "0.9rem",
    color: "#555",
  },
};

export default Play;
