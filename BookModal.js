import React, { useEffect, useState } from "react";

const COVER_BASE = "https://covers.openlibrary.org/b/id";
const OL_BASE    = "https://openlibrary.org";

export function BookModal({ book, onClose }) {
  const [details, setDetails]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [imgError, setImgError] = useState(false);

  const coverUrl = book.cover_i && !imgError
    ? `${COVER_BASE}/${book.cover_i}-L.jpg`
    : null;

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch(`${OL_BASE}${book.key}.json`, { signal: controller.signal });
        if (res.ok) setDetails(await res.json());
      } catch (_) {}
      finally { setLoading(false); }
    }
    load();
    return () => controller.abort();
  }, [book.key]);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const description = details?.description
    ? (typeof details.description === "string" ? details.description : details.description?.value)
    : null;

  const subjects = book.subject?.slice(0, 6) || [];

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog" aria-modal="true" aria-label={book.title}>
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-body">
          <div className="modal-cover">
            {coverUrl ? (
              <img src={coverUrl} alt={`Cover of ${book.title}`} onError={() => setImgError(true)} />
            ) : (
              <div className="cover-placeholder large">
                <span className="placeholder-icon">📖</span>
              </div>
            )}
          </div>
          <div className="modal-details">
            <h2 className="modal-title">{book.title}</h2>
            {book.author_name && (
              <p className="modal-author">{book.author_name.join(", ")}</p>
            )}
            <div className="modal-stats">
              {book.first_publish_year && (
                <div className="stat"><span className="stat-label">First Published</span><span className="stat-value">{book.first_publish_year}</span></div>
              )}
              {book.number_of_pages_median && (
                <div className="stat"><span className="stat-label">Pages</span><span className="stat-value">{book.number_of_pages_median}</span></div>
              )}
              {book.ratings_average && (
                <div className="stat"><span className="stat-label">Rating</span><span className="stat-value">{book.ratings_average.toFixed(1)} / 5</span></div>
              )}
              {book.ratings_count && (
                <div className="stat"><span className="stat-label">Reviews</span><span className="stat-value">{book.ratings_count.toLocaleString()}</span></div>
              )}
            </div>
            {loading && <p className="loading-desc">Loading description…</p>}
            {description && <p className="modal-description">{description.slice(0, 600)}{description.length > 600 ? "…" : ""}</p>}
            {subjects.length > 0 && (
              <div className="modal-subjects">
                {subjects.map((s) => <span key={s} className="subject-tag">{s}</span>)}
              </div>
            )}
            <a className="ol-link" href={`${OL_BASE}${book.key}`} target="_blank" rel="noopener noreferrer">
              View on Open Library →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
