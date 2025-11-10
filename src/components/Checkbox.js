import React from 'react';

export default function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center space-x-2 mb-4">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4"
      />
      <span>{label}</span>
    </label>
  );
}
