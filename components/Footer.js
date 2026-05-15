import React from 'react'
import Link from "next/link";


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">

          <div>
            <h3 className="text-white text-lg font-bold mb-3">ShopX</h3>
            <p>Your one-stop fashion store.</p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Links</h3>
            <ul className="space-y-2">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Contact</h3>
            <p>Email: support@shopx.com</p>
            <p>Phone: +123 456 789</p>
          </div>
        </div>

        <p className="text-center text-sm mt-6">
          © 2026 ShopX. All rights reserved.
        </p>
      </footer>
  )
}
