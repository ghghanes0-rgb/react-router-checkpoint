import React, { useState } from "react";

function AddMovie({ addMovie }) {
  const [title, setTitle] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(3);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !posterURL || !description) {
      alert("Merci de remplir tous les champs !");
      return;
    }

    addMovie({ title, posterURL, description, rating: Number(rating) });

    setTitle("");
    setPosterURL("");
    setDescription("");
    setRating(3);
  };

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre du film"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="URL de l'affiche"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="number"
        placeholder="Note (1-5)"
        value={rating}
        min={1}
        max={5}
        onChange={(e) => setRating(e.target.value)}
      />
      <button type="submit">Ajouter le film</button>
    </form>
  );
}

export default AddMovie;
