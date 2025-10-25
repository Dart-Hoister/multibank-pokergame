export default (state, action) => {
  switch (action.type) {
    case "SET_TABLE":
      return { ...state, currentTable: action.payload };
    case "SET_TABLE_READY":
      return { ...state, tableReady: action.payload };
    default:
      return state;
  }
};