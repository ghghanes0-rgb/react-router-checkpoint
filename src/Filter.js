import React from "react";

function Filter({ title, rating, setTitle, setRating }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Filtrer par titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Note minimale"
        value={rating}
        min={0}
        max={5}
        onChange={(e) => setRating(e.target.value)}
      />
    </div>
  );
}

export default Filter;
