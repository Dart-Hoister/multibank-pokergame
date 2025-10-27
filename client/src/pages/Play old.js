import React, { useContext, useEffect } from "react";
import gameContext from "../context/game/gameContext";
import LoadingScreen from "../components/loading/LoadingScreen";
import { GameUI } from "../components/game/GameUI";



const Play = () => {
  const { table, seatId, tableReady, loading } = useContext(gameContext);

  useEffect(() => {
    console.log("🎮 Play.js ➜ tableReady:", tableReady, "seatId:", seatId);
  }, [tableReady, seatId]);

  if (loading || !tableReady || seatId === null) {
    return <LoadingScreen message="Waiting for seat assignment..." />;
  }

  if (!table) {
    return (
      <div style={styles.container}>
        <h2>No table data found</h2>
        <p>Please reconnect or refresh the page.</p>
      </div>
    );
  }

  

  return <GameUI
  currentTable={table}
  seatId={seatId}
  bet={bet}
  setBet={setBet}
  raise={(amount) => console.log("Raise clicked:", amount)} // placeholder for now
  fold={() => console.log("Fold clicked")}
  check={() => console.log("Check clicked")}
  call={() => console.log("Call clicked")} />;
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
};

export default Play;
