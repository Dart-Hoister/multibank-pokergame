// src/utils/verifyWallet.js
import { ethers } from "ethers";

export async function verifyWallet(socket) {
  if (!window.ethereum) throw new Error("MetaMask not detected");

  const provider = new ethers.providers.Web3Provider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  const signer = provider.getSigner();
  const address = await signer.getAddress();

  const message = `Login verification - ${new Date().toISOString()}`;
  const signature = await signer.signMessage(message);

  const res = await fetch("http://localhost:7777/api/auth/verify-wallet", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address, message, signature }),
  });

  const data = await res.json();
  console.log("✅ Verification response:", data);

  if (data.verified && socket) {
    socket.emit("CS_VERIFY_WALLET", {
      address,
      balance: 10000,
      name: address.slice(0, 6) + "...",
    });
  }

  return data;
}
