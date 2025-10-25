import React, { useContext, useEffect } from "react";
import gameContext from "../context/game/gameContext";
import LoadingScreen from "../components/loading/LoadingScreen";

const Play = () => {
  const { table, tableReady } = useContext(gameContext);

  useEffect(() => {
    console.log("🎯 tableReady:", tableReady, table);
  }, [tableReady, table]);

  // ✅ still loading — show loader
  if (!tableReady || !table) {
    return <LoadingScreen />;
  }

  // ✅ once ready — render a simple placeholder board first
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('/assets/game/table.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
        textAlign: "center",
        paddingTop: "5rem",
      }}
    >
      <h1>🃏 {table.name}</h1>
      <h3>Players:</h3>
      {table.players && table.players.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {table.players.map((p, idx) => (
            <li key={idx}>
              <img
                src={p.avatar}
                alt={p.name}
                width="50"
                style={{ borderRadius: "50%" }}
              />
              <div>{p.name}</div>
              <div>💰 {p.balance}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p>Waiting for players...</p>
      )}
      <p>Small Blind: {table.smallBlind}</p>
      <p>Big Blind: {table.bigBlind}</p>
      <p>Status: {table.state}</p>
    </div>
  );
};

export default Play;
