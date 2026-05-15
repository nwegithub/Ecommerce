"use client";

import { useState } from "react";

export default function ProductGallery({ images }) {
    const [selected, setSelected] = useState(images[0]);

    return (
        <div className="flex gap-4 items-start">

            <div className="flex flex-col gap-3">
                {images.map((img) => (
                    <img
                        key={img}
                        src={img}
                        onClick={() => setSelected(img)}
                        className={`w-full max-h-[100px] object-cover rounded cursor-pointer border ${selected === img ? "border-white" : "border-black"
                            }`}
                    />
                ))}
            </div>

            <img
                src={selected}
                className="w-full max-h-[500px] object-cover rounded-xl"
            />
        </div>
    );
}