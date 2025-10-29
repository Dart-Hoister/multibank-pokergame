/*import React from 'react';
import Button from '../buttons/Button';
import { BetSlider } from './Betslider/BetSlider';
import { UIWrapper } from './UIWrapper';

export const GameUI = ({
  currentTable,
  table,
  seatId,
  bet,
  setBet,
  raise,
  standUp,
  fold,
  check,
  call,
}) => {
  const activeTable = currentTable || table;
  const seats = activeTable?.seats || activeTable?.players || [];
  const maxSeats = activeTable?.maxPlayers || seats.length;

  const seat =
    seats[seatId] ||
    seats.find((s) => s?.address === 'guest-wallet') ||
    {};

  if (!activeTable) {
    return (
      <div
        style={{
          textAlign: 'center',
          marginTop: 50,
          fontFamily: 'Chakra Petch, sans-serif',
        }}
      >
        Connecting to table...
      </div>
    );
  }

  return (
    <UIWrapper
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: '100%',
        paddingBottom: '4rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '1.5rem',
        }}
      >
        <Button
          small
          secondary
          onClick={fold}
          style={{ minWidth: '100px', height: '45px' }}
        >
          Fold
        </Button>

        <Button
          small
          secondary
          disabled={
            (activeTable.callAmount ?? 0) !== (seat?.bet ?? 0) &&
            (activeTable.callAmount ?? 0) > 0
          }
          onClick={check}
          style={{ minWidth: '100px', height: '45px' }}
        >
          Check
        </Button>

        <Button
          small
          disabled={
            (activeTable.callAmount ?? 0) === 0 ||
            (seat?.bet ?? 0) >= (activeTable.callAmount ?? 0)
          }
          onClick={call}
          style={{ minWidth: '100px', height: '45px' }}
        >
          Call
        </Button>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          justifyContent: 'center',
        }}
      >
        <Button
          small
          onClick={() =>
            typeof raise === 'function' && raise(Math.round(bet || 0))
          }
          style={{
            minWidth: '120px',
            height: '45px',
            background: 'linear-gradient(to right, #21a68e, #0d3733)',
          }}
        >
          Raise
        </Button>

        <div
          style={{
            width: '200px',
            border: '2px solid #21a68e',
            borderRadius: '8px',
            padding: '8px 10px',
            background: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          <BetSlider
            currentTable={currentTable}
            seatId={seatId}
            bet={bet}
            setBet={setBet}
          />
        </div>
      </div>
    </UIWrapper>
  );
};
*/import React from 'react';
import Button from '../buttons/Button';
import { BetSlider } from './Betslider/BetSlider';
import { UIWrapper } from './UIWrapper';

export const GameUI = ({
  currentTable,
  table,
  seatId,
  bet,
  setBet,
  raise,
  standUp,
  fold,
  check,
  call,
}) => {
  const activeTable = currentTable || table;
  const seats = activeTable?.seats || activeTable?.players || [];
  const maxSeats = activeTable?.maxPlayers || seats.length;

  const seat =
    seats[seatId] ||
    seats.find((s) => s?.address === 'guest-wallet') ||
    {};

  if (!activeTable) {
    return (
      <div
        style={{
          textAlign: 'center',
          marginTop: 50,
          fontFamily: 'Chakra Petch, sans-serif',
        }}
      >
        Connecting to table...
      </div>
    );
  }

  return (
    <UIWrapper
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: '100%',
        paddingBottom: '4rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '1.5rem',
        }}
      >
        <Button
          small
          secondary
          onClick={fold}
          style={{ minWidth: '100px', height: '45px' }}
        >
          Fold
        </Button>

        <Button
          small
          secondary
          disabled={
            (activeTable.callAmount ?? 0) !== (seat?.bet ?? 0) &&
            (activeTable.callAmount ?? 0) > 0
          }
          onClick={check}
          style={{ minWidth: '100px', height: '45px' }}
        >
          Check
        </Button>

        <Button
          small
          disabled={
            (activeTable.callAmount ?? 0) === 0 ||
            (seat?.bet ?? 0) >= (activeTable.callAmount ?? 0)
          }
          onClick={call}
          style={{ minWidth: '100px', height: '45px' }}
        >
          Call
        </Button>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          justifyContent: 'center',
        }}
      >
        <Button
          small
          onClick={() =>
            typeof raise === 'function' && raise(Math.round(bet || 0))
          }
          style={{
            minWidth: '120px',
            height: '45px',
            background: 'linear-gradient(to right, #21a68e, #0d3733)',
          }}
        >
          Raise
        </Button>

        <div
          style={{
            width: '200px',
            border: '2px solid #21a68e',
            borderRadius: '8px',
            padding: '8px 10px',
            background: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          <BetSlider
            currentTable={currentTable}
            seatId={seatId}
            bet={bet}
            setBet={setBet}
          />
        </div>
      </div>
    </UIWrapper>
  );
};
