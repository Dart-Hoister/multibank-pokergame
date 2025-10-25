import React, { useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import globalContext from './../../context/global/globalContext';
import socketContext from '../../context/websocket/socketContext';
import { CS_FETCH_LOBBY_INFO, CS_JOIN_TABLE } from '../../pokergame/actions';
import LoadingScreen from '../../components/loading/LoadingScreen';
import './ConnectWallet.scss';

const ConnectWallet = () => {
  const { setWalletAddress, setChipsAmount } = useContext(globalContext);
  const { socket } = useContext(socketContext);
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);

  useEffect(() => {
    if (!socket) return;

    // Wait until the socket is truly connected
    if (!socket.connected) {
      const onConnect = () => {
        console.log('🔗 Socket connected, proceeding with join...');
        handleJoin();
      };
      socket.once('connect', onConnect);
      return () => socket.off('connect', onConnect);
    }

    // If already connected, proceed immediately
    handleJoin();

    function handleJoin() {
      const walletAddress = query.get('walletAddress') || 'guest-wallet';
      const gameId = parseInt(query.get('gameId') || '0');
      const username = query.get('username') || 'Guest Player';

      console.log('Emitting CS_FETCH_LOBBY_INFO...');
      socket.emit(CS_FETCH_LOBBY_INFO, {
        walletAddress,
        socketId: socket.id,
        gameId,
        username,
      });

      console.log('Emitting CS_JOIN_TABLE...');
      socket.emit(CS_JOIN_TABLE, {
        tableId: 0,
        wallet: {
          id: walletAddress,
          address: walletAddress,
          balance: 10000,
          name: username,
        },
      });

      setWalletAddress(walletAddress);
      setChipsAmount(10000);

      navigate('/play');
    }
  }, [socket]);

  return <LoadingScreen />;
};

export default ConnectWallet;
