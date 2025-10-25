import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Play from '../../pages/Play';
import NotFoundPage from '../../pages/NotFoundPage';
import ConnectWallet from '../../pages/ConnectWallet';
import MetaMaskBridge from "../../pages/MetaMaskBridge";



const AppRoutes = () => {

  useEffect(() => {
    console.log("🚀 AppRoutes mounted");
  }, []);

  return (
    <Routes>
      <Route path="/" element={<ConnectWallet />} />
      <Route path="/play" element={<Play />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/metamask" element={<MetaMaskBridge />} />
    </Routes>
  );
};

export default AppRoutes;
