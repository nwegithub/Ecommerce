"use client";

import { useState } from "react";

export default function ProfileInfo() {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Profile Info</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-sm bg-gray-800 text-white px-3 py-1 rounded"
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          value={user.name}
          disabled={!isEditing}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="email"
          name="email"
          value={user.email}
          disabled={!isEditing}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        {isEditing && (
          <button className="bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600">
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
}