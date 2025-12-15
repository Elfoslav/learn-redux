import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "./hooks";
import { fetchProducts } from "./features/products/productsSlice";
import { increment, decrement, reset } from "./features/counter/counterSlice";
import Button from "./components/Button";
import ProductList from "./components/ProductsList";

import "./App.css";

function App() {
	const dispatch = useAppDispatch();
	const count = useAppSelector((state) => state.counter.value);
	const {
		items: products,
		loading,
		error,
	} = useAppSelector((state) => state.products);

	useEffect(() => {
		dispatch(fetchProducts());
	}, [dispatch]);

	return (
		<>
			<div className="section">
				<div>
					<h1>Vite + React + Redux</h1>

					<div className="flex flex-col items-center gap-4 mt-4">
						<div className="flex items-center gap-4">
							<Button variant="danger" onClick={() => dispatch(decrement())}>
								-
							</Button>

							<h2 className="text-3xl font-bold">{count}</h2>

							<Button variant="success" onClick={() => dispatch(increment())}>
								+
							</Button>
						</div>

						<Button variant="secondary" onClick={() => dispatch(reset())}>
							Reset
						</Button>
					</div>
				</div>

				<hr />

				<div>
					<div className="mb-4">
						<h1>Shopping Cart</h1>
						<h2>Products</h2>
						{loading && <p>Loading...</p>}
						{error && <p>{error}</p>}
					</div>

					<ProductList products={products} />
				</div>
			</div>
		</>
	);
}

export default App;
