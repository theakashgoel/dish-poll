import { createSlice } from "@reduxjs/toolkit";

const rankingsSlice = createSlice({
  name: "rankings",
  initialState: {},
  reducers: {
    setRanking: (state, action) => {
      const { dishId, rank } = action.payload;
      Object.keys(state).forEach((key) => {
        if (state[key] === rank) {
          delete state[key];
        }
      });
      state[dishId] = rank;
    },
  },
});

export const { setRanking } = rankingsSlice.actions;
export default rankingsSlice.reducer;