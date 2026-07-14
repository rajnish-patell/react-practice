import React, { useEffect, useState } from "react";
import { List } from "react-window";
import FoodRow from "./FoodRow";

function Virtualization() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data.recipes);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-slate-400 py-8">
        <div className="w-5 h-5 border-2 border-slate-600 border-t-indigo-400 rounded-full animate-spin" />
        <span>Loading recipes...</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">⚡ Virtualized Recipe List</h2>
        <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-md border border-slate-700">
          Total items: {foods.length}
        </span>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 overflow-hidden">
        <List
          height={400}
          width="100%"
          rowCount={foods.length}
          rowHeight={96}
          rowComponent={FoodRow}
          rowProps={{ foods }}
        />
      </div>
    </div>
  );
}

export default Virtualization;