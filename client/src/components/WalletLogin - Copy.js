// client/src/components/WalletLogin.js
import React, { useState } from "react";
import { verifyWallet } from "../utils/verifyWallet";

export default function WalletLogin() {
  const [status, setStatus] = useState("");
  const [address, setAddress] = useState("");

  const handleVerify = async () => {
    setStatus("⏳ Connecting to MetaMask...");
    try {
      const result = await verifyWallet();

      if (result.verified) {
        setAddress(result.address);
        setStatus("✅ Wallet verified successfully!");
      } else {
        setStatus("❌ Verification failed");
      }
    } catch (err) {
      console.error("Verification failed:", err);
      setStatus(`❌ ${err.message || "Error verifying wallet"}`);
    }
  };

  const shortAddress = (addr) =>
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "";

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "60px",
        padding: "40px 20px",
        background: "#f9f7f4",
        borderTop: "2px solid #e5e5e5",
      }}
    >
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "600",
          color: "#111",
          marginBottom: "30px",
        }}
      >
        Web3 Wallet Login
      </h1>

      {!address ? (
        <>
          <button
            onClick={handleVerify}
            style={{
              padding: "14px 36px",
              fontSize: "18px",
              fontWeight: "600",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #0070f3, #00b4ff)",
              color: "white",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0, 118, 255, 0.2)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 14px rgba(0, 118, 255, 0.35)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 12px rgba(0, 118, 255, 0.2)";
            }}
          >
            Verify Wallet
          </button>

          <p
            style={{
              marginTop: "25px",
              fontSize: "16px",
              color: status.includes("✅") ? "green" : "#333",
            }}
          >
            {status}
          </p>
        </>
      ) : (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            padding: "18px 28px",
            borderRadius: "12px",
            background: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "all 0.2s ease",
          }}
        >
          <img
            src="https://cryptologos.cc/logos/ethereum-eth-logo.png"
            alt="Ethereum Logo"
            style={{ width: "28px", height: "28px" }}
          />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontWeight: "bold", fontSize: "17px" }}>
              Connected Wallet
            </div>
            <div
              style={{
                fontFamily: "monospace",
                color: "#555",
                fontSize: "15px",
                marginTop: "4px",
              }}
            >
              {shortAddress(address)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
