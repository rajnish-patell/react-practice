import React from "react";

function FoodRow({ index, style, foods }) {
  const food = foods[index];

  if (!food) return null;

  return (
    <div
      style={style}
      className="p-3"
    >
      <div className="flex items-center gap-4 bg-slate-800/50 hover:bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 h-full transition duration-200">
        <img
          src={food.image}
          alt={food.name}
          className="w-16 h-16 rounded-lg object-cover border border-slate-700/50"
        />

        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-slate-100 truncate">{food.name}</h3>
          <div className="flex items-center gap-3 mt-1 flex-wrap">
            <span className="inline-flex items-center text-xs text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md">
              🍽️ {food.cuisine}
            </span>
            <span className="inline-flex items-center text-xs text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md font-medium">
              ⭐ {food.rating}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodRow;