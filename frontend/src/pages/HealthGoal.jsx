import React from "react";
import { Link } from "react-router-dom";

export default function HealthGoals() {
  const goals = [
    { title: "Weight Loss", desc: "Personalized calorie & activity plans" },
    { title: "Muscle Gain", desc: "Strength training & protein tracking" },
    { title: "Balanced Meal Plan", desc: "Daily meals designed by nutritionists" },
    { title: "General Wellness", desc: "Maintain and track a healthy lifestyle" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-20 px-6">
      <h1 className="text-4xl font-bold text-center text-emerald-700 mb-12">
        Choose Your Health Goal
      </h1>

      <div className="max-w-5xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map((g) => (
          <Link
            key={g.title}
            to={`/signup?goal=${encodeURIComponent(g.title)}`}
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition transform text-center"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{g.title}</h2>
            <p className="text-gray-600">{g.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
