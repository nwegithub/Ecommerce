"use client";

import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Stylish Jacket",
    price: "$59",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDJlK8xYtCsiq68xJ3DFkOs8e-Y6o_HhOSdQ&s",
  },
  {
    id: 2,
    name: "Casual Sneakers",
    price: "$89",
    image: "https://www.rollingstone.com/wp-content/uploads/2024/01/Best-Sites-for-Womenswear-1-Amazon-1.jpg?w=1024",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: "$120",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRETeG6-T_DS2r9P2o9OLNnn3WaTdSAH8RUUw&s",
  },
  {
    id: 4,
    name: "Backpack",
    price: "$45",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo-wH28hBFBegESLDs1cKKUeErOahHZxW5iw&s",
  },
];

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">

      <section className="max-w-7xl mx-auto px-4 py-12 md:flex">
        <div className="md:w-3/5">
          <h1 className="font-bold text-5xl" style={{ fontFamily: 'fangsong' }}> FIND CLOTHES </h1>
          <h1 className="font-bold text-5xl py-3" style={{ fontFamily: 'fangsong' }}>THAT MATCHES </h1>
          <h1 className="font-bold text-5xl" style={{ fontFamily: 'fangsong' }}>YOUR STYLES</h1>
          <div className="mb-4">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your
            individuality and cater to your sense of style.
          </div>
          <Link
            href="/products"
            className="bg-amber-500 text-white px-6 py-3 rounded-4xl font-semibold"
          >
            Shop Now
          </Link>
          <div className="md:flex md:justify-between mt-15">
            <div>
              <h2 className="text-3xl font-semibold">200+</h2>
              <p className="text-gray-400">International brands</p>
            </div>
            <div>
              <h2 className="text-3xl font-semibold">2000+</h2>
              <p className="text-gray-400">International brands</p>
            </div>
            <div>
              <h2 className="text-3xl font-semibold">30000+</h2>
              <p className="text-gray-400">Happy customers</p>
            </div>
          </div>
        </div>
        <div className="md:w-2/5">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5yq8acZz3xSDFiuMezoFMimTMoNTztyD0Wg&s"
            alt="brand"
            className="w-100 h-100 object-contain"
          />
        </div>
      </section>

      <section className="bg-amber-400 py-8 px-4 md:px-20">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 text-center">

          <h3 className="font-bold text-lg md:text-2xl text-white">VERSACE</h3>
          <h3 className="font-bold text-lg md:text-2xl text-white">ZARA</h3>
          <h3 className="font-bold text-lg md:text-2xl text-white">GUCCI</h3>
          <h3 className="font-bold text-lg md:text-2xl text-white">PRADA</h3>
          <h3 className="font-bold text-lg md:text-2xl text-white">Calvin Klein</h3>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Men", "Women", "Kids", "Accessories"].map((cat) => (
            <div
              key={cat}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center cursor-pointer"
            >
              <p className="font-semibold">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-amber-500 font-bold">{item.price}</p>

                <button className="mt-3 w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-amber-500 text-white text-center py-16">
        <h2 className="text-3xl font-bold mb-3">
          Summer Sale 50% OFF
        </h2>
        <p className="mb-6">Limited time offer. Don't miss it!</p>
        <Link
          href="/products"
          className="bg-white text-amber-500 px-6 py-3 rounded-lg font-semibold"
        >
          Shop Now
        </Link>
      </section>

      
    </div>
  );
}