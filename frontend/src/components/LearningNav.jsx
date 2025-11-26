// src/components/LearningNav.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function LearningNav() {
  const navigate = useNavigate();
  const numbers = [1, 2, 3, 4, 5, 6];

  return (
    <div className="flex gap-4 justify-center mb-6">
      {numbers.map((num) => (
        <button
          key={num}
          onClick={() => navigate("/classroom", { state: { id: num } })}
          className="w-12 h-12 rounded-full bg-sky-500 text-white font-bold shadow-lg hover:bg-sky-600 transition-all"
        >
          {num}
        </button>
      ))}
    </div>
  );
}
