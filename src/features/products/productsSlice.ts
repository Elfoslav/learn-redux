import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export interface Product {
	id: number;
	title: string;
	body: string;
}

interface ProductsState {
	items: Product[];
	loading: boolean;
	error: string | null;
}

const initialState: ProductsState = {
	items: [],
	loading: false,
	error: null,
};

// async thunk to fetch posts
export const fetchProducts = createAsyncThunk(
	"products/fetchProducts",
	async () => {
		const response = await axios.get<Product[]>(
			"https://jsonplaceholder.typicode.com/posts"
		);
		return response.data.slice(0, 10); // take first 10 as “products”
	}
);

const productsSlice = createSlice({
	name: "products",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchProducts.pending, (state) => {
				state.loading = true;
			})
			.addCase(fetchProducts.fulfilled, (state, action) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(fetchProducts.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message || "Failed to fetch products";
			});
	},
});

export default productsSlice.reducer;
