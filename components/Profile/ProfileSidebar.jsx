"use client";

export default function ProfileSidebar() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">My Account</h2>

      <ul className="flex flex-col gap-3 text-gray-600">
        <li className="hover:text-black cursor-pointer">Profile</li>
        <li className="hover:text-black cursor-pointer">Orders</li>
        <li className="hover:text-black cursor-pointer">Wishlist</li>
        <li className="hover:text-black cursor-pointer">Settings</li>
      </ul>

      <button className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
        Logout
      </button>
    </div>
  );
}