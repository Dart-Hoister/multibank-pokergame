import React from 'react';

export const GameStateInfo = ({ currentTable }) => {
  if (!currentTable) return null;

  const winMessages = Array.isArray(currentTable?.winMessages)
    ? currentTable.winMessages
    : [];

  return (
    <div className="game-state-info">
      {winMessages.length > 0 ? (
        <p>{winMessages[winMessages.length - 1]}</p>
      ) : (
        <p>Waiting for players...</p>
      )}
    </div>
  );
};

export default GameStateInfo;
