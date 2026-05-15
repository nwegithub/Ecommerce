"use client";

import Link from "next/link";
import { useState } from "react";

const allProducts = [
  {
    id: 1,
    name: "Stylish Jacket",
    brand: "Zara",
    color: "#000000",
    style: "Casual",
    price: 59,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 2,
    name: "Running Shoes",
    brand: "Nike",
    color: "#ffffff",
    style: "Sport",
    price: 89,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 3,
    name: "Luxury Watch",
    brand: "Gucci",
    color: "#FFD700",
    style: "Luxury",
    price: 200,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 4,
    name: "Backpack",
    brand: "Adidas",
    color: "#000000",
    style: "Casual",
    price: 45,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 5,
    name: "Luxury Watch",
    brand: "Gucci",
    color: "#FFD700",
    style: "Luxury",
    price: 200,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 6,
    name: "Backpack",
    brand: "Adidas",
    color: "#000000",
    style: "Casual",
    price: 45,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 7,
    name: "Luxury Watch",
    brand: "Gucci",
    color: "#FFD700",
    style: "Luxury",
    price: 200,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
  {
    id: 8,
    name: "Backpack",
    brand: "Adidas",
    color: "#000000",
    style: "Casual",
    price: 45,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBLXFrLDDi4ZLWzHnjj9ll3sjZ50YVWBb2Q&s",
  },
];

const colors = ["#000000", "#ffffff", "#FFD700"];
const styles = ["Casual", "Sport", "Luxury"];

export default function ProductsPage() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [style, setStyle] = useState("");
  const [maxPrice, setMaxPrice] = useState(300);

  // ✅ unique brands
  const brands = [...new Set(allProducts.map((p) => p.brand))];

  // ✅ FILTER LOGIC
  const filtered = allProducts.filter((p) => {
    return (
      (brand ? p.brand === brand : true) &&
      (color ? p.color === color : true) &&
      (style ? p.style === style : true) &&
      p.price <= maxPrice
    );
  });

  // ✅ FILTER COMPONENT (reusable)
  const FilterComponent = () => (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-600">Filters</h2>

      {/* BRAND */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2 text-gray-600">Brand</h3>
        <div className="flex flex-wrap gap-2">
          {brands.map((b) => (
            <div
              key={b}
              onClick={() => setBrand(b === brand ? "" : b)}
              className={`px-3 py-1 rounded-full cursor-pointer text-sm ${
                brand === b
                  ? "bg-amber-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {b}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2 text-gray-600">Color</h3>
        <div className="flex gap-3">
          {colors.map((c, i) => (
            <div
              key={i}
              onClick={() => setColor(c === color ? "" : c)}
              className={`w-8 h-8 rounded-full cursor-pointer border-2 ${
                color === c ? "border-black" : "border-gray-200"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold mb-2 text-gray-600">Style</h3>
        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="w-full border p-2 rounded text-gray-600"
        >
          <option value="">All</option>
          {styles.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-semibold mb-2 text-gray-600">Price</h3>
        <input
          type="range"
          min="0"
          max="300"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full"
        />
        <p className="text-sm text-gray-500 mt-1">
          Max Price: ${maxPrice}
        </p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">

      <div className="hidden md:block md:w-1/4 bg-white p-5 rounded-xl shadow h-fit">
        <FilterComponent />
      </div>

      <div className="md:w-3/4 w-full">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Products</h1>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden bg-amber-400 text-white px-4 py-2 rounded-lg"
          >
            Open Filters
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Link
              href={`/products/${item.id}`}
              key={item.id}
              className="bg-white cursor-pointer rounded-xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="font-semibol text-zinc-950">{item.name}</h2>

                <p className="text-sm text-gray-500">
                  {item.brand}
                </p>

                <p className="text-amber-500 font-bold mt-1">
                  ${item.price}
                </p>

                <button className="mt-3 w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600">
                  Add to Cart
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          
          <div
            className="bg-black/50 w-full"
            onClick={() => setMobileFilterOpen(false)}
          ></div>

          <div className="w-4/5 max-w-sm bg-white p-5 overflow-y-auto">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setMobileFilterOpen(false)}>✕</button>
            </div>

            <FilterComponent />
          </div>
        </div>
      )}
    </div>
  );
}