import 'core-js/es/map';
import 'core-js/es/set';
import 'raf/polyfill';
import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import Providers from './context/Providers';

window.process = {
  env: {
    NODE_ENV: 'development',
    REACT_APP_SOCKET_URI: 'http://localhost:7777',
  }
};

// ✅ Polyfill process for Webpack 5 (safe for all browsers)
const g = typeof window !== 'undefined' ? window : global;
if (!g.process) {
  g.process = { env: { NODE_ENV: 'development' } };
}

const rootElement = document.getElementById('root');

ReactDOM.render(
 // <React.StrictMode>
    <BrowserRouter>
      <Providers>
        <App />
      </Providers>
    </BrowserRouter>,
//  </React.StrictMode>,
  rootElement
);

// ✅ Hide loading overlay when ready
window.onload = () => {
  rootElement.style.display = 'block';
};
