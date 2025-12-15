import React from "react";
import { Minus, Plus } from "lucide-react";

export function TravelerCounter({
  count,
  onCountChange,
  label = "adults (ages 12+)",
  minCount = 0,
  maxCount = 99,
}) {
  const handleDecrement = () => {
    if (count > minCount) {
      onCountChange(count - 1);
    }
  };

  const handleIncrement = () => {
    if (count < maxCount) {
      onCountChange(count + 1);
    }
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= minCount && value <= maxCount) {
      onCountChange(value);
    }
  };

  return (
    <div className="space-y-2">
      <h2 className="mb-6  font-normal text-black font-gersy text-[20px] leading-[24px]">
        Headcount?
      </h2>
      <div className="flex items-center gap-4">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={handleDecrement}
            disabled={count <= minCount}
            className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Decrease count"
          >
            <Minus className="w-5 h-5 text-gray-600" />
          </button>

          <input
            type="number"
            value={count}
            onChange={handleInputChange}
            min={minCount}
            max={maxCount}
            className="w-12 text-center bg-transparent border-x border-gray-300 py-2 focus:outline-none [-moz-appearance:_textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            aria-label="Traveler count"
          />

          <button
            onClick={handleIncrement}
            disabled={count >= maxCount}
            className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Increase count"
          >
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <span className="text-gray-600">{label}</span>
      </div>
    </div>
  );
}
