import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const apiKey = process.env.REACT_APP_TMDB_API_KEY;
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${cf7774327cd011f8c30c65be80f76af6}&query=${encodeURIComponent(query)}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      // Save results to localStorage
      localStorage.setItem('movieResults', JSON.stringify(data.results));

      // Navigate to results page
      navigate('/results');
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Search for a Movie</h1>
      <form onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: '0.5rem', marginRight: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Search</button>
      </form>
    </div>
  );
}

export default Home;
