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

    const walletAddress = query.get('walletAddress') || 'guest-wallet';
    const gameId = parseInt(query.get('gameId') || '0');
    const username = query.get('username') || 'Guest Player';

    // Helper: join table once socket connected
    const handleJoin = () => {
      console.log('Socket connected, fetching lobby & joining table...');

      socket.emit(CS_FETCH_LOBBY_INFO, {
        walletAddress,
        socketId: socket.id,
        gameId,
        username,
      });

      socket.emit(CS_JOIN_TABLE, {
        tableId: 0, // TODO: optionally make dynamic
        wallet: {
          id: walletAddress,
          address: walletAddress,
          balance: 10000,
          name: username,
        },
      });

      setWalletAddress(walletAddress);
      setChipsAmount(10000);
    };

    if (!socket.connected) {
      socket.once('connect', handleJoin);
    } else {
      handleJoin();
    }

    // ✅ Wait for confirmation from server before navigating
    socket.on('SC_TABLE_JOINED', (payload) => {
      console.log('Joined table successfully:', payload);
      Swal.fire({
        title: `Welcome ${payload?.table?.players?.[payload.seatId]?.name || username}`,
        text: `You joined ${payload?.table?.name || 'the table'}`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });
      navigate('/play'); // now safe to render Game UI
    });

    // 🧹 Cleanup listeners
    return () => {
      socket.off('connect', handleJoin);
      socket.off('SC_TABLE_JOINED');
    };
  }, [socket]);

  return <LoadingScreen />;
};

export default ConnectWallet;
