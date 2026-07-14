import React, { useEffect, useState } from "react";
import { List } from "react-window";
import FoodRow from "./FoodRow";

function Virtualization() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data.recipes);
      })
      .catch((err) => console.log(err));
  }, []);

  if (foods.length === 0) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Food List</h1>

      <List
        style={{ height: 500, }}
        rowCount={foods.length}
        rowHeight={100}
        rowComponent={FoodRow}
        rowProps={{ foods }}
      />
    </div>
  );
}

export default Virtualization;