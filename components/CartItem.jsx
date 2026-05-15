"use client";

import { useCartStore } from "@/store/cartStore";
import { Delete } from "lucide-react";

export default function CartItem({ item }) {
  const { removeFromCart, updateQty } = useCartStore();

  return (
    <div className="flex gap-4 border p-4 rounded-xl">

      <img
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ83ZO3EgaGFl4m8T6rHGOCZSF987SPJ8jfQQ&s'
        className="w-24 h-auto object-cover rounded"
      />

      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between">
          <h3 className="font-semibold">{item.name}</h3>

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500 text-sm"
          >
            <Delete />
          </button>
        </div>
        <p>Size:Large</p>
        <p>Color:White</p>

        <div className="flex justify-between">
          <p className="text-green-600">${item.price}</p>
          <div className="flex items-center gap-3 bg-gray-200 rounded-3xl px-2 py-1.5">
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              className="px-2 text-gray-600"
            >
              -
            </button>

            <span className="text-gray-600">{item.qty}</span>

            <button
              onClick={() => updateQty(item.id, item.qty + 1)}
              className="px-2 text-gray-600"
            >
              +
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}