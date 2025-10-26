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
    <>
      {/* === Floating wallet panel (top-right) === */}
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          zIndex: 2000,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "12px",
        }}
      >
        {!address ? (
          <button
            onClick={handleVerify}
            style={{
              padding: "12px 26px",
              fontSize: "16px",
              fontWeight: "600",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #0070f3, #00b4ff)",
              color: "white",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(0, 118, 255, 0.3)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 18px rgba(0, 118, 255, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 14px rgba(0, 118, 255, 0.3)";
            }}
          >
            Verify Wallet
          </button>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(10px)",
              borderRadius: "12px",
              padding: "8px 16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              border: "1px solid rgba(255,255,255,0.6)",
              transition: "all 0.25s ease",
            }}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/05/Ethereum_logo_2014.svg"
              alt="Ethereum"
              style={{ width: "26px", height: "26px" }}
              onError={(e) => {
                e.target.src =
                  "https://upload.wikimedia.org/wikipedia/commons/3/36/Ethereum_logo_with_text.svg";
              }}
            />
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#111",
                }}
              >
                Connected Wallet
              </div>
              <div
                style={{
                  fontFamily: "monospace",
                  color: "#444",
                  fontSize: "14px",
                  marginTop: "2px",
                }}
              >
                {shortAddress(address)}
              </div>
            </div>
          </div>
        )}

        {/* Optional small status text */}
        {status && (
          <div
            style={{
              fontSize: "13px",
              color: status.includes("✅")
                ? "green"
                : status.includes("❌")
                ? "crimson"
                : "#333",
              background: "rgba(255,255,255,0.8)",
              padding: "4px 10px",
              borderRadius: "6px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            {status}
          </div>
        )}
      </div>
    </>
  );
}
