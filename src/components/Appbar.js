import React from 'react';

export default function AppBar({ title }) {
  return (
    <header className="bg-blue-600 text-white p-4 flex items-center">
      <h1 className="text-xl font-bold">{title}</h1>
    </header>
  );
}
