import React from 'react';
import GlobalState from './global/GlobalState';
import { ThemeProvider } from 'styled-components';
import ModalProvider from './modal/ModalProvider';
import theme from '../styles/theme';
import Normalize from '../styles/Normalize';
import GlobalStyles from '../styles/Global';
import WebSocketProvider from './websocket/WebsocketProvider';
import GameState from './game/GameState';

const Providers = ({ children }) => (
  <ThemeProvider theme={theme}>
    <GlobalState>
      <ModalProvider>
        <WebSocketProvider>
          <GameState>
            <Normalize />
            <GlobalStyles />
            {children}
          </GameState>
        </WebSocketProvider>
      </ModalProvider>
    </GlobalState>
  </ThemeProvider>
);

export default Providers;
