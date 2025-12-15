import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";
import productsReducer from "./features/products/productsSlice";
import cartReducer from "./features/cart/cartSlice";

export const store = configureStore({
	reducer: {
		counter: counterReducer,
		products: productsReducer,
		cart: cartReducer,
	},
});

// 👇 Add these two exports
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
