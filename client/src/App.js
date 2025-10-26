import React from 'react';
import AppRoutes from './components/routing/Routes';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.scss';
import WalletLogin from "./components/WalletLogin";

function App() {
  return (
    <div>
      {/* Keep your existing routes or UI */}
      <AppRoutes />

      {/* Add wallet login button anywhere you want */}
      <div style={{ marginTop: "40px" }}>
        <WalletLogin />
      </div>
    </div>
  );
}



export default App;