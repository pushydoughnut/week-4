import React, { useEffect, useState } from 'react';

function MovieResults() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const savedResults = localStorage.getItem('movieResults');
    if (savedResults) {
      setMovies(JSON.parse(savedResults));
    }
  }, []);

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Movie Results</h1>
      {movies.length === 0 ? (
        <p>No movies found. Please search again.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {movies.map((movie) => (
            <li key={movie.id} style={{ marginBottom: '1rem' }}>
              <strong>{movie.title}</strong> ({movie.release_date})
              <p>{movie.overview}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MovieResults;
