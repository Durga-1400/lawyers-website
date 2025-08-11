// src/components/SearchCourt.jsx
import React, { useState } from 'react';
import './SearchCourt.css'; 

const SearchCourt = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) {
      setError('Please enter a search term.');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const response = await fetch(`http://localhost:3000/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (response.ok) {
        setResults(data.results || []);
      } else {
        setError(data.error || 'Error fetching search results.');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-court-container">
      <h2>🔍 Search Legal Topics</h2>
      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter keywords (e.g. divorce, contract law)"
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Loading results...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && results.length === 0 && query && !error && <p>No results found.</p>}

      <div className="search-results">
        {results.map((item) => (
          <div className="result-card" key={item.id}>
            <h4>{item.case_name}</h4>
            <p><strong>Court:</strong> {item.court?.name || 'Unknown'}</p>
            <p><strong>Date Filed:</strong> {item.date_filed}</p>
            <a href={item.absolute_url} target="_blank" rel="noopener noreferrer">🔗 View Opinion</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchCourt;
