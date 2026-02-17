import { configureStore } from "@reduxjs/toolkit";
import dishesReducer from "./slices/dishesSlice";
import rankingsReducer from "./slices/rankingsSlice";

const store = configureStore({
  reducer: {
    dishes: dishesReducer,
    rankings: rankingsReducer,
  },
});

export default store;