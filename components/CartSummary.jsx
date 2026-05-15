"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

export default function CartSummary() {
  const { cart } = useCartStore();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = 5;
  const total = subtotal + shipping;

  return (
    <div className="border p-6 rounded-xl h-fit w-full shadow-sm ">
      <h2 className="text-xl font-bold mb-4">Order Summary</h2>

      <div className="flex justify-between mb-2">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between mb-2">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="border-t my-4"></div>

      <div className="flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <div className="flex gap-2 mt-4">
        <input
          placeholder="Add promo code"
          className="bg-gray-200 text-gray-700 px-3 py-2 text-sm rounded-3xl flex-1"
        />
        <button className="bg-amber-500 px-4 rounded-3xl">
          Apply
        </button>
      </div>

      <Link 
      href='/checkout'
      >
        <button className="w-full bg-amber-500 text-white py-3 mt-6 rounded-3xl hover:bg-gray-800 transition-colors">
          Checkout
        </button>
      </Link>
    </div>
  );
}