import React from 'react'
import styled from 'styled-components'
import ChipsAmountPill from './ChipsAmountPill'
import { InfoPill } from './InfoPill'

const Wrapper = styled.div`
  display: grid;
  grid-gap: 0.5rem;
  grid-template-columns: repeat(4, auto);
  justify-content: center;
  justify-items: center;
  align-items: center;
  width: 100%;
`

export const GameStateInfo = ({ currentTable }) => {
  // ✅ Defensive defaults
  const players = Array.isArray(currentTable?.players)
    ? currentTable.players
    : []
  const board = Array.isArray(currentTable?.board)
    ? currentTable.board
    : []
  const sidePots = Array.isArray(currentTable?.sidePots)
    ? currentTable.sidePots
    : []

  const handOver = !!currentTable?.handOver
  const wentToShowdown = !!currentTable?.wentToShowdown
  const mainPot = currentTable?.mainPot || 0

  // ✅ Show safe info even if arrays aren't ready
  return (
    <Wrapper>
      {players.length <= 1 || handOver ? (
        <InfoPill>Waiting…</InfoPill>
      ) : (
        <InfoPill>
          {board.length === 0 && 'Pre-Flop'}
          {board.length === 3 && 'Flop'}
          {board.length === 4 && 'Turn'}
          {board.length === 5 && 'River'}
          {wentToShowdown && 'Showdown'}
        </InfoPill>
      )}

      {mainPot > 0 && (
        <ChipsAmountPill
          chipsAmount={mainPot}
          style={{ minWidth: '150px' }}
        />
      )}

      {sidePots.length > 0 &&
        sidePots.map((sidePot, index) => (
          <ChipsAmountPill
            key={index}
            chipsAmount={sidePot.amount}
            style={{ minWidth: '150px' }}
          />
        ))}
    </Wrapper>
  )
}
