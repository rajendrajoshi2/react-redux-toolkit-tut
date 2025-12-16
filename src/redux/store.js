import { configureStore } from "@reduxjs/toolkit";
import cardReducer from "./slice";
import productSlice from "./productSlice";

export const store = configureStore({
  reducer: {
    cart: cardReducer,
    products: productSlice,
  },
});
