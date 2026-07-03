import React, { useEffect, useState } from "react";
import { useBookSearch } from "./hooks/useBookSearch";
import { BookCard }      from "./components/BookCard";
import { BookModal }     from "./components/BookModal";
import { SearchBar }     from "./components/SearchBar";
import "./App.css";

function Skeleton() {
  return (
    <div className="books-grid">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="book-card skeleton">
          <div className="book-cover sk-box" />
          <div className="book-info">
            <div className="sk-line sk-title" />
            <div className="sk-line sk-author" />
            <div className="sk-line sk-short" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ErrorBanner({ message, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <span className="error-icon">⚠</span>
      <div>
        <strong>Something went wrong</strong>
        <p>{message}</p>
      </div>
      {onRetry && <button className="retry-btn" onClick={onRetry}>Try again</button>}
    </div>
  );
}

function Pagination({ meta, onPage }) {
  if (!meta || meta.pages <= 1) return null;
  const pages = [];
  const start = Math.max(1, meta.page - 2);
  const end   = Math.min(meta.pages, meta.page + 2);
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <nav className="pagination" aria-label="Search result pages">
      <button className="page-btn" onClick={() => onPage(meta.page - 1)} disabled={meta.page <= 1}>← Prev</button>
      {start > 1 && <><button className="page-btn" onClick={() => onPage(1)}>1</button><span className="ellipsis">…</span></>}
      {pages.map((p) => (
        <button key={p} className={`page-btn ${p === meta.page ? "active" : ""}`} onClick={() => onPage(p)}>{p}</button>
      ))}
      {end < meta.pages && <><span className="ellipsis">…</span><button className="page-btn" onClick={() => onPage(meta.pages)}>{meta.pages}</button></>}
      <button className="page-btn" onClick={() => onPage(meta.page + 1)} disabled={meta.page >= meta.pages}>Next →</button>
    </nav>
  );
}

export default function App() {
  const { books, loading, error, meta, search, fetchTrending } = useBookSearch();
  const [selected, setSelected] = useState(null);
  const [lastQuery, setLastQuery] = useState("");

  useEffect(() => { fetchTrending(); }, [fetchTrending]);

  const handleSearch = (q) => {
    setLastQuery(q);
    search(q, 1);
  };

  const handlePage = (p) => {
    search(lastQuery, p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isTrending = meta?.query === "__trending__";

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">Bookshelf<em>Explorer</em></span>
          </div>
          <p className="tagline">Millions of books. One search.</p>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="main">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Results header */}
        {meta && !loading && (
          <div className="results-header">
            <h2 className="results-title">
              {isTrending ? "Trending Today" : (
                <><span className="result-count">{meta.total.toLocaleString()}</span> results for "<em>{meta.query}</em>"</>
              )}
            </h2>
            {!isTrending && meta.pages > 1 && (
              <span className="results-page">Page {meta.page} of {meta.pages.toLocaleString()}</span>
            )}
          </div>
        )}

        {error && <ErrorBanner message={error} onRetry={isTrending ? fetchTrending : () => search(lastQuery, meta?.page || 1)} />}

        {loading ? (
          <Skeleton />
        ) : books.length > 0 ? (
          <>
            <div className="books-grid">
              {books.map((book) => (
                <BookCard key={book.key} book={book} onClick={setSelected} />
              ))}
            </div>
            <Pagination meta={meta} onPage={handlePage} />
          </>
        ) : !error && meta && (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <h3>No books found</h3>
            <p>Try a different search term or check your spelling.</p>
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>Powered by <a href="https://openlibrary.org" target="_blank" rel="noopener noreferrer">Open Library</a> · An initiative of the Internet Archive</p>
      </footer>

      {/* ── Modal ── */}
      {selected && <BookModal book={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
