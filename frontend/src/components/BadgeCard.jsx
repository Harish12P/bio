import React from 'react';

export default function BadgeCard({ title, desc, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
      <div className="text-5xl mb-3">{icon}</div>
      <h3 className="text-xl font-semibold text-emerald-700">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
