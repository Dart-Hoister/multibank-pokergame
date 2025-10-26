export default (state, action) => {
  switch (action.type) {
    case "LOBBY_LOADED":
      return { ...state, loading: false };

    case "TABLE_JOINED":
      return {
        ...state,
        table: action.payload.table,
        seatId: action.payload.seatId,
        tableReady:
          !!action.payload.table && action.payload.seatId !== null,
        loading: false,
      };

    case "TABLE_UPDATED":
      return {
        ...state,
        table: action.payload,
        tableReady: true,
      };

    default:
      return state;
  }
};
