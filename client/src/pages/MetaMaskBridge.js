import React from "react";
import { useNavigate } from "react-router-dom";

const MetaMaskBridge = () => {
  const navigate = useNavigate();

  const connect = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask first");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const address = accounts[0];
      const username = "MetaMaskPlayer";
      const gameId = "0"; // default table ID

      console.log("✅ MetaMask connected:", address);

      // redirect with query params expected by ConnectWallet
      navigate(
        `/connectwallet?walletAddress=${address}&gameId=${gameId}&username=${username}`
      );
    } catch (err) {
      console.error("❌ MetaMask connection failed:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "3rem" }}>
      <h2>Connect with MetaMask</h2>
      <button
        onClick={connect}
        style={{
          background: "#f6851b",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "12px 24px",
          cursor: "pointer",
          fontSize: "1.1rem",
        }}
      >
        Connect Wallet
      </button>
    </div>
  );
};

export default MetaMaskBridge;
