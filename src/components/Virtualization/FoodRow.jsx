import React from "react";

function FoodRow({ index, style, foods }) {
    const food = foods[index];

    return (
        <div
            style={{
                ...style,
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "10px",
                borderBottom: "1px solid #ddd",
                boxSizing: "border-box",
            }}
        >
            <img
                src={food.image}
                alt={food.name}
                width={80}
                height={80}
                style={{
                    borderRadius: "10px",
                    objectFit: "cover",
                }}
            />

            <div>
                <h3>{food.name}</h3>
                <p>🍽️ Cuisine: {food.cuisine}</p>
                <p>⭐ Rating: {food.rating}</p>
            </div>
        </div>
    );
}

export default FoodRow;