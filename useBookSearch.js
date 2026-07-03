import { useState, useCallback, useRef } from "react";

const BASE_URL = "https://openlibrary.org";

export function useBookSearch() {
  const [books, setBooks]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [meta, setMeta]       = useState(null);
  const abortRef              = useRef(null);

  const search = useCallback(async (query, page = 1) => {
    if (!query.trim()) return;

    // Cancel any in-flight request
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        q:      query.trim(),
        page,
        limit:  12,
        fields: "key,title,author_name,first_publish_year,cover_i,subject,number_of_pages_median,ratings_average,ratings_count",
      });

      const res = await fetch(`${BASE_URL}/search.json?${params}`, {
        signal: abortRef.current.signal,
      });

      if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);

      const data = await res.json();

      setBooks(data.docs || []);
      setMeta({
        total:    data.numFound,
        page,
        pages:    Math.ceil(data.numFound / 12),
        query,
      });
    } catch (err) {
      if (err.name === "AbortError") return; // Ignore cancelled requests
      setError(
        err.message.includes("Failed to fetch")
          ? "Could not reach the Open Library API. Check your internet connection and try again."
          : err.message
      );
      setBooks([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTrending = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/trending/daily.json?limit=12`);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      const works = (data.works || []).map((w) => ({
        key:                    w.key,
        title:                  w.title,
        author_name:            w.author_name,
        first_publish_year:     w.first_publish_year,
        cover_i:                w.cover_i,
        subject:                w.subject,
        number_of_pages_median: w.number_of_pages_median,
        ratings_average:        w.ratings_average,
        ratings_count:          w.ratings_count,
      }));
      setBooks(works);
      setMeta({ total: works.length, page: 1, pages: 1, query: "__trending__" });
    } catch (err) {
      setError("Could not load trending books. Try searching instead.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { books, loading, error, meta, search, fetchTrending };
}
