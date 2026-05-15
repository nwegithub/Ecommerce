"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ShoppingCart,
  Search,
  User,
  ChevronDown,
} from "lucide-react";
import {useCartStore} from '../store/cartStore'


export default function Navbar() {

  const cart = useCartStore((state) => state.cart);
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  console.log("cart",cart)

  return (
    <nav className="bg-white text-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="flex justify-between items-center h-16">

          <Link href="/" className="text-2xl font-bold text-amber-500">
            ShopX
          </Link>

          <div className="hidden md:flex items-center gap-6">

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-amber-500 transition">
                Shop <ChevronDown size={16} />
              </button>

              {shopOpen && (
                <div className="absolute top-8 left-0 bg-white text-gray-800 shadow-lg rounded-lg w-48 p-3">
                  <Link href="/shop/men" className="block py-1 hover:text-amber-500">
                    Men
                  </Link>
                  <Link href="/shop/women" className="block py-1 hover:text-amber-500">
                    Women
                  </Link>
                  <Link href="/shop/kids" className="block py-1 hover:text-amber-500">
                    Kids
                  </Link>
                </div>
              )}
            </div>

            <Link href="/new" className="hover:text-amber-500 transition">
              New Arrivals
            </Link>

            <Link href="/brands" className="hover:text-amber-500 transition">
              Brands
            </Link>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center gap-4">

            {/* Search */}
            <div className="flex items-center border border-gray-300 rounded-lg px-2 py-1">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="outline-none px-2 text-gray-800 placeholder-gray-400 bg-transparent"
              />
            </div>

            {/* Cart */}
            <Link
            href={`/cart`}
             className="relative cursor-pointer hover:text-amber-500 transition">
              <ShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs px-1.5 rounded-full">
                {cart.length}
              </span>
            </Link>

            {/* Profile */}
            <div
              className="relative"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <User className="cursor-pointer hover:text-amber-500 transition" />

              {profileOpen && (
                <div className="absolute right-0 mt-2 bg-white text-gray-800 shadow-lg rounded-lg w-40 p-2">
                  <Link href="/profile" className="block py-1 hover:text-amber-500">
                    Profile
                  </Link>
                  <Link href="/orders" className="block py-1 hover:text-amber-500">
                    Orders
                  </Link>
                  <Link href="/logout" className="block py-1 hover:text-amber-500">
                    Logout
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden flex flex-col gap-3 py-4 text-gray-800">

            <Link href="/shop" className="hover:text-amber-500">
              Shop
            </Link>

            <Link href="/new" className="hover:text-amber-500">
              New Arrivals
            </Link>

            <Link href="/brands" className="hover:text-amber-500">
              Brands
            </Link>

            <div className="flex items-center border border-gray-300 rounded-lg px-2 py-1">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="outline-none px-2 w-full text-gray-800 placeholder-gray-400 bg-transparent"
              />
            </div>

            <Link href="/cart" className="hover:text-amber-500">
              Cart
            </Link>

            <Link href="/profile" className="hover:text-amber-500">
              Profile
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}