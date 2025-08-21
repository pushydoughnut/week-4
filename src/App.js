import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState(() => {
    // Load from localStorage on first render
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : [];
  });

  const apiKey = process.env.REACT_APP_TMDB_API_KEY;

  // Save to localStorage when movies change
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query) return;

    const url = `https://api.themoviedb.org/3/search/movie?api_key=${cf7774327cd011f8c30c65be80f76af6}&query=${encodeURIComponent(query)}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  return (
    <div className="App">
      <h1>🎬 StreamList Movie Search</h1>

      <form onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="movie-list">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <h2>{movie.title}</h2>
              {movie.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                  alt={movie.title}
                />
              )}
              <p>{movie.release_date}</p>
              <p>{movie.overview}</p>
            </div>
          ))
        ) : (
          <p>No movies found. Try searching above!</p>
        )}
      </div>
    </div>
  );
}

export default App;
