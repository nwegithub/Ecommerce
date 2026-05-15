"use client";

import { useCartStore } from "../../store/cartStore";
import CartItem from "../../components/CartItem";
import CartSummary from "../../components/CartSummary";

export default function CartPage() {
  const { cart } = useCartStore();

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-500">Your cart is empty 🛒</div>
      ) : (
        <div className="w-full">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 min-w-0">
              <div className="flex flex-col gap-6">
                {cart.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div className="lg:w-[400px] w-full flex-shrink-0">
              <CartSummary />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}