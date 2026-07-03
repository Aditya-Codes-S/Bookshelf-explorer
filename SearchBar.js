import React, { useState } from "react";

const SUGGESTIONS = ["science fiction", "philosophy", "world history", "machine learning", "mystery", "poetry"];

export function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <div className="search-section">
      <form className="search-form" onSubmit={submit} role="search">
        <div className="search-input-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, or subject…"
            aria-label="Search books"
            autoFocus
          />
          <button className="search-btn" type="submit" disabled={loading || !query.trim()}>
            {loading ? <span className="spinner" /> : "Search"}
          </button>
        </div>
      </form>
      <div className="suggestions">
        <span className="suggestions-label">Try:</span>
        {SUGGESTIONS.map((s) => (
          <button key={s} className="suggestion-chip"
            onClick={() => { setQuery(s); onSearch(s); }}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
