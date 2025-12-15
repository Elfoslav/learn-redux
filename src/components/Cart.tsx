import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";
import type { CartItem } from "../features/cart/cartSlice";
import Button from "./Button";

const Cart: React.FC = () => {
	const dispatch = useAppDispatch();
	const cart: CartItem[] = useAppSelector((state) => state.cart.items);

	if (!cart) return null;

	return (
		<div className="p-4 border rounded shadow-md mx-auto h-[80vh] overflow-y-auto">
			<h2 className="text-2xl font-bold mb-4">Cart</h2>

			{cart.length === 0 ? (
				<p className="text-gray-500">Cart is empty</p>
			) : (
				<>
					<ul className="space-y-2 mb-4">
						{cart.map((item) => (
							<li
								key={item.id}
								className="flex justify-between items-center border-b pb-2 gap-2"
							>
								<span>
									{item.title} x {item.quantity}
								</span>
								<Button
									onClick={() => dispatch(removeFromCart(item.id))}
									variant="danger"
								>
									Remove
								</Button>
							</li>
						))}
					</ul>
					<button
						onClick={() => dispatch(clearCart())}
						className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800"
					>
						Clear Cart
					</button>
				</>
			)}
		</div>
	);
};

export default Cart;
