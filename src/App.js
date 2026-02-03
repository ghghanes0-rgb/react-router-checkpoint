import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import MovieDetails from "./MovieDetails";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "Un voleur qui infiltre les rêves.",
      posterURL: "https://pics.filmaffinity.com/inception-652954101-large.jpg",
      rating: 5,
      trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "Interstellar",
      description: "Voyage à travers l’espace et le temps.",
      posterURL:
        "https://wololosound.com/wp-content/uploads/Anyma_12_27_6-1639x2048-1-768x960.jpg",
      rating: 4,
      trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div className="app">
      <h1>🎬 Movie App</h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Filter
                title={titleFilter}
                rating={ratingFilter}
                setTitle={setTitleFilter}
                setRating={setRatingFilter}
              />
              <AddMovie addMovie={handleAddMovie} />
              <MovieList movies={filteredMovies} />
            </>
          }
        />

        <Route
          path="/movie/:id"
          element={<MovieDetails movies={movies} />}
        />
      </Routes>
    </div>
  );
}

export default App;
