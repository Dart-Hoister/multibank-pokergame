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
    <UIWrapper style={{ display: 'flex' }}>
      <Row>
        <Col sm={12} md={6}>
          <Row>
            <Col sm={4}>
              <Button small secondary onClick={fold} style={{ minHeight: '100%' }}>
                Fold
              </Button>
            </Col>
            <Col sm={4}>
              <Button
                small
                secondary
                disabled={
                  (activeTable.callAmount ?? 0) !== (seat.bet ?? 0) &&
                  (activeTable.callAmount ?? 0) > 0
                }
                onClick={check}
                style={{ minHeight: '100%' }}
              >
                Check
              </Button>

              <Button
                small
                disabled={
                  (activeTable.callAmount ?? 0) === 0 ||
                  (seat.bet ?? 0) >= (activeTable.callAmount ?? 0)
                }
                onClick={call}
              >
                Call
              </Button>
            </Col>
          </Row>
        </Col>

        <Col sm={12} md={6}>
          <Row>
            <Col sm={4}>
              <Button
                small
                onClick={() => raise(bet + (seat.bet ?? 0))}
                style={{ minHeight: '100%' }}
              >
                Raise
              </Button>
            </Col>
            <Col
              sm={{ span: 7, offset: 1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid',
                borderImage: 'linear-gradient(to bottom, #21a68e, #0d3733) 2',
                backgroundImage: 'linear-gradient(to bottom, #187969, #081c1c)',
                backgroundOrigin: 'border-box',
                padding: '0px 5px',
                clipPath: `polygon(
                  0 5px,
                  5px 0,
                  calc(100% - 5px) 0,
                  100% 5px,
                  100% calc(100% - 5px),
                  calc(100% - 5px) 100%,
                  5px 100%,
                  0% calc(100% - 5px),
                  0% 5px
                )`,
              }}
            >
              <BetSlider
                currentTable={activeTable}
                seatId={seatId}
                bet={bet}
                setBet={setBet}
                style={{ display: 'flex', alignItems: 'center' }}
              />
            </Col>
          </Row>
        </Col>
      </Row>
    </UIWrapper>
  )
}
