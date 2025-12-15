import React from "react";
import clsx from "clsx";
import { useAppDispatch, useAppSelector } from "../hooks";
import { addToCart } from "../features/cart/cartSlice";
import type { CartItem } from "../features/cart/cartSlice";
import Cart from "./Cart";

interface Product {
	id: number;
	title: string;
	body: string;
}

interface Props {
	products: Product[];
}

const ProductList: React.FC<Props> = ({ products }) => {
	const dispatch = useAppDispatch();
	const cart: CartItem[] = useAppSelector((state) => state.cart.items);
	const isInCart = (productId: number) =>
		cart.some((item) => item.id === productId);

	if (products.length === 0) return null;

	return (
		<div className="flex flex-col md:flex-row gap-6 p-6">
			{/* Products Grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 flex-1">
				{products.map((product) => (
					<div
						key={product.id}
						className={clsx(
							"border p-4 rounded shadow-sm transition-all",
							isInCart(product.id)
								? "border-blue-500 bg-blue-50" // highlighted if in cart
								: "border-gray-300 bg-white"
						)}
					>
						<h3 className="font-semibold mb-2">{product.title}</h3>

						<div className="flex flex-col gap-2 justify-between h-full">
							<p>{product.body.substring(0, 50)}...</p>
							<button
								className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
								onClick={() => dispatch(addToCart(product))}
							>
								Add to cart
							</button>
						</div>
					</div>
				))}
			</div>

			{/* Cart */}
			<div className="w-full md:w-96 lg:w-[300px]">
				<Cart />
			</div>
		</div>
	);
};

export default ProductList;
