"use client";

import { useState } from "react";
import { useCartStore } from "../store/cartStore";

export default function AddToCart({ product }) {
    const [qty, setQty] = useState(1);
    const addToCart = useCartStore((state) => state.addToCart);


    const handleAddToCart = () => {
        addToCart(product, qty);
    };

    return (
        <div className="flex flex-col gap-3 mt-4">
            <div className="flex items-center gap-3">
                <button
                    onClick={() => setQty(qty - 1)}
                    className="px-4 py-1 border rounded-3xl"
                >
                    -
                </button>

                <span className="bg-gray-300 rounded-3xl p-2 px-10 text-gray-500">{qty}</span>

                <button
                    onClick={() => setQty(qty + 1)}
                    className="px-4 py-1 border rounded-3xl"
                >
                    +
                </button>
            </div>

            <button
                onClick={handleAddToCart}
                className="bg-amber-400 rounded-3xl text-white py-3  hover:opacity-80"
            >
                Add to Cart
            </button>
        </div>
    );
}