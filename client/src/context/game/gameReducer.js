export default (state, action) => {
  switch (action.type) {
    case "TABLE_JOINED":
      console.log("🎯 Reducer: TABLE_JOINED", action.payload);
      return {
        ...state,
        table: action.payload,
        tableReady: true,
        loading: false,
      };
    case "TABLE_UPDATED":
      return { ...state, table: action.payload };
    default:
      return state;
  }
};
