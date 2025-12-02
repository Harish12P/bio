import React from 'react';

export default function ToggleSwitch({ label, checked, onChange }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <span className="text-gray-700">{label}</span>
      <button
        onClick={onChange}
        className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
          checked ? 'bg-emerald-600' : 'bg-gray-300'
        }`}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow transform transition ${
            checked ? 'translate-x-6' : ''
          }`}
        />
      </button>
    </div>
  );
}
