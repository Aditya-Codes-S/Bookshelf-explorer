import React, { useState } from "react";

const COVER_BASE = "https://covers.openlibrary.org/b/id";

function StarRating({ rating, count }) {
  if (!rating) return null;
  const stars = Math.round(rating);
  return (
    <div className="rating">
      <span className="stars">
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} className={s <= stars ? "star filled" : "star"}>★</span>
        ))}
      </span>
      <span className="rating-score">{rating.toFixed(1)}</span>
      {count && <span className="rating-count">({count.toLocaleString()})</span>}
    </div>
  );
}

export function BookCard({ book, onClick }) {
  const [imgError, setImgError] = useState(false);
  const coverUrl = book.cover_i && !imgError
    ? `${COVER_BASE}/${book.cover_i}-M.jpg`
    : null;

  const author = book.author_name?.[0] || "Unknown Author";
  const moreAuthors = (book.author_name?.length || 0) - 1;
  const genre = book.subject?.[0] || null;

  return (
    <article className="book-card" onClick={() => onClick(book)} tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick(book)}
      role="button" aria-label={`View details for ${book.title}`}>
      <div className="book-cover">
        {coverUrl ? (
          <img src={coverUrl} alt={`Cover of ${book.title}`} onError={() => setImgError(true)} />
        ) : (
          <div className="cover-placeholder">
            <span className="placeholder-icon">📖</span>
            <span className="placeholder-title">{book.title}</span>
          </div>
        )}
        {genre && <span className="genre-badge">{genre}</span>}
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">
          {author}{moreAuthors > 0 && <span className="more-authors"> +{moreAuthors} more</span>}
        </p>
        <div className="book-meta-row">
          {book.first_publish_year && (
            <span className="year">{book.first_publish_year}</span>
          )}
          {book.number_of_pages_median && (
            <span className="pages">{book.number_of_pages_median} pp</span>
          )}
        </div>
        <StarRating rating={book.ratings_average} count={book.ratings_count} />
      </div>
    </article>
  );
}
