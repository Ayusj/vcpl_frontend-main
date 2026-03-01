import React, { useState, useEffect } from "react";

export default function MultiSelect({ options, value = [], onChange }) {
  //   const [selected, setSelected] = useState([]);
  const selected = value || [];
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (item) => {
    if (!selected.find((s) => s.id === item.id)) {
      onChange([...selected, item]);
    }
    setInputValue("");
  };

  const handleRemove = (id) => {
    onChange(selected.filter((item) => item.id !== id));
  };

  return (
    <div className="relative">
      {/* Input container */}
      <div className="flex flex-wrap items-center gap-2 rounded min-h-[42px]">
        {selected.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-1 bg-indigo-100 text-indigo-700 px-2 py-1 rounded"
          >
            <span className="text-sm">{item.name}</span>

            <button
              onClick={() => handleRemove(item.id)}
              className="text-xs hover:text-red-500"
            >
              ✕
            </button>
          </div>
        ))}

        <input
          type="text"
          className="flex-1 outline-none text-sm"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 150)}
          placeholder="Select Permissions..."
        />
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full border rounded mt-1 overflow-y-auto shadow-lg z-50 max-h-10">
          {options
            .filter(
              (opt) =>
                opt.name.toLowerCase().includes(inputValue.toLowerCase()) &&
                !selected.find((s) => s.id === opt.id),
            )
            .map((item) => (
              <div
                key={item.id}
                onMouseDown={() => handleSelect(item)}
                className="p-2 hover:bg-gray-100 hover:text-slate-950 cursor-pointer text-sm"
              >
                {item.name}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
