"use client";

import React, { useState } from "react";

interface WheelProps {
  label: string;
  initialItems: string[];
  onSpin: (selectedItem: string) => void;
}

const Wheel: React.FC<WheelProps> = ({ label, initialItems, onSpin }) => {
  const [items, setItems] = useState<string[]>(initialItems);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [newItem, setNewItem] = useState<string>("");

  const spinWheel = () => {
    const randomIndex = Math.floor(Math.random() * items.length);
    const item = items[randomIndex];
    setSelectedItem(item);
    onSpin(item);
  };

  const handleAddItem = () => {
    if (newItem.trim() !== "" && !items.includes(newItem.trim())) {
      setItems([...items, newItem.trim()]);
      setNewItem("");
    }
  };

  return (
    <div className="p-4 border border-white/5 rounded-lg shadow-md bg-gray-600/5">
      <h3 className="text-xl font-semibold mb-4">{label}</h3>
      <div className="mb-4">
        <p className="text-lg">
          Selected:{" "}
          <span className="font-bold">{selectedItem || "Spin to select"}</span>
        </p>
      </div>
      <button
        onClick={spinWheel}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4"
      >
        Spin {label}
      </button>
      <div className="flex mb-4">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder={`Add new ${label.toLowerCase().replace(" type", "")}`}
          className="flex-grow p-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAddItem}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-r-md"
        >
          Add
        </button>
      </div>
      {/* <div className="max-h-40 overflow-y-auto border p-2 rounded-md bg-white/10">
        <h4 className="font-medium mb-2">Available {label}s:</h4>
        <ul>
          {items.map((item, index) => (
            <li key={index} className="text-sm text-foreground">
              {item}
            </li>
          ))}
        </ul>
      </div> */}
    </div>
  );
};

export default Wheel;
