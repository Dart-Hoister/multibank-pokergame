import React from 'react'
import Button from '../buttons/Button'
import { BetSlider } from './Betslider/BetSlider'
import { UIWrapper } from './UIWrapper'
import { Row, Col } from 'react-bootstrap'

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
  const activeTable = currentTable || table
  const seats = activeTable?.seats || activeTable?.players

  // ✅ Improved guard — allows rendering when seat slot exists (even if empty)
  const seatExists = Array.isArray(seats) && seatId != null && seatId < seats.length
  const seat = seatExists ? seats[seatId] || {} : {}

  if (!activeTable || !seatExists) {
    console.warn('⏳ Table or seat not ready yet:', activeTable)
    return (
      <div
        style={{
          textAlign: 'center',
          marginTop: 50,
          fontFamily: 'Chakra Petch, sans-serif',
        }}
      >
        Waiting for seat assignment...
      </div>
    )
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
          (currentTable.callAmount ?? 0) !== (currentTable.seats[seatId]?.bet ?? 0) &&
          (currentTable.callAmount ?? 0) > 0
        }
        onClick={check}
        style={{ minWidth: '100px', height: '45px' }}
      >
        Check
      </Button>

      <Button
        small
        disabled={
          (currentTable.callAmount ?? 0) === 0 ||
          (currentTable.seats[seatId]?.bet ?? 0) >= (currentTable.callAmount ?? 0)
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
          typeof raise === 'function' &&
          raise(bet + (currentTable.seats[seatId]?.bet || 0))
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
}
